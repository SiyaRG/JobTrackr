import { useState, useEffect } from 'react';
import { Container, Box, Button, Dialog } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import JobSearch from '../components/jobs/JobSearch';
import JobList from '../components/jobs/JobList';
import JobPostForm from '../components/jobs/JobPostForm';
import { mockJobs } from '../utils/mockData';
import { delay } from '../utils/mockData';
import AddIcon from '@mui/icons-material/Add';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [postDialogOpen, setPostDialogOpen] = useState(false);
  const { isAuthenticated, isEmployer } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [jobs, searchTerm, filters]);

  const loadJobs = async () => {
    setLoading(true);
    await delay(500);
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
    setLoading(false);
  };

  const filterJobs = () => {
    let filtered = [...jobs];

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.category) {
      filtered = filtered.filter((job) => job.category === filters.category);
    }

    if (filters.location) {
      filtered = filtered.filter((job) => job.location === filters.location);
    }

    setFilteredJobs(filtered);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const handleView = (job) => {
    // Navigate to job details or show in dialog
    console.log('View job:', job);
  };

  const handleApply = (job) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    console.log('Apply to job:', job);
  };

  const handlePostJob = async (jobData) => {
    await delay(1000);
    const newJob = {
      id: Date.now(),
      ...jobData,
      employer_id: 2,
      employer_name: 'My Company',
      created_at: new Date().toISOString(),
    };
    setJobs([newJob, ...jobs]);
    setPostDialogOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <h1>Job Listings</h1>
        </Box>
        {isAuthenticated && isEmployer && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setPostDialogOpen(true)}
            sx={{ backgroundColor: 'warning.main' }}
          >
            Post Job
          </Button>
        )}
      </Box>

      <JobSearch onSearch={handleSearch} onFilterChange={handleFilterChange} />

      <JobList
        jobs={filteredJobs}
        loading={loading}
        onView={handleView}
        onApply={handleApply}
      />

      <Dialog open={postDialogOpen} onClose={() => setPostDialogOpen(false)} maxWidth="md" fullWidth>
        <Box sx={{ p: 2 }}>
          <JobPostForm onSubmit={handlePostJob} onCancel={() => setPostDialogOpen(false)} />
        </Box>
      </Dialog>
    </Container>
  );
};

export default Jobs;

