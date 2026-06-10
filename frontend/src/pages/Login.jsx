import { Container, Box, Paper } from '@mui/material';
import LoginForm from '../components/auth/LoginForm';

const Login = () => {
  return (
    <Container maxWidth="sm">
      <Box sx={{ py: 8, minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <Paper sx={{ p: 4, width: '100%' }}>
          <LoginForm />
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;

