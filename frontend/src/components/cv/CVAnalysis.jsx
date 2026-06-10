import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import CVUpload from './CVUpload';
import ScoreDisplay from './ScoreDisplay';
import ReviewScore from './ReviewScore';
import { delay } from '../../utils/mockData';

const CVAnalysis = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload your CV first');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }

    setError('');
    setLoading(true);

    try {
      // Simulate API call
      await delay(2000);

      // Mock analysis result
      const mockResult = {
        score: Math.floor(Math.random() * 40) + 60, // 60-100
        keywordsFound: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
        keywordsMissing: ['TypeScript', 'Material UI', 'Redux', 'Node.js'],
      };

      setResult(mockResult);
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (scanId, data) => {
    await delay(1000);
    console.log('Review submitted:', scanId, data);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        CV Analysis
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Upload your CV and compare it with a job description to see how well you match
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Step 1: Upload Your CV
            </Typography>
            <CVUpload onFileSelect={setFile} file={file} />
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Step 2: Enter Job Description
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={8}
              label="Job Description"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              fullWidth
              onClick={handleAnalyze}
              disabled={loading || !file || !jobDescription.trim()}
              sx={{ py: 1.5 }}
            >
              {loading ? (
                <>
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Analyzing...
                </>
              ) : (
                'Analyze CV'
              )}
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          {result && (
            <Box>
              <ScoreDisplay
                score={result.score}
                keywordsFound={result.keywordsFound}
                keywordsMissing={result.keywordsMissing}
              />
              <Box sx={{ mt: 3 }}>
                <ReviewScore
                  scanId={result.id || 1}
                  onSubmit={handleReviewSubmit}
                />
              </Box>
            </Box>
          )}

          {!result && !loading && (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                Upload your CV and enter a job description to see your match score
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default CVAnalysis;

