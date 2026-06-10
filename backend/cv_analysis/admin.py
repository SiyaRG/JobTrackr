from django.contrib import admin
from .models import CV, ScanResult


@admin.register(CV)
class CVAdmin(admin.ModelAdmin):
    list_display = ('id', 'owner', 'original_filename', 'file_type', 'analysis_version', 
                    'retention_expiry_date', 'created_at')
    list_filter = ('file_type', 'analysis_version', 'created_at')
    search_fields = ('owner__email', 'original_filename')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'


@admin.register(ScanResult)
class ScanResultAdmin(admin.ModelAdmin):
    list_display = ('id', 'cv', 'score', 'review_score', 'created_at')
    list_filter = ('created_at', 'score')
    search_fields = ('cv__owner__email', 'job_description')
    readonly_fields = ('created_at',)
    date_hierarchy = 'created_at'

