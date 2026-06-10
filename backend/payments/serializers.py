from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    """Serializer for Payment model."""
    user_email = serializers.EmailField(source='user.email', read_only=True)
    
    class Meta:
        model = Payment
        fields = (
            'id', 'user', 'user_email', 'amount', 'plan_type', 'status',
            'transaction_reference', 'paystack_reference', 'metadata',
            'created_at', 'updated_at'
        )
        read_only_fields = (
            'id', 'user', 'status', 'transaction_reference',
            'paystack_reference', 'metadata', 'created_at', 'updated_at'
        )


class PaymentInitializeSerializer(serializers.Serializer):
    """Serializer for initializing payment."""
    amount = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        min_value=1.00,
        help_text='Amount in ZAR'
    )
    plan_type = serializers.ChoiceField(
        choices=Payment.PLAN_TYPE_CHOICES,
        help_text='Type of plan or service'
    )
    
    def validate_amount(self, value):
        """Validate amount is positive."""
        if value <= 0:
            raise serializers.ValidationError("Amount must be greater than zero.")
        return value


class PaymentVerifySerializer(serializers.Serializer):
    """Serializer for verifying payment."""
    reference = serializers.CharField(
        required=True,
        help_text='Paystack transaction reference'
    )

