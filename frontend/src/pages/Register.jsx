import { Container, Box, Paper } from '@mui/material';
import RegisterForm from '../components/auth/RegisterForm';

const Register = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 8, minHeight: '60vh' }}>
        <Paper sx={{ p: 4 }}>
          <RegisterForm />
        </Paper>
      </Box>
    </Container>
  );
};

export default Register;

