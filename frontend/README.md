# JobTrackr Frontend Prototype

A React + Material UI frontend prototype for JobTrackr SA, a job tracking and CV analysis platform.

## Features

- **Authentication**: User registration and login with role-based access (Job Seeker/Employer)
- **CV Analysis**: Upload CVs and analyze them against job descriptions with ATS compatibility scoring
- **Job Management**: Browse, search, and post job listings
- **Payment Integration**: UI for Paystack payment processing (mock)
- **Dashboard**: Role-based dashboards for job seekers and employers
- **Responsive Design**: Mobile-first responsive UI using Material UI

## Tech Stack

- **React 18+**: UI library
- **Material UI v5**: Component library and theming
- **React Router v6**: Client-side routing
- **Axios**: HTTP client for API calls
- **Vite**: Build tool and dev server

## Branding

The UI follows the JobTrackr branding guidelines:
- **Primary Color**: Deep Indigo (#1A375F)
- **Success Color**: Strategic Growth Green (#3AA85C)
- **Action Color**: Digital Action Orange (#FF6B35)
- **Text Color**: Charcoal (#333333)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── public/           # Static assets (logo, etc.)
├── src/
│   ├── components/   # Reusable UI components
│   │   ├── auth/     # Authentication components
│   │   ├── cv/       # CV analysis components
│   │   ├── jobs/     # Job-related components
│   │   ├── layout/   # Layout components (Navbar, Footer)
│   │   └── payments/ # Payment components
│   ├── context/      # React Context providers
│   ├── pages/        # Page components
│   ├── theme/        # Material UI theme configuration
│   └── utils/        # Utility functions and mock data
├── App.jsx           # Main app component with routing
└── main.jsx          # Entry point
```

## Mock Data

The prototype uses mock data for development. All API calls are simulated with delays to mimic real API behavior.

### Test Credentials

For testing authentication, use any email with password: `password`

Example:
- Email: `john@example.com`
- Password: `password`
- Role: Job Seeker

## Features Overview

### For Job Seekers
- Upload and analyze CVs
- View match scores and keyword analysis
- Browse and search job listings
- Review and dispute automated scores (POPIA compliance)
- Dashboard with analysis history

### For Employers
- Post and manage job listings
- View posted jobs
- Payment integration for featured posts
- Employer dashboard

## Development Notes

- All API calls are currently mocked
- Authentication uses localStorage for token persistence
- The app uses React Context API for state management
- Protected routes require authentication
- Role-based route guards ensure proper access control

## License

See LICENSE file in the root directory.
