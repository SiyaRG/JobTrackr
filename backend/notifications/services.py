from django.core.mail import send_mail
from django.conf import settings
from django.template.loader import render_to_string
from django.utils.html import strip_tags


def send_registration_email(user):
    """
    Send registration confirmation email to new user.
    """
    subject = 'Welcome to JobTrackr SA - Registration Confirmation'
    
    # Create email context
    context = {
        'user': user,
        'full_name': user.full_name or user.email,
    }
    
    # Render HTML email template (if templates exist) or plain text
    try:
        html_message = render_to_string('emails/registration_confirmation.html', context)
        plain_message = strip_tags(html_message)
    except:
        # Fallback to plain text if template doesn't exist
        plain_message = f"""
        Hello {context['full_name']},
        
        Thank you for registering with JobTrackr SA!
        
        Your account has been successfully created.
        Email: {user.email}
        Role: {user.get_role_display()}
        
        You can now start using our platform to:
        - Analyze your CV for ATS compatibility
        - Browse and search job listings
        - Optimize your job application process
        
        Best regards,
        The JobTrackr Team
        """
        html_message = None
    
    send_mail(
        subject=subject,
        message=plain_message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        html_message=html_message,
        fail_silently=False,
    )


def send_job_alert_email(user, job_post):
    """
    Send job alert email to job seekers (future feature).
    """
    subject = f'New Job Opportunity: {job_post.title}'
    
    context = {
        'user': user,
        'job_post': job_post,
    }
    
    try:
        html_message = render_to_string('emails/job_alert.html', context)
        plain_message = strip_tags(html_message)
    except:
        plain_message = f"""
        Hello {user.full_name},
        
        A new job opportunity matching your preferences has been posted:
        
        Title: {job_post.title}
        Location: {job_post.location}
        Category: {job_post.category}
        
        Visit our platform to view details and apply.
        
        Best regards,
        The JobTrackr Team
        """
        html_message = None
    
    send_mail(
        subject=subject,
        message=plain_message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[user.email],
        html_message=html_message,
        fail_silently=False,
    )

