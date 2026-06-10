import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  TextField,
  Alert,
  CircularProgress,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import { delay } from '../../utils/mockData';

const PaymentDialog = ({ open, onClose, planType, amount, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('paystack');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    setError('');
    setLoading(true);

    try {
      // Simulate payment processing
      await delay(2000);

      // Mock successful payment
      if (onSuccess) {
        onSuccess({
          reference: `PAY_${Date.now()}`,
          status: 'success',
          amount,
          planType,
        });
      }

      onClose();
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPlanName = () => {
    if (planType === 'premium') return 'Premium Features';
    if (planType === 'featured_job') return 'Featured Job Posting';
    return 'Payment';
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CreditCardIcon />
          <Typography variant="h6">{getPlanName()}</Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" color="primary" gutterBottom>
            R{amount?.toFixed(2) || '0.00'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {planType === 'premium' && 'Unlock premium CV analysis features'}
            {planType === 'featured_job' && 'Feature your job posting for 30 days'}
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <FormControl component="fieldset" sx={{ mb: 3 }}>
          <FormLabel component="legend">Payment Method</FormLabel>
          <RadioGroup
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel
              value="paystack"
              control={<Radio />}
              label="Paystack (Credit/Debit Card)"
            />
            <FormControlLabel
              value="bank_transfer"
              control={<Radio />}
              label="Bank Transfer"
            />
          </RadioGroup>
        </FormControl>

        {paymentMethod === 'paystack' && (
          <Box>
            <TextField
              fullWidth
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              margin="normal"
              value={cardDetails.cardNumber}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, cardNumber: e.target.value })
              }
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                fullWidth
                label="Expiry Date"
                placeholder="MM/YY"
                margin="normal"
                value={cardDetails.expiryDate}
                onChange={(e) =>
                  setCardDetails({ ...cardDetails, expiryDate: e.target.value })
                }
              />
              <TextField
                fullWidth
                label="CVV"
                placeholder="123"
                margin="normal"
                value={cardDetails.cvv}
                onChange={(e) =>
                  setCardDetails({ ...cardDetails, cvv: e.target.value })
                }
              />
            </Box>
            <TextField
              fullWidth
              label="Cardholder Name"
              margin="normal"
              value={cardDetails.cardName}
              onChange={(e) =>
                setCardDetails({ ...cardDetails, cardName: e.target.value })
              }
            />
          </Box>
        )}

        {paymentMethod === 'bank_transfer' && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Bank transfer details will be sent to your email after confirmation.
          </Alert>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handlePayment}
          variant="contained"
          disabled={loading}
          sx={{ backgroundColor: 'warning.main' }}
        >
          {loading ? (
            <>
              <CircularProgress size={20} sx={{ mr: 1 }} />
              Processing...
            </>
          ) : (
            `Pay R${amount?.toFixed(2) || '0.00'}`
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PaymentDialog;

