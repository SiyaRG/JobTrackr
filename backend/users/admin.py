from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('email', 'username', 'full_name', 'role', 'is_premium', 'is_active', 'date_joined')
    list_filter = ('role', 'is_premium', 'is_active', 'is_staff', 'is_superuser')
    search_fields = ('email', 'username', 'first_name', 'last_name')
    ordering = ('-date_joined',)
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('JobTrackr Info', {'fields': ('role', 'is_premium')}),
    )
    
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('JobTrackr Info', {'fields': ('role', 'is_premium')}),
    )

