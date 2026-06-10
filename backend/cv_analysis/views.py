from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.utils import timezone
from .models import CV, ScanResult
from .serializers import (
    CVSerializer, ScanResultSerializer, CVUploadSerializer,
    CVAnalysisSerializer, ReviewScoreSerializer
)
from .services import extract_text_from_file, calculate_ats_score
from users.models import User


class CVUploadView(generics.CreateAPIView):
    """
    Upload CV file endpoint.
    Only job seekers can upload CVs.
    """
    queryset = CV.objects.all()
    serializer_class = CVUploadSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]
    
    def perform_create(self, serializer):
        """Set owner and file metadata."""
        file = self.request.FILES['file']
        file_type = 'pdf' if file.name.lower().endswith('.pdf') else 'docx'
        
        cv = serializer.save(
            owner=self.request.user,
            original_filename=file.name,
            file_type=file_type
        )
        
        # Set file_url if file is stored externally
        if cv.file:
            cv.file_url = cv.file.url
            cv.save()


class CVListView(generics.ListAPIView):
    """
    List user's uploaded CVs.
    """
    serializer_class = CVSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return CVs belonging to the current user."""
        return CV.objects.filter(owner=self.request.user)


class CVDetailView(generics.RetrieveDestroyAPIView):
    """
    Retrieve or delete a specific CV.
    """
    serializer_class = CVSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return CVs belonging to the current user."""
        return CV.objects.filter(owner=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def analyze_cv_view(request):
    """
    Analyze CV against job description.
    Extracts text, calculates ATS score, and stores results.
    """
    serializer = CVAnalysisSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    cv_id = serializer.validated_data['cv_id']
    job_description = serializer.validated_data['job_description']
    
    # Get CV and verify ownership
    try:
        cv = CV.objects.get(id=cv_id, owner=request.user)
    except CV.DoesNotExist:
        return Response(
            {'error': 'CV not found or access denied.'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Check if user has premium access (for future implementation)
    # For now, allow all authenticated users
    
    try:
        # Extract text from CV file
        cv_text = extract_text_from_file(cv.file, cv.file_type)
        
        if not cv_text or len(cv_text.strip()) < 50:
            return Response(
                {'error': 'Could not extract sufficient text from CV. Please ensure the file is properly formatted.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Calculate ATS score
        score, score_details, keywords_found, keywords_missing = calculate_ats_score(
            cv_text, job_description
        )
        
        # Create scan result
        scan_result = ScanResult.objects.create(
            cv=cv,
            job_description=job_description,
            score=score,
            keywords_found=keywords_found,
            keywords_missing=keywords_missing,
            score_json_detail=score_details
        )
        
        return Response(
            ScanResultSerializer(scan_result).data,
            status=status.HTTP_201_CREATED
        )
        
    except ValueError as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )
    except Exception as e:
        return Response(
            {'error': f'Analysis failed: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class ScanResultListView(generics.ListAPIView):
    """
    List scan results for user's CVs.
    """
    serializer_class = ScanResultSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return scan results for CVs belonging to the current user."""
        return ScanResult.objects.filter(cv__owner=self.request.user)


class ScanResultDetailView(generics.RetrieveAPIView):
    """
    Retrieve a specific scan result.
    """
    serializer_class = ScanResultSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Return scan results for CVs belonging to the current user."""
        return ScanResult.objects.filter(cv__owner=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def submit_review_score_view(request, scan_result_id):
    """
    Submit review/dispute score for a scan result (POPIA Section 71).
    Allows users to make representations about automated scoring.
    """
    try:
        scan_result = ScanResult.objects.get(
            id=scan_result_id,
            cv__owner=request.user
        )
    except ScanResult.DoesNotExist:
        return Response(
            {'error': 'Scan result not found or access denied.'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    serializer = ReviewScoreSerializer(scan_result, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    
    # Update review fields
    scan_result.review_score = serializer.validated_data.get('review_score')
    scan_result.review_comment = serializer.validated_data.get('review_comment')
    scan_result.review_submitted_at = timezone.now()
    scan_result.save()
    
    return Response(
        ScanResultSerializer(scan_result).data,
        status=status.HTTP_200_OK
    )

