from django.urls import path
from .views import JobPostListView, JobPostDetailView, job_categories_view

app_name = 'jobs'

urlpatterns = [
    path('', JobPostListView.as_view(), name='job-list'),
    path('categories/', job_categories_view, name='job-categories'),
    path('<int:pk>/', JobPostDetailView.as_view(), name='job-detail'),
]

