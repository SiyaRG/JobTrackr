// Mock data for development and prototyping

export const mockUsers = {
  jobSeeker: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'job_seeker',
    createdAt: '2024-01-15',
  },
  employer: {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'employer',
    company: 'Tech Corp',
    createdAt: '2024-01-10',
  },
};

export const mockJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    description: 'We are looking for an experienced frontend developer with React expertise. You will work on building modern web applications using React, TypeScript, and Material UI.',
    category: 'Technology',
    location: 'Cape Town, South Africa',
    employer_id: 2,
    employer_name: 'Tech Corp',
    created_at: '2024-01-20',
    salary_range: 'R50,000 - R70,000',
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    description: 'Join our team as a full stack developer. Experience with Django, React, and PostgreSQL required. Remote work available.',
    category: 'Technology',
    location: 'Johannesburg, South Africa',
    employer_id: 2,
    employer_name: 'Tech Corp',
    created_at: '2024-01-18',
    salary_range: 'R60,000 - R80,000',
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    description: 'We need a creative UX/UI designer to help design our next-generation products. Experience with Figma and design systems required.',
    category: 'Design',
    location: 'Durban, South Africa',
    employer_id: 2,
    employer_name: 'Tech Corp',
    created_at: '2024-01-15',
    salary_range: 'R40,000 - R55,000',
  },
  {
    id: 4,
    title: 'Data Scientist',
    description: 'Looking for a data scientist with machine learning experience. Python, TensorFlow, and SQL skills required.',
    category: 'Data Science',
    location: 'Cape Town, South Africa',
    employer_id: 2,
    employer_name: 'Tech Corp',
    created_at: '2024-01-12',
    salary_range: 'R70,000 - R90,000',
  },
];

export const mockCVScans = [
  {
    id: 1,
    cv_id: 1,
    job_description: 'Senior Frontend Developer position requiring React, TypeScript, and Material UI experience.',
    score: 85,
    keywords_missing: ['TypeScript', 'Material UI'],
    keywords_found: ['React', 'JavaScript', 'HTML', 'CSS'],
    created_at: '2024-01-20T10:30:00Z',
    job_title: 'Senior Frontend Developer',
  },
  {
    id: 2,
    cv_id: 1,
    job_description: 'Full Stack Developer position with Django and PostgreSQL experience.',
    score: 72,
    keywords_missing: ['Django', 'PostgreSQL', 'Python'],
    keywords_found: ['React', 'JavaScript', 'Node.js'],
    created_at: '2024-01-18T14:20:00Z',
    job_title: 'Full Stack Developer',
  },
];

export const mockPayments = [
  {
    id: 1,
    user_id: 1,
    amount: 99.99,
    status: 'completed',
    plan_type: 'premium',
    created_at: '2024-01-15T09:00:00Z',
  },
  {
    id: 2,
    user_id: 2,
    amount: 199.99,
    status: 'completed',
    plan_type: 'featured_job',
    created_at: '2024-01-20T11:30:00Z',
  },
];

export const jobCategories = [
  'Technology',
  'Design',
  'Marketing',
  'Sales',
  'Finance',
  'Human Resources',
  'Data Science',
  'Engineering',
  'Healthcare',
  'Education',
];

export const locations = [
  'Cape Town, South Africa',
  'Johannesburg, South Africa',
  'Durban, South Africa',
  'Pretoria, South Africa',
  'Port Elizabeth, South Africa',
  'Remote',
];

// Simulate API delay
export const delay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

