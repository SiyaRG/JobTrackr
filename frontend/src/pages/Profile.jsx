import { Container, Paper, Typography, Box, TextField, Button, Avatar } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>

      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Avatar sx={{ width: 100, height: 100, bgcolor: 'primary.main', mb: 2 }}>
            {user.name?.charAt(0)}
          </Avatar>
          <Typography variant="h5">{user.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {user.email}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.role === 'job_seeker' ? 'Job Seeker' : 'Employer'}
          </Typography>
        </Box>

        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Full Name"
            defaultValue={user.name}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            defaultValue={user.email}
            margin="normal"
          />
          {user.company && (
            <TextField
              fullWidth
              label="Company"
              defaultValue={user.company}
              margin="normal"
            />
          )}
          <TextField
            fullWidth
            label="Password"
            type="password"
            placeholder="Enter new password to change"
            margin="normal"
          />
          <Button variant="contained" sx={{ mt: 2, alignSelf: 'flex-start' }}>
            Save Changes
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Profile;

