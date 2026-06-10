# JobTrackr API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication

All API endpoints (except registration, login, and webhooks) require JWT authentication. Include the access token in the Authorization header:

```
Authorization: Bearer <access_token>
```

### Token Endpoints

#### Register User
```http
POST /api/auth/register/
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "first_name": "John",
  "last_name": "Doe",
  "role": "job_seeker",
  "password": "securepassword123",
  "password2": "securepassword123"
}
```

**Response (201 Created):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "first_name": "John",
    "last_name": "Doe",
    "full_name": "John Doe",
    "role": "job_seeker",
    "is_premium": false,
    "date_joined": "2024-01-01T00:00:00Z",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "tokens": {
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  },
  "message": "Registration successful. Please check your email for confirmation."
}
```

**Roles:** `job_seeker`, `employer`, `admin`

---

#### Login
```http
POST /api/auth/login/
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "first_name": "John",
    "last_name": "Doe",
    "full_name": "John Doe",
    "role": "job_seeker",
    "is_premium": false,
    "date_joined": "2024-01-01T00:00:00Z",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "tokens": {
    "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
    "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
  }
}
```

---

#### Refresh Token
```http
POST /api/auth/refresh/
```

**Request Body:**
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

**Response (200 OK):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

---

#### Get User Profile
```http
GET /api/auth/profile/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "first_name": "John",
  "last_name": "Doe",
  "full_name": "John Doe",
  "role": "job_seeker",
  "is_premium": false,
  "date_joined": "2024-01-01T00:00:00Z",
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

#### Update User Profile
```http
PUT /api/auth/profile/update/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "username": "newusername"
}
```

**Response (200 OK):**
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "username": "newusername"
}
```

---

## CV Analysis

### Upload CV
```http
POST /api/cv/upload/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: multipart/form-data
```

**Request Body (Form Data):**
- `file`: PDF or DOCX file (max 10MB)

**Response (201 Created):**
```json
{
  "id": 1,
  "owner": 1,
  "owner_email": "user@example.com",
  "file": "http://localhost:8000/media/cvs/user_1/resume.pdf",
  "file_url": "http://localhost:8000/media/cvs/user_1/resume.pdf",
  "original_filename": "resume.pdf",
  "file_type": "pdf",
  "analysis_version": "1.0",
  "retention_expiry_date": "2024-04-01T00:00:00Z",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "file_size": 245678
}
```

---

### List User's CVs
```http
GET /api/cv/list/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "owner": 1,
      "owner_email": "user@example.com",
      "file": "http://localhost:8000/media/cvs/user_1/resume.pdf",
      "file_url": "http://localhost:8000/media/cvs/user_1/resume.pdf",
      "original_filename": "resume.pdf",
      "file_type": "pdf",
      "analysis_version": "1.0",
      "retention_expiry_date": "2024-04-01T00:00:00Z",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z",
      "file_size": 245678
    }
  ]
}
```

---

### Get CV Details
```http
GET /api/cv/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "owner": 1,
  "owner_email": "user@example.com",
  "file": "http://localhost:8000/media/cvs/user_1/resume.pdf",
  "file_url": "http://localhost:8000/media/cvs/user_1/resume.pdf",
  "original_filename": "resume.pdf",
  "file_type": "pdf",
  "analysis_version": "1.0",
  "retention_expiry_date": "2024-04-01T00:00:00Z",
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z",
  "file_size": 245678
}
```

---

### Delete CV
```http
DELETE /api/cv/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (204 No Content)**

---

### Analyze CV
```http
POST /api/cv/analyze/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "cv_id": 1,
  "job_description": "We are looking for a Python developer with experience in Django, REST APIs, and PostgreSQL. The ideal candidate should have 3+ years of experience in web development and be familiar with Git, Docker, and cloud platforms."
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "cv": 1,
  "cv_owner": "user@example.com",
  "cv_filename": "resume.pdf",
  "job_description": "We are looking for a Python developer...",
  "score": 85.5,
  "keywords_found": ["python", "django", "rest", "apis", "postgresql", "git", "docker"],
  "keywords_missing": ["cloud", "platforms", "experience"],
  "score_json_detail": {
    "keyword_match": 70.0,
    "section_presence": 100.0,
    "keyword_density": 85.0,
    "structure_quality": 100.0,
    "sections_found": {
      "experience": true,
      "education": true,
      "skills": true,
      "contact": true
    },
    "total_keywords_in_jd": 15,
    "matched_keywords_count": 10,
    "missing_keywords_count": 5
  },
  "review_score": null,
  "review_comment": null,
  "review_submitted_at": null,
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

### List Scan Results
```http
GET /api/cv/results/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "count": 5,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "cv": 1,
      "cv_owner": "user@example.com",
      "cv_filename": "resume.pdf",
      "job_description": "We are looking for...",
      "score": 85.5,
      "keywords_found": ["python", "django"],
      "keywords_missing": ["cloud"],
      "score_json_detail": {...},
      "review_score": null,
      "review_comment": null,
      "review_submitted_at": null,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

---

### Get Scan Result Details
```http
GET /api/cv/results/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "cv": 1,
  "cv_owner": "user@example.com",
  "cv_filename": "resume.pdf",
  "job_description": "We are looking for...",
  "score": 85.5,
  "keywords_found": ["python", "django"],
  "keywords_missing": ["cloud"],
  "score_json_detail": {...},
  "review_score": null,
  "review_comment": null,
  "review_submitted_at": null,
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

### Submit Review Score (POPIA Section 71)
```http
POST /api/cv/results/{scan_result_id}/review/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "review_score": 90.0,
  "review_comment": "I believe my CV should score higher as I have all the required skills mentioned in the job description."
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "cv": 1,
  "cv_owner": "user@example.com",
  "cv_filename": "resume.pdf",
  "job_description": "We are looking for...",
  "score": 85.5,
  "keywords_found": ["python", "django"],
  "keywords_missing": ["cloud"],
  "score_json_detail": {...},
  "review_score": 90.0,
  "review_comment": "I believe my CV should score higher...",
  "review_submitted_at": "2024-01-01T12:00:00Z",
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

## Job Management

### List Jobs
```http
GET /api/jobs/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `search`: Search in title and description
- `category`: Filter by category
- `location`: Filter by location
- `page`: Page number (pagination)

**Example:**
```
GET /api/jobs/?search=python&category=technology&location=Cape%20Town
```

**Response (200 OK):**
```json
{
  "count": 25,
  "next": "http://localhost:8000/api/jobs/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "employer": 2,
      "employer_email": "employer@example.com",
      "employer_name": "John Employer",
      "title": "Senior Python Developer",
      "description": "We are looking for an experienced Python developer...",
      "category": "technology",
      "location": "Cape Town, South Africa",
      "is_featured": true,
      "is_active": true,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**Note:** 
- Job seekers see all active jobs
- Employers see only their own jobs

---

### Create Job Post (Employers Only)
```http
POST /api/jobs/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Senior Python Developer",
  "description": "We are looking for an experienced Python developer with 5+ years of experience in Django, REST APIs, and PostgreSQL.",
  "category": "technology",
  "location": "Cape Town, South Africa",
  "is_featured": false
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "employer": 2,
  "employer_email": "employer@example.com",
  "employer_name": "John Employer",
  "title": "Senior Python Developer",
  "description": "We are looking for...",
  "category": "technology",
  "location": "Cape Town, South Africa",
  "is_featured": false,
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

**Categories:** `technology`, `finance`, `healthcare`, `education`, `marketing`, `sales`, `engineering`, `design`, `operations`, `other`

---

### Get Job Details
```http
GET /api/jobs/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "employer": 2,
  "employer_email": "employer@example.com",
  "employer_name": "John Employer",
  "title": "Senior Python Developer",
  "description": "We are looking for...",
  "category": "technology",
  "location": "Cape Town, South Africa",
  "is_featured": true,
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

---

### Update Job Post (Employer Only)
```http
PUT /api/jobs/{id}/
PATCH /api/jobs/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Senior Python Developer - Updated",
  "description": "Updated job description...",
  "category": "technology",
  "location": "Cape Town, South Africa",
  "is_featured": true,
  "is_active": true
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "employer": 2,
  "employer_email": "employer@example.com",
  "employer_name": "John Employer",
  "title": "Senior Python Developer - Updated",
  "description": "Updated job description...",
  "category": "technology",
  "location": "Cape Town, South Africa",
  "is_featured": true,
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T12:00:00Z"
}
```

---

### Delete Job Post (Employer Only)
```http
DELETE /api/jobs/{id}/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (204 No Content)**

**Note:** This performs a soft delete (sets `is_active` to `false`)

---

### Get Job Categories
```http
GET /api/jobs/categories/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "categories": [
    {"value": "technology", "label": "Technology"},
    {"value": "finance", "label": "Finance"},
    {"value": "healthcare", "label": "Healthcare"},
    {"value": "education", "label": "Education"},
    {"value": "marketing", "label": "Marketing"},
    {"value": "sales", "label": "Sales"},
    {"value": "engineering", "label": "Engineering"},
    {"value": "design", "label": "Design"},
    {"value": "operations", "label": "Operations"},
    {"value": "other", "label": "Other"}
  ]
}
```

---

## Payments

### Initialize Payment
```http
POST /api/payments/initialize/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "amount": 299.99,
  "plan_type": "job_seeker_premium"
}
```

**Plan Types:**
- `job_seeker_premium`: Premium subscription for job seekers
- `employer_basic`: Basic subscription for employers
- `employer_premium`: Premium subscription for employers
- `job_post_featured`: Featured job post
- `job_post_multiple`: Multiple job posts package

**Response (200 OK):**
```json
{
  "payment_id": 1,
  "authorization_url": "https://checkout.paystack.com/xxxxx",
  "reference": "JOBTRACKR-1704067200-ABCD1234",
  "message": "Payment initialized successfully"
}
```

---

### Verify Payment
```http
POST /api/payments/verify/
```

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "reference": "JOBTRACKR-1704067200-ABCD1234"
}
```

**Response (200 OK):**
```json
{
  "payment": {
    "id": 1,
    "user": 1,
    "user_email": "user@example.com",
    "amount": "299.99",
    "plan_type": "job_seeker_premium",
    "status": "success",
    "transaction_reference": "JOBTRACKR-1704067200-ABCD1234",
    "paystack_reference": "paystack_ref_xxxxx",
    "metadata": {},
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:05:00Z"
  },
  "message": "Payment verified successfully"
}
```

---

### List User Payments
```http
GET /api/payments/
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "count": 3,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "user": 1,
      "user_email": "user@example.com",
      "amount": "299.99",
      "plan_type": "job_seeker_premium",
      "status": "success",
      "transaction_reference": "JOBTRACKR-1704067200-ABCD1234",
      "paystack_reference": "paystack_ref_xxxxx",
      "metadata": {},
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:05:00Z"
    }
  ]
}
```

---

### Paystack Webhook
```http
POST /api/payments/webhook/
```

**Headers:**
```
X-Paystack-Signature: <signature>
Content-Type: application/json
```

**Request Body (from Paystack):**
```json
{
  "event": "charge.success",
  "data": {
    "reference": "JOBTRACKR-1704067200-ABCD1234",
    "amount": 29999,
    "status": "success",
    "metadata": {
      "plan_type": "job_seeker_premium",
      "user_id": 1
    }
  }
}
```

**Response (200 OK):**
```json
{
  "status": "success"
}
```

**Note:** This endpoint does not require authentication. Paystack verifies requests using the signature header.

---

## API Documentation (Swagger/OpenAPI)

### Interactive API Documentation
```http
GET /api/docs/
```

Access the interactive Swagger UI documentation at this endpoint.

### OpenAPI Schema
```http
GET /api/schema/
```

Get the OpenAPI schema in JSON format.

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Error message describing what went wrong"
}
```

### 401 Unauthorized
```json
{
  "detail": "Authentication credentials were not provided."
}
```

### 403 Forbidden
```json
{
  "detail": "You do not have permission to perform this action."
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. Consider implementing rate limiting in production.

---

## Pagination

List endpoints support pagination with a default page size of 20 items. Use query parameters:
- `page`: Page number (default: 1)

Response includes:
- `count`: Total number of items
- `next`: URL to next page (null if last page)
- `previous`: URL to previous page (null if first page)
- `results`: Array of items for current page

---

## File Upload Limits

- Maximum file size: 10MB
- Supported formats: PDF, DOCX
- Files are stored in `/media/cvs/user_{user_id}/` directory

---

## Notes

1. All timestamps are in ISO 8601 format (UTC)
2. All monetary amounts are in ZAR (South African Rand)
3. JWT access tokens expire after 60 minutes (configurable)
4. JWT refresh tokens expire after 24 hours (configurable)
5. CV files are retained for 90 days (POPIA compliance)
6. Premium features require active subscription (`is_premium: true`)

