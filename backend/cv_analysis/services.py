"""
CV Analysis Services
Handles text extraction from PDF/DOCX files and ATS scoring.
"""
import re
from io import BytesIO
from typing import Dict, List, Tuple
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from pdfminer.high_level import extract_text as extract_pdf_text
from pdfminer.layout import LAParams
from docx import Document

# Download required NLTK data (run once)
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt', quiet=True)

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords', quiet=True)


def extract_text_from_pdf(file) -> str:
    """
    Extract text from PDF file.
    
    Args:
        file: File object or file path
        
    Returns:
        Extracted text as string
    """
    try:
        # Configure layout parameters for better text extraction
        laparams = LAParams(
            line_margin=0.5,
            word_margin=0.1,
            char_margin=2.0,
            boxes_flow=0.5
        )
        
        if hasattr(file, 'read'):
            # File object
            text = extract_pdf_text(file, laparams=laparams)
        else:
            # File path
            with open(file, 'rb') as f:
                text = extract_pdf_text(f, laparams=laparams)
        
        return text.strip()
    except Exception as e:
        raise ValueError(f"Error extracting text from PDF: {str(e)}")


def extract_text_from_docx(file) -> str:
    """
    Extract text from DOCX file.
    
    Args:
        file: File object or file path
        
    Returns:
        Extracted text as string
    """
    try:
        if hasattr(file, 'read'):
            # File object - read into BytesIO
            file.seek(0)
            doc = Document(BytesIO(file.read()))
        else:
            # File path
            doc = Document(file)
        
        # Extract text from all paragraphs
        text_parts = []
        for paragraph in doc.paragraphs:
            if paragraph.text.strip():
                text_parts.append(paragraph.text)
        
        # Extract text from tables
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        text_parts.append(cell.text)
        
        return '\n'.join(text_parts).strip()
    except Exception as e:
        raise ValueError(f"Error extracting text from DOCX: {str(e)}")


def extract_text_from_file(file, file_type: str) -> str:
    """
    Extract text from CV file based on file type.
    
    Args:
        file: File object or file path
        file_type: 'pdf' or 'docx'
        
    Returns:
        Extracted text as string
    """
    if file_type.lower() == 'pdf':
        return extract_text_from_pdf(file)
    elif file_type.lower() == 'docx':
        return extract_text_from_docx(file)
    else:
        raise ValueError(f"Unsupported file type: {file_type}")


def normalize_text(text: str) -> str:
    """
    Normalize text for analysis: lowercase, remove extra whitespace.
    
    Args:
        text: Raw text string
        
    Returns:
        Normalized text
    """
    # Convert to lowercase
    text = text.lower()
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    return text.strip()


def extract_keywords(text: str, min_length: int = 3) -> List[str]:
    """
    Extract keywords from text, removing stopwords.
    
    Args:
        text: Input text
        min_length: Minimum keyword length
        
    Returns:
        List of keywords
    """
    try:
        # Tokenize
        tokens = word_tokenize(text.lower())
        
        # Get stopwords
        stop_words = set(stopwords.words('english'))
        
        # Filter: remove stopwords, punctuation, and short words
        keywords = [
            token for token in tokens
            if token.isalnum() and len(token) >= min_length and token not in stop_words
        ]
        
        return keywords
    except Exception as e:
        # Fallback to simple word extraction
        words = re.findall(r'\b\w+\b', text.lower())
        return [w for w in words if len(w) >= min_length]


def calculate_ats_score(cv_text: str, job_description: str) -> Tuple[float, Dict, List[str], List[str]]:
    """
    Calculate ATS compatibility score between CV and job description.
    
    Args:
        cv_text: Extracted text from CV
        job_description: Job description text
        
    Returns:
        Tuple of (score, score_details, keywords_found, keywords_missing)
    """
    # Normalize texts
    cv_normalized = normalize_text(cv_text)
    jd_normalized = normalize_text(job_description)
    
    # Extract keywords
    cv_keywords = set(extract_keywords(cv_normalized))
    jd_keywords = set(extract_keywords(jd_normalized))
    
    # Calculate keyword match
    matched_keywords = cv_keywords.intersection(jd_keywords)
    missing_keywords = jd_keywords - cv_keywords
    
    # Keyword match score (40% weight)
    if len(jd_keywords) > 0:
        keyword_score = (len(matched_keywords) / len(jd_keywords)) * 100
    else:
        keyword_score = 0
    
    # Calculate section presence (30% weight)
    # Common CV sections
    cv_sections = {
        'experience': bool(re.search(r'\b(experience|work|employment|career|history)\b', cv_normalized)),
        'education': bool(re.search(r'\b(education|degree|university|college|qualification)\b', cv_normalized)),
        'skills': bool(re.search(r'\b(skills|competencies|abilities|proficiencies)\b', cv_normalized)),
        'contact': bool(re.search(r'\b(email|phone|contact|address)\b', cv_normalized)),
    }
    section_score = (sum(cv_sections.values()) / len(cv_sections)) * 100
    
    # Calculate keyword density (20% weight)
    # How frequently important keywords appear
    if matched_keywords:
        keyword_density = min(100, (len(matched_keywords) / max(len(jd_keywords), 1)) * 200)
    else:
        keyword_density = 0
    
    # Calculate structure quality (10% weight)
    # Check for proper formatting indicators
    structure_indicators = [
        bool(re.search(r'\d{4}', cv_normalized)),  # Years present
        bool(re.search(r'@', cv_normalized)),  # Email present
        len(cv_normalized.split()) > 100,  # Sufficient content
    ]
    structure_score = (sum(structure_indicators) / len(structure_indicators)) * 100
    
    # Calculate overall score (weighted average)
    overall_score = (
        keyword_score * 0.40 +
        section_score * 0.30 +
        keyword_density * 0.20 +
        structure_score * 0.10
    )
    
    # Round to 2 decimal places
    overall_score = round(overall_score, 2)
    
    # Prepare detailed score breakdown
    score_details = {
        'keyword_match': round(keyword_score, 2),
        'section_presence': round(section_score, 2),
        'keyword_density': round(keyword_density, 2),
        'structure_quality': round(structure_score, 2),
        'sections_found': {k: v for k, v in cv_sections.items()},
        'total_keywords_in_jd': len(jd_keywords),
        'matched_keywords_count': len(matched_keywords),
        'missing_keywords_count': len(missing_keywords),
    }
    
    # Convert sets to sorted lists for JSON serialization
    keywords_found_list = sorted(list(matched_keywords))
    keywords_missing_list = sorted(list(missing_keywords))[:20]  # Limit to top 20
    
    return overall_score, score_details, keywords_found_list, keywords_missing_list

