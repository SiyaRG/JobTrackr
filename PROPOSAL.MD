📜 SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

# 1. Introduction

## 1.1 Purpose

This document specifies the software requirements for JobTrackr SA. It outlines the functional, non-functional, and interface requirements for its initial MVP release.

## 1.2 Intended Audience

- **Developers**: For implementation guidance.
- **Project Stakeholders**: For scope validation.
- **Testers**: For test case generation.

## 1.3 System Overview

JobTrackr SA enables job seekers to analyze and optimize CVs for ATS systems and allows employers to advertise job opportunities through a unified web platform.

# 2. Overall Description

## 2.1 Product Perspective

JobTrackr SA is an independent web application integrating multiple modules:
- Authentication Module
- ATS Analysis Module
- Job Management Module
- Payment Processing Module

## 2.2 User Classes

| User Type         | Description                                                     |
|-------------------|-----------------------------------------------------------------|
| Job Seeker        | Uploads CVs, analyzes compatibility, browses job listings.      |
| Employer/Recruiter| Posts and manages job ads.                                      |
| Admin             | Monitors platform usage, manages payments, moderates listings.  |

## 2.3 Operating Environment

- **Frontend**: React 18+, Material UI  
- **Backend**: Django REST Framework 3+  
- **Database**: PostgreSQL  
- **Hosting**: Vercel (frontend), Railway/Supabase (backend)  
- **Browser Compatibility**: Chrome, Firefox, Edge, Safari  

# 3. Functional Requirements

## 3.1 Authentication
- **FR-1**: Users shall register using email and password.
- **FR-2**: Users shall be categorized as Job Seekers or Employers.
- **FR-3**: The system shall support JWT-based authentication.

## 3.2 CV Analysis
- **FR-4**: Job Seekers shall upload CVs in PDF/DOCX format. The system shall provide strict guidance on document formatting to ensure reliable text extraction (e.g., simple fonts, standard headings).
- **FR-5**: The system shall extract text and compare it with a provided job description.
- **FR-6**: The system shall generate a match score and a detailed, human-readable keyword/structure report, fulfilling POPIA Section 71 transparency mandates.
- **FR-7**: The system shall store previous scan results for user reference.
- **FR-16**: The system shall include a 'Review Score' feature, allowing Job Seekers to make representations or dispute automated scoring results, as required by POPIA Section 71(2)(a)(ii).

## 3.3 Job Management
- **FR-8**: Employers shall post jobs with title, description, category, and location.
- **FR-9**: Employers shall edit and delete their job listings.
- **FR-10**: Job Seekers shall view and search available jobs.

## 3.4 Payment Processing
- **FR-11**: The system shall integrate Paystack for payments.
- **FR-12**: Job Seekers shall pay to access premium features.
- **FR-13**: Employers shall pay for featured or multiple job posts.

## 3.5 Notifications
- **FR-14**: The system shall send email confirmations upon registration.
- **FR-15**: The system shall send alerts for new job postings (optional, future phase).

# 4. Non-Functional Requirements

| Category      | Description                                                                                          |
|---------------|-----------------------------------------------------------------------------------------------------|
| Performance   | Average response time < 2s for all API calls.                                                        |
| Scalability   | Should support at least 10,000 concurrent users.<br>*Note: Actual support may require increased operational budget for production-grade managed DB and hosting.* |
| Security      | Encrypted passwords (PBKDF2); HTTPS for all requests.                                                |
| Reliability   | 99% uptime target with automated backups.                                                            |
| Usability     | Simple, responsive UI using Material UI components.                                                  |
| Maintainability| Modular structure: separate Django apps for users, jobs, and ATS.                                  |
| Compatibility | Responsive across desktop, tablet, and mobile browsers.                                              |

# 5. Database Schema Overview (Revised for Compliance and Audit)

| Table     | Key Fields                                                        | Relationships                              |
|-----------|-------------------------------------------------------------------|--------------------------------------------|
| User      | id, name, email, role, password                                   | One-to-many with CV and JobPost            |
| CV        | id, file_url, owner_id, created_at, analysis_version, retention_expiry_date | Many-to-one (User)                     |
| JobPost   | id, employer_id, title, description, category, location           | Many-to-one (User)                         |
| ScanResult| id, cv_id, job_description, score, keywords_missing, score_json_detail (JSON) | Many-to-one (CV)             |
| Payment   | id, user_id, amount, status, plan_type                            | Many-to-one (User)                         |

# 6. External Interface Requirements

- **Paystack API**: For subscription and transaction handling.
- **Email API (Resend/Mailgun)**: For sending notifications.
- **File Parser Libraries**: pdfminer, python-docx, nltk for CV analysis.
- **Hosting Provider**: Vercel (frontend), Railway/Supabase (backend). Operator Agreements are required for POPIA Section 72 (Transborder Data Flow) compliance for PII stored outside South Africa.

# 7. Future Enhancements

- AI-powered CV rewriting (OpenAI API)
- Recruiter dashboard with candidate analytics
- SMS or WhatsApp job alerts
- Mobile PWA version

# Appendices

## A. Glossary

- **ATS**: Applicant Tracking System
- **CV**: Curriculum Vitae
- **JWT**: JSON Web Token