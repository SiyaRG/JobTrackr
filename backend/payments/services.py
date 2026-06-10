"""
Paystack Payment Integration Services
"""
import requests
import secrets
from django.conf import settings
from django.utils import timezone
from .models import Payment


def generate_transaction_reference() -> str:
    """
    Generate unique transaction reference.
    Format: JOBTRACKR-{timestamp}-{random}
    """
    timestamp = int(timezone.now().timestamp())
    random_str = secrets.token_hex(4).upper()
    return f"JOBTRACKR-{timestamp}-{random_str}"


def initialize_paystack_transaction(
    email: str,
    amount: float,
    plan_type: str,
    metadata: dict = None
) -> dict:
    """
    Initialize Paystack transaction.
    
    Args:
        email: User email
        amount: Amount in ZAR
        plan_type: Type of plan/service
        metadata: Additional metadata
        
    Returns:
        Response dict with authorization_url and reference
    """
    url = f"{settings.PAYSTACK_API_URL}/transaction/initialize"
    
    headers = {
        'Authorization': f'Bearer {settings.PAYSTACK_SECRET_KEY}',
        'Content-Type': 'application/json',
    }
    
    # Convert amount to kobo (Paystack uses smallest currency unit)
    amount_in_kobo = int(amount * 100)
    
    data = {
        'email': email,
        'amount': amount_in_kobo,
        'currency': 'ZAR',
        'reference': generate_transaction_reference(),
        'metadata': {
            'plan_type': plan_type,
            **(metadata or {})
        }
    }
    
    try:
        response = requests.post(url, json=data, headers=headers, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise Exception(f"Paystack API error: {str(e)}")


def verify_paystack_transaction(reference: str) -> dict:
    """
    Verify Paystack transaction status.
    
    Args:
        reference: Paystack transaction reference
        
    Returns:
        Transaction verification response
    """
    url = f"{settings.PAYSTACK_API_URL}/transaction/verify/{reference}"
    
    headers = {
        'Authorization': f'Bearer {settings.PAYSTACK_SECRET_KEY}',
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        raise Exception(f"Paystack verification error: {str(e)}")


def process_payment_success(payment: Payment, paystack_data: dict):
    """
    Process successful payment and update user status.
    
    Args:
        payment: Payment instance
        paystack_data: Paystack response data
    """
    payment.status = 'success'
    payment.paystack_reference = paystack_data.get('reference')
    payment.metadata = paystack_data.get('metadata', {})
    payment.save()
    
    # Update user premium status based on plan type
    user = payment.user
    
    if payment.plan_type in ['job_seeker_premium', 'employer_premium']:
        user.is_premium = True
        user.save()
    
    # Handle featured job post payments
    if payment.plan_type == 'job_post_featured':
        # This would be handled by linking payment to specific job post
        # For now, just mark payment as successful
        pass


def process_payment_failure(payment: Payment, error_message: str = None):
    """
    Process failed payment.
    
    Args:
        payment: Payment instance
        error_message: Error message from Paystack
    """
    payment.status = 'failed'
    if error_message:
        payment.metadata['error'] = error_message
    payment.save()


def verify_paystack_webhook_signature(payload: str, signature: str) -> bool:
    """
    Verify Paystack webhook signature.
    
    Args:
        payload: Raw request body
        signature: X-Paystack-Signature header value
        
    Returns:
        True if signature is valid
    """
    import hmac
    import hashlib
    
    secret = settings.PAYSTACK_SECRET_KEY
    computed_signature = hmac.new(
        secret.encode('utf-8'),
        payload.encode('utf-8'),
        hashlib.sha512
    ).hexdigest()
    
    return hmac.compare_digest(computed_signature, signature)

