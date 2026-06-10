from django.db import models
from django.conf import settings


class JobPost(models.Model):
    """
    Model for job postings by employers.
    """
    CATEGORY_CHOICES = [
        ('technology', 'Technology'),
        ('finance', 'Finance'),
        ('healthcare', 'Healthcare'),
        ('education', 'Education'),
        ('marketing', 'Marketing'),
        ('sales', 'Sales'),
        ('engineering', 'Engineering'),
        ('design', 'Design'),
        ('operations', 'Operations'),
        ('other', 'Other'),
    ]
    
    employer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='job_posts',
        limit_choices_to={'role': 'employer'}
    )
    title = models.CharField(max_length=200)
    description = models.TextField(help_text='Full job description')
    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default='other'
    )
    location = models.CharField(
        max_length=200,
        help_text='Job location (e.g., "Cape Town, South Africa")'
    )
    is_featured = models.BooleanField(
        default=False,
        help_text='Whether this is a featured job post (requires payment)'
    )
    is_active = models.BooleanField(
        default=True,
        help_text='Whether the job posting is currently active'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'job_posts'
        ordering = ['-is_featured', '-created_at']
        indexes = [
            models.Index(fields=['employer', '-created_at']),
            models.Index(fields=['category', 'is_active']),
            models.Index(fields=['location']),
            models.Index(fields=['-is_featured', '-created_at']),
        ]
    
    def __str__(self):
        return f"{self.title} - {self.employer.email}"

