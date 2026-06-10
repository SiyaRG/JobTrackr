from django.urls import path
from .views import (
    CVUploadView, CVListView, CVDetailView,
    analyze_cv_view, ScanResultListView, ScanResultDetailView,
    submit_review_score_view
)

app_name = 'cv_analysis'

urlpatterns = [
    # CV endpoints
    path('upload/', CVUploadView.as_view(), name='cv-upload'),
    path('list/', CVListView.as_view(), name='cv-list'),
    path('<int:pk>/', CVDetailView.as_view(), name='cv-detail'),
    
    # Analysis endpoints
    path('analyze/', analyze_cv_view, name='analyze-cv'),
    path('results/', ScanResultListView.as_view(), name='scan-results'),
    path('results/<int:pk>/', ScanResultDetailView.as_view(), name='scan-result-detail'),
    path('results/<int:scan_result_id>/review/', submit_review_score_view, name='review-score'),
]

