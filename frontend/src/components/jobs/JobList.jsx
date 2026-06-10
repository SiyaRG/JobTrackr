import { Grid, Box, Typography, CircularProgress } from '@mui/material';
import JobCard from './JobCard';

const JobList = ({ jobs, loading, onView, onApply }) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', p: 4 }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No jobs found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your search or filters
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {jobs.map((job) => (
        <Grid item xs={12} sm={6} md={4} key={job.id}>
          <JobCard job={job} onView={onView} onApply={onApply} />
        </Grid>
      ))}
    </Grid>
  );
};

export default JobList;

