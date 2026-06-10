import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import RateReviewIcon from '@mui/icons-material/RateReview';

const ReviewScore = ({ scanId, onSubmit }) => {
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onSubmit(scanId, { reason });
      setSuccess(true);
      setReason('');
    } catch (err) {
      setError(err.message || 'Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Paper sx={{ p: 4 }}>
        <Alert severity="success">
          Your review has been submitted successfully. Our team will review your request.
        </Alert>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <RateReviewIcon sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6">Review or Dispute Score</Typography>
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        If you believe the automated score is incorrect, you can submit a review request.
        This is in accordance with POPIA Section 71(2)(a)(ii) which grants you the right
        to make representations regarding automated decision-making.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          multiline
          rows={6}
          label="Reason for Review"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
          placeholder="Please explain why you believe the score should be reviewed..."
          sx={{ mb: 2 }}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading || !reason.trim()}
          sx={{ minWidth: 150 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Submit Review'}
        </Button>
      </Box>
    </Paper>
  );
};

export default ReviewScore;

