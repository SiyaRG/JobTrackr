from rest_framework import serializers
from .models import JobPost


class JobPostSerializer(serializers.ModelSerializer):
    """Serializer for JobPost model."""
    employer_email = serializers.EmailField(source='employer.email', read_only=True)
    employer_name = serializers.CharField(source='employer.full_name', read_only=True)
    
    class Meta:
        model = JobPost
        fields = (
            'id', 'employer', 'employer_email', 'employer_name',
            'title', 'description', 'category', 'location',
            'is_featured', 'is_active', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'employer', 'created_at', 'updated_at')
    
    def validate(self, attrs):
        """Validate that user is an employer."""
        request = self.context.get('request')
        if request and request.user.role != 'employer':
            raise serializers.ValidationError("Only employers can create job posts.")
        return attrs


class JobPostCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating job posts."""
    
    class Meta:
        model = JobPost
        fields = ('title', 'description', 'category', 'location', 'is_featured')
    
    def validate(self, attrs):
        """Validate employer role and featured post requirements."""
        request = self.context.get('request')
        if request and request.user.role != 'employer':
            raise serializers.ValidationError("Only employers can create job posts.")
        
        # Featured posts require premium (can be enforced in view)
        if attrs.get('is_featured') and not request.user.is_premium:
            raise serializers.ValidationError(
                "Premium subscription required for featured job posts."
            )
        
        return attrs


class JobPostUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating job posts."""
    
    class Meta:
        model = JobPost
        fields = ('title', 'description', 'category', 'location', 'is_featured', 'is_active')
    
    def validate(self, attrs):
        """Validate featured post requirements."""
        request = self.context.get('request')
        if attrs.get('is_featured') and request and not request.user.is_premium:
            raise serializers.ValidationError(
                "Premium subscription required for featured job posts."
            )
        return attrs

