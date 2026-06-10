from django.db import models
from django.conf import settings


class Payment(models.Model):
    """
    Model for tracking payments via Paystack.
    """
    PLAN_TYPE_CHOICES = [
        ('job_seeker_premium', 'Job Seeker Premium'),
        ('employer_basic', 'Employer Basic'),
        ('employer_premium', 'Employer Premium'),
        ('job_post_featured', 'Featured Job Post'),
        ('job_post_multiple', 'Multiple Job Posts'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('success', 'Success'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='payments'
    )
    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        help_text='Amount in ZAR (South African Rand)'
    )
    plan_type = models.CharField(
        max_length=50,
        choices=PLAN_TYPE_CHOICES,
        help_text='Type of subscription or service purchased'
    )
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )
    transaction_reference = models.CharField(
        max_length=100,
        unique=True,
        help_text='Paystack transaction reference'
    )
    paystack_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        help_text='Paystack payment reference'
    )
    metadata = models.JSONField(
        default=dict,
        blank=True,
        help_text='Additional payment metadata from Paystack'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'payments'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['user', '-created_at']),
            models.Index(fields=['status']),
            models.Index(fields=['transaction_reference']),
        ]
    
    def __str__(self):
        return f"Payment {self.transaction_reference} - {self.user.email} - {self.amount} ZAR"

