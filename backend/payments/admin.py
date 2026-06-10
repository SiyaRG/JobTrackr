from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('transaction_reference', 'user', 'amount', 'plan_type', 
                    'status', 'created_at')
    list_filter = ('status', 'plan_type', 'created_at')
    search_fields = ('user__email', 'transaction_reference', 'paystack_reference')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'

