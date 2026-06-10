from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Q
from .models import JobPost
from .serializers import (
    JobPostSerializer, JobPostCreateSerializer, JobPostUpdateSerializer
)


class JobPostListView(generics.ListCreateAPIView):
    """
    List all active job posts (for job seekers) or create new job post (for employers).
    Supports search and filtering.
    """
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return JobPostCreateSerializer
        return JobPostSerializer
    
    def get_queryset(self):
        """Filter job posts based on user role and query parameters."""
        queryset = JobPost.objects.filter(is_active=True)
        
        # Employers see only their own posts
        if self.request.user.role == 'employer':
            queryset = queryset.filter(employer=self.request.user)
        # Job seekers see all active posts
        
        # Search by title or description
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )
        
        # Filter by category
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(category=category)
        
        # Filter by location
        location = self.request.query_params.get('location', None)
        if location:
            queryset = queryset.filter(location__icontains=location)
        
        return queryset
    
    def perform_create(self, serializer):
        """Set employer when creating job post."""
        serializer.save(employer=self.request.user)


class JobPostDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Retrieve, update, or delete a specific job post.
    Only the employer who created it can update/delete.
    """
    serializer_class = JobPostSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return job posts based on user role."""
        if self.request.user.role == 'employer':
            # Employers can only see/edit their own posts
            return JobPost.objects.filter(employer=self.request.user)
        else:
            # Job seekers can view all active posts
            return JobPost.objects.filter(is_active=True)
    
    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return JobPostUpdateSerializer
        return JobPostSerializer
    
    def update(self, request, *args, **kwargs):
        """Update job post with proper serializer."""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        return Response(JobPostSerializer(instance).data)
    
    def destroy(self, request, *args, **kwargs):
        """Soft delete: set is_active to False instead of deleting."""
        instance = self.get_object()
        instance.is_active = False
        instance.save()
        return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def job_categories_view(request):
    """
    Get list of available job categories.
    """
    categories = [{'value': choice[0], 'label': choice[1]} 
                  for choice in JobPost.CATEGORY_CHOICES]
    return Response({'categories': categories}, status=status.HTTP_200_OK)

