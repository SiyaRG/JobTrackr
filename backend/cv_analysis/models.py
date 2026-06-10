from django.db import models
from django.conf import settings
from django.utils import timezone
from datetime import timedelta


def cv_upload_path(instance, filename):
    """Generate upload path for CV files."""
    return f'cvs/user_{instance.owner.id}/{filename}'


class CV(models.Model):
    """
    Model for storing uploaded CV files.
    Includes POPIA compliance fields for data retention.
    """
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='cvs'
    )
    file = models.FileField(upload_to=cv_upload_path)
    file_url = models.URLField(blank=True, null=True, help_text='URL to stored CV file')
    original_filename = models.CharField(max_length=255)
    file_type = models.CharField(
        max_length=10,
        choices=[('pdf', 'PDF'), ('docx', 'DOCX')],
        help_text='File format of the uploaded CV'
    )
    analysis_version = models.CharField(
        max_length=20,
        default='1.0',
        help_text='Version of analysis algorithm used'
    )
    retention_expiry_date = models.DateTimeField(
        help_text='Date when CV data should be deleted (POPIA compliance)'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'cvs'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['owner', '-created_at']),
            models.Index(fields=['retention_expiry_date']),
        ]
    
    def __str__(self):
        return f"CV {self.id} - {self.owner.email}"
    
    def save(self, *args, **kwargs):
        if not self.retention_expiry_date:
            # Default retention: 90 days (POPIA compliance)
            retention_days = getattr(settings, 'CV_RETENTION_DAYS', 90)
            self.retention_expiry_date = timezone.now() + timedelta(days=retention_days)
        super().save(*args, **kwargs)


class ScanResult(models.Model):
    """
    Model for storing CV analysis results against job descriptions.
    Includes detailed scoring and keyword analysis.
    """
    cv = models.ForeignKey(
        CV,
        on_delete=models.CASCADE,
        related_name='scan_results'
    )
    job_description = models.TextField(
        help_text='Job description text used for analysis'
    )
    score = models.FloatField(
        help_text='Overall ATS compatibility score (0-100)'
    )
    keywords_missing = models.JSONField(
        default=list,
        help_text='List of important keywords missing from CV'
    )
    keywords_found = models.JSONField(
        default=list,
        help_text='List of keywords found in CV'
    )
    score_json_detail = models.JSONField(
        default=dict,
        help_text='Detailed breakdown of scoring components'
    )
    review_score = models.FloatField(
        null=True,
        blank=True,
        help_text='User-submitted review/dispute score (POPIA Section 71)'
    )
    review_comment = models.TextField(
        blank=True,
        null=True,
        help_text='User comment explaining review/dispute'
    )
    review_submitted_at = models.DateTimeField(
        null=True,
        blank=True,
        help_text='Timestamp when review was submitted'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'scan_results'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['cv', '-created_at']),
            models.Index(fields=['score']),
        ]
    
    def __str__(self):
        return f"Scan {self.id} - CV {self.cv.id} - Score: {self.score}%"

