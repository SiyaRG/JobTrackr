import { Box, Paper, Typography, LinearProgress, Chip, Grid } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CircularProgress from '@mui/material/CircularProgress';

const ScoreDisplay = ({ score, keywordsFound = [], keywordsMissing = [] }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Poor Match';
  };

  return (
    <Box>
      <Paper sx={{ p: 4, mb: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
            <CircularProgress
              variant="determinate"
              value={score}
              size={120}
              thickness={4}
              sx={{
                color: (theme) => theme.palette[getScoreColor(score)].main,
              }}
            />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant="h4" component="div" color="text.primary">
                {score}%
              </Typography>
            </Box>
          </Box>
          <Typography variant="h5" color={getScoreColor(score)}>
            {getScoreLabel(score)}
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={score}
          sx={{
            height: 10,
            borderRadius: 5,
            backgroundColor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              backgroundColor: (theme) => theme.palette[getScoreColor(score)].main,
            },
          }}
        />
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, backgroundColor: 'success.light', color: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <CheckCircleIcon sx={{ mr: 1 }} />
              <Typography variant="h6">Keywords Found</Typography>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {keywordsFound.length > 0 ? (
                keywordsFound.map((keyword, index) => (
                  <Chip
                    key={index}
                    label={keyword}
                    sx={{
                      backgroundColor: 'white',
                      color: 'success.main',
                      fontWeight: 600,
                    }}
                  />
                ))
              ) : (
                <Typography variant="body2">No keywords found</Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, backgroundColor: 'error.light', color: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <CancelIcon sx={{ mr: 1 }} />
              <Typography variant="h6">Keywords Missing</Typography>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {keywordsMissing.length > 0 ? (
                keywordsMissing.map((keyword, index) => (
                  <Chip
                    key={index}
                    label={keyword}
                    sx={{
                      backgroundColor: 'white',
                      color: 'error.main',
                      fontWeight: 600,
                    }}
                  />
                ))
              ) : (
                <Typography variant="body2">All keywords found!</Typography>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ScoreDisplay;

