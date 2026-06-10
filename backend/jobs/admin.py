from django.contrib import admin
from .models import JobPost


@admin.register(JobPost)
class JobPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'employer', 'category', 'location', 'is_featured', 
                    'is_active', 'created_at')
    list_filter = ('category', 'is_featured', 'is_active', 'created_at')
    search_fields = ('title', 'description', 'employer__email', 'location')
    readonly_fields = ('created_at', 'updated_at')
    date_hierarchy = 'created_at'

