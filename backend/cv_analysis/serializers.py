from rest_framework import serializers
from .models import CV, ScanResult
from .services import extract_text_from_file, calculate_ats_score


class CVSerializer(serializers.ModelSerializer):
    """Serializer for CV model."""
    owner_email = serializers.EmailField(source='owner.email', read_only=True)
    file_size = serializers.SerializerMethodField()
    
    class Meta:
        model = CV
        fields = (
            'id', 'owner', 'owner_email', 'file', 'file_url', 'original_filename',
            'file_type', 'analysis_version', 'retention_expiry_date',
            'created_at', 'updated_at', 'file_size'
        )
        read_only_fields = ('id', 'owner', 'file_url', 'analysis_version', 'created_at', 'updated_at')
    
    def get_file_size(self, obj):
        """Get file size in bytes."""
        if obj.file:
            try:
                return obj.file.size
            except:
                return None
        return None
    
    def validate_file(self, value):
        """Validate uploaded file."""
        # Check file size (10MB limit)
        max_size = 10 * 1024 * 1024  # 10MB
        if value.size > max_size:
            raise serializers.ValidationError("File size exceeds 10MB limit.")
        
        # Check file type
        file_name = value.name.lower()
        if not (file_name.endswith('.pdf') or file_name.endswith('.docx')):
            raise serializers.ValidationError("Only PDF and DOCX files are allowed.")
        
        return value


class ScanResultSerializer(serializers.ModelSerializer):
    """Serializer for ScanResult model."""
    cv_owner = serializers.EmailField(source='cv.owner.email', read_only=True)
    cv_filename = serializers.CharField(source='cv.original_filename', read_only=True)
    
    class Meta:
        model = ScanResult
        fields = (
            'id', 'cv', 'cv_owner', 'cv_filename', 'job_description',
            'score', 'keywords_missing', 'keywords_found', 'score_json_detail',
            'review_score', 'review_comment', 'review_submitted_at', 'created_at'
        )
        read_only_fields = (
            'id', 'score', 'keywords_missing', 'keywords_found',
            'score_json_detail', 'created_at'
        )


class CVUploadSerializer(serializers.ModelSerializer):
    """Serializer for CV upload."""
    
    class Meta:
        model = CV
        fields = ('file',)
    
    def validate_file(self, value):
        """Validate uploaded file."""
        max_size = 10 * 1024 * 1024  # 10MB
        if value.size > max_size:
            raise serializers.ValidationError("File size exceeds 10MB limit.")
        
        file_name = value.name.lower()
        if not (file_name.endswith('.pdf') or file_name.endswith('.docx')):
            raise serializers.ValidationError("Only PDF and DOCX files are allowed.")
        
        return value


class CVAnalysisSerializer(serializers.Serializer):
    """Serializer for CV analysis request."""
    cv_id = serializers.IntegerField(help_text='ID of the CV to analyze')
    job_description = serializers.CharField(
        required=True,
        help_text='Job description text to compare against CV'
    )


class ReviewScoreSerializer(serializers.ModelSerializer):
    """Serializer for submitting review/dispute score (POPIA Section 71)."""
    
    class Meta:
        model = ScanResult
        fields = ('review_score', 'review_comment')
    
    def validate_review_score(self, value):
        """Validate review score is between 0 and 100."""
        if value < 0 or value > 100:
            raise serializers.ValidationError("Review score must be between 0 and 100.")
        return value

