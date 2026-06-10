from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
import json
from .models import Payment
from .serializers import PaymentSerializer, PaymentInitializeSerializer, PaymentVerifySerializer
from .services import (
    initialize_paystack_transaction, verify_paystack_transaction,
    process_payment_success, process_payment_failure,
    verify_paystack_webhook_signature
)


class PaymentListView(generics.ListAPIView):
    """
    List user's payment history.
    """
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return payments for the current user."""
        return Payment.objects.filter(user=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def initialize_payment_view(request):
    """
    Initialize Paystack payment transaction.
    """
    serializer = PaymentInitializeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    amount = serializer.validated_data['amount']
    plan_type = serializer.validated_data['plan_type']
    
    try:
        # Initialize Paystack transaction
        response = initialize_paystack_transaction(
            email=request.user.email,
            amount=float(amount),
            plan_type=plan_type,
            metadata={'user_id': request.user.id}
        )
        
        if response.get('status'):
            data = response.get('data', {})
            
            # Create payment record
            payment = Payment.objects.create(
                user=request.user,
                amount=amount,
                plan_type=plan_type,
                status='pending',
                transaction_reference=data.get('reference'),
            )
            
            return Response({
                'payment_id': payment.id,
                'authorization_url': data.get('authorization_url'),
                'reference': data.get('reference'),
                'message': 'Payment initialized successfully'
            }, status=status.HTTP_200_OK)
        else:
            return Response(
                {'error': response.get('message', 'Failed to initialize payment')},
                status=status.HTTP_400_BAD_REQUEST
            )
            
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def verify_payment_view(request):
    """
    Verify Paystack payment transaction.
    """
    serializer = PaymentVerifySerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    reference = serializer.validated_data['reference']
    
    try:
        # Get payment record
        try:
            payment = Payment.objects.get(
                transaction_reference=reference,
                user=request.user
            )
        except Payment.DoesNotExist:
            return Response(
                {'error': 'Payment not found.'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Verify with Paystack
        response = verify_paystack_transaction(reference)
        
        if response.get('status'):
            data = response.get('data', {})
            
            if data.get('status') == 'success':
                # Process successful payment
                process_payment_success(payment, data)
                return Response({
                    'payment': PaymentSerializer(payment).data,
                    'message': 'Payment verified successfully'
                }, status=status.HTTP_200_OK)
            else:
                # Payment failed
                process_payment_failure(payment, data.get('gateway_response'))
                return Response({
                    'payment': PaymentSerializer(payment).data,
                    'message': 'Payment verification failed'
                }, status=status.HTTP_400_BAD_REQUEST)
        else:
            return Response(
                {'error': response.get('message', 'Verification failed')},
                status=status.HTTP_400_BAD_REQUEST
            )
            
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@csrf_exempt
@api_view(['POST'])
@permission_classes([])  # No authentication required for webhooks
def paystack_webhook_view(request):
    """
    Handle Paystack webhook events.
    """
    # Get signature from headers
    signature = request.headers.get('X-Paystack-Signature', '')
    
    # Get raw body
    payload = request.body.decode('utf-8')
    
    # Verify signature
    if not verify_paystack_webhook_signature(payload, signature):
        return Response(
            {'error': 'Invalid signature'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Parse webhook data
    try:
        event_data = json.loads(payload)
        event = event_data.get('event')
        data = event_data.get('data', {})
        
        if event == 'charge.success':
            # Payment successful
            reference = data.get('reference')
            try:
                payment = Payment.objects.get(transaction_reference=reference)
                process_payment_success(payment, data)
            except Payment.DoesNotExist:
                pass  # Payment not found, ignore
        
        elif event == 'charge.failed':
            # Payment failed
            reference = data.get('reference')
            try:
                payment = Payment.objects.get(transaction_reference=reference)
                process_payment_failure(payment, data.get('gateway_response'))
            except Payment.DoesNotExist:
                pass
        
        return Response({'status': 'success'}, status=status.HTTP_200_OK)
        
    except json.JSONDecodeError:
        return Response(
            {'error': 'Invalid JSON'},
            status=status.HTTP_400_BAD_REQUEST
        )

