import { Container, Grid, Paper, Typography, Box, Button, Card, CardContent } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { mockCVScans, mockJobs, mockPayments } from '../utils/mockData';
import AssessmentIcon from '@mui/icons-material/Assessment';
import WorkIcon from '@mui/icons-material/Work';
import PaymentIcon from '@mui/icons-material/Payment';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AddIcon from '@mui/icons-material/Add';
import JobCard from '../components/jobs/JobCard';
import PaymentDialog from '../components/payments/PaymentDialog';
import { useState } from 'react';

const Dashboard = () => {
  const { user, isJobSeeker, isEmployer } = useAuth();
  const navigate = useNavigate();
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  if (!user) {
    return null;
  }

  const userScans = mockCVScans.filter((scan) => scan.cv_id === 1);
  const userJobs = isEmployer
    ? mockJobs.filter((job) => job.employer_id === 2)
    : [];
  const userPayments = mockPayments.filter((payment) => payment.user_id === user.id);

  if (isJobSeeker) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Here's your job seeker dashboard
        </Typography>

        <Grid container spacing={3}>
          {/* Stats Cards */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="success.main">
                      {userScans.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      CV Analyses
                    </Typography>
                  </Box>
                  <AssessmentIcon sx={{ fontSize: 48, color: 'success.main', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="primary.main">
                      {userScans.length > 0 ? Math.round(userScans.reduce((acc, scan) => acc + scan.score, 0) / userScans.length) : 0}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Avg. Match Score
                    </Typography>
                  </Box>
                  <TrendingUpIcon sx={{ fontSize: 48, color: 'primary.main', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="warning.main">
                      {userPayments.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Payments
                    </Typography>
                  </Box>
                  <PaymentIcon sx={{ fontSize: 48, color: 'warning.main', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="text.primary">
                      {mockJobs.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Available Jobs
                    </Typography>
                  </Box>
                  <WorkIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Recent CV Analyses */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Recent CV Analyses</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => navigate('/cv-analysis')}
                >
                  New Analysis
                </Button>
              </Box>
              {userScans.length > 0 ? (
                <Box>
                  {userScans.slice(0, 3).map((scan) => (
                    <Paper key={scan.id} sx={{ p: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="subtitle1">{scan.job_title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {new Date(scan.created_at).toLocaleDateString()}
                          </Typography>
                        </Box>
                        <Typography
                          variant="h5"
                          sx={{ color: scan.score >= 80 ? 'success.main' : 'warning.main' }}
                        >
                          {scan.score}%
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 4 }}>
                  No analyses yet. Start analyzing your CV!
                </Typography>
              )}
            </Paper>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate('/cv-analysis')}
                  sx={{ backgroundColor: 'success.main' }}
                >
                  Analyze CV
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => navigate('/jobs')}
                >
                  Browse Jobs
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setPaymentDialogOpen(true)}
                  sx={{ borderColor: 'warning.main', color: 'warning.main' }}
                >
                  Upgrade to Premium
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <PaymentDialog
          open={paymentDialogOpen}
          onClose={() => setPaymentDialogOpen(false)}
          planType="premium"
          amount={99.99}
          onSuccess={() => console.log('Payment successful')}
        />
      </Container>
    );
  }

  if (isEmployer) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Manage your job postings and find the best talent
        </Typography>

        <Grid container spacing={3}>
          {/* Stats Cards */}
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="primary.main">
                      {userJobs.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Active Jobs
                    </Typography>
                  </Box>
                  <WorkIcon sx={{ fontSize: 48, color: 'primary.main', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="h4" color="success.main">
                      {userPayments.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Payments
                    </Typography>
                  </Box>
                  <PaymentIcon sx={{ fontSize: 48, color: 'success.main', opacity: 0.3 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* My Jobs */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6">My Job Postings</Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/jobs/post')}
                  sx={{ backgroundColor: 'warning.main' }}
                >
                  Post New Job
                </Button>
              </Box>
              {userJobs.length > 0 ? (
                <Grid container spacing={2}>
                  {userJobs.map((job) => (
                    <Grid item xs={12} md={6} key={job.id}>
                      <JobCard job={job} onView={() => {}} />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 4 }}>
                  No jobs posted yet. Post your first job!
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    );
  }

  return null;
};

export default Dashboard;

