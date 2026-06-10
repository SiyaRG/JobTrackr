import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Autocomplete,
} from '@mui/material';
import { jobCategories, locations } from '../../utils/mockData';

const JobPostForm = ({ job, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    salary_range: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title || '',
        description: job.description || '',
        category: job.category || '',
        location: job.location || '',
        salary_range: job.salary_range || '',
      });
    }
  }, [job]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description || !formData.category || !formData.location) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || 'Failed to save job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        {job ? 'Edit Job' : 'Post New Job'}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Job Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          margin="normal"
        />

        <TextField
          fullWidth
          multiline
          rows={6}
          label="Job Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          margin="normal"
          placeholder="Describe the role, requirements, and responsibilities..."
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Autocomplete
            sx={{ flex: 1 }}
            options={jobCategories}
            value={formData.category}
            onChange={(e, newValue) => setFormData({ ...formData, category: newValue || '' })}
            renderInput={(params) => (
              <TextField {...params} label="Category" required />
            )}
          />

          <Autocomplete
            sx={{ flex: 1 }}
            options={locations}
            value={formData.location}
            onChange={(e, newValue) => setFormData({ ...formData, location: newValue || '' })}
            renderInput={(params) => (
              <TextField {...params} label="Location" required />
            )}
          />
        </Box>

        <TextField
          fullWidth
          label="Salary Range (Optional)"
          name="salary_range"
          value={formData.salary_range}
          onChange={handleChange}
          margin="normal"
          placeholder="e.g., R50,000 - R70,000"
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{ minWidth: 150 }}
          >
            {loading ? <CircularProgress size={24} /> : job ? 'Update Job' : 'Post Job'}
          </Button>
          {onCancel && (
            <Button variant="outlined" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default JobPostForm;

