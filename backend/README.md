# JobTrackr Backend

Django REST Framework backend for JobTrackr SA - ATS Analysis and Job Management Platform.

## Features

- **User Authentication**: JWT-based authentication with role-based access (Job Seeker, Employer, Admin)
- **CV Analysis**: Upload and analyze CVs against job descriptions with ATS scoring
- **Job Management**: Create, search, and manage job postings
- **Payment Processing**: Paystack integration for premium subscriptions and featured posts
- **Email Notifications**: Registration confirmations and job alerts
- **POPIA Compliance**: Data retention policies and review score features

## Technology Stack

- Python 3.13
- Django 4.x
- Django REST Framework 3.x
- PostgreSQL
- JWT Authentication (djangorestframework-simplejwt)
- Paystack API
- NLTK for text analysis
- pdfminer.six and python-docx for CV parsing

## Setup Instructions

### Prerequisites

- Python 3.13
- PostgreSQL 12+
- pip (Python package manager)

### Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and fill in your configuration:
   - Database credentials
   - Django SECRET_KEY
   - Paystack API keys
   - Email settings

6. **Set up PostgreSQL database:**
   ```sql
   CREATE DATABASE jobtrackr_db;
   CREATE USER postgres WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE jobtrackr_db TO postgres;
   ```

7. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

8. **Create a superuser (optional, for admin access):**
   ```bash
   python manage.py createsuperuser
   ```

9. **Download NLTK data (required for CV analysis):**
   ```bash
   python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
   ```

10. **Run the development server:**
    ```bash
    python manage.py runserver
    ```

The API will be available at `http://localhost:8000/api/`

## API Documentation

- **Interactive Swagger UI**: `http://localhost:8000/api/docs/`
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`
- **Full API Documentation**: See `API_DOCUMENTATION.md`

## Project Structure

```
backend/
├── config/              # Django project settings
│   ├── settings.py      # Main settings file
│   ├── urls.py          # Root URL configuration
│   └── wsgi.py          # WSGI configuration
├── users/               # User authentication app
│   ├── models.py        # Custom User model
│   ├── views.py         # Authentication views
│   ├── serializers.py   # User serializers
│   └── urls.py          # User URLs
├── cv_analysis/         # CV analysis app
│   ├── models.py        # CV and ScanResult models
│   ├── services.py      # Text extraction and ATS scoring
│   ├── views.py         # CV analysis views
│   └── urls.py          # CV analysis URLs
├── jobs/                # Job management app
│   ├── models.py        # JobPost model
│   ├── views.py         # Job views
│   └── urls.py          # Job URLs
├── payments/             # Payment processing app
│   ├── models.py        # Payment model
│   ├── services.py      # Paystack integration
│   ├── views.py         # Payment views
│   └── urls.py          # Payment URLs
├── notifications/        # Email notifications
│   └── services.py      # Email sending utilities
├── manage.py            # Django management script
├── requirements.txt     # Python dependencies
└── API_DOCUMENTATION.md # API reference documentation
```

## Environment Variables

Key environment variables (see `.env.example`):

- `SECRET_KEY`: Django secret key
- `DEBUG`: Debug mode (True/False)
- `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`: PostgreSQL settings
- `PAYSTACK_SECRET_KEY`, `PAYSTACK_PUBLIC_KEY`: Paystack API keys
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`: Email settings

## Testing

To test the API endpoints:

1. Register a new user:
   ```bash
   curl -X POST http://localhost:8000/api/auth/register/ \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","username":"testuser","first_name":"Test","last_name":"User","role":"job_seeker","password":"testpass123","password2":"testpass123"}'
   ```

2. Login:
   ```bash
   curl -X POST http://localhost:8000/api/auth/login/ \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"testpass123"}'
   ```

3. Use the access token in subsequent requests:
   ```bash
   curl -X GET http://localhost:8000/api/auth/profile/ \
     -H "Authorization: Bearer <access_token>"
   ```

## Database Models

### User
- Custom user model with roles (job_seeker, employer, admin)
- Premium subscription status

### CV
- Stores uploaded CV files
- Includes retention expiry date for POPIA compliance

### ScanResult
- Stores CV analysis results
- Includes review score feature for user disputes (POPIA Section 71)

### JobPost
- Job listings by employers
- Supports featured posts and categories

### Payment
- Payment records via Paystack
- Tracks transaction status and metadata

## POPIA Compliance

- CV retention: 90 days (configurable via `CV_RETENTION_DAYS` setting)
- Review Score feature: Allows users to dispute automated scoring results
- Secure password storage: PBKDF2 hashing (Django default)
- Data access controls: Role-based permissions

## Production Deployment

Before deploying to production:

1. Set `DEBUG=False` in settings
2. Generate a new `SECRET_KEY`
3. Configure proper `ALLOWED_HOSTS`
4. Set up proper database backups
5. Configure HTTPS
6. Set up proper email service (SMTP or service like SendGrid)
7. Configure static file serving
8. Set up monitoring and logging
9. Review and update CORS settings
10. Set up Paystack webhook URL in Paystack dashboard

## License

See LICENSE file in project root.

## Support

For API documentation and usage examples, see `API_DOCUMENTATION.md`.

