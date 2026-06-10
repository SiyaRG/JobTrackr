import { createTheme } from '@mui/material/styles';

// Brand colors from branding guidelines
const brandColors = {
  deepIndigo: '#1A375F',
  growthGreen: '#3AA85C',
  actionOrange: '#FF6B35',
  charcoal: '#333333',
  white: '#FFFFFF',
};

const theme = createTheme({
  palette: {
    primary: {
      main: brandColors.deepIndigo,
      light: '#2A4F7F',
      dark: '#0F1F3F',
      contrastText: brandColors.white,
    },
    success: {
      main: brandColors.growthGreen,
      light: '#5AC87C',
      dark: '#2A884C',
      contrastText: brandColors.white,
    },
    warning: {
      main: brandColors.actionOrange,
      light: '#FF8B55',
      dark: '#CC4B15',
      contrastText: brandColors.white,
    },
    error: {
      main: brandColors.actionOrange,
    },
    text: {
      primary: brandColors.charcoal,
      secondary: '#666666',
    },
    background: {
      default: '#F5F5F5',
      paper: brandColors.white,
    },
  },
  typography: {
    fontFamily: '"Inter", "Source Sans Pro", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Roboto Condensed", "Arial Narrow", sans-serif',
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
    },
    h2: {
      fontFamily: '"Roboto Condensed", "Arial Narrow", sans-serif',
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
    },
    h3: {
      fontFamily: '"Roboto Condensed", "Arial Narrow", sans-serif',
      fontWeight: 700,
      fontSize: '1.75rem',
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
        },
        containedPrimary: {
          backgroundColor: brandColors.deepIndigo,
          '&:hover': {
            backgroundColor: '#2A4F7F',
          },
        },
        containedWarning: {
          backgroundColor: brandColors.actionOrange,
          '&:hover': {
            backgroundColor: '#FF8B55',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

export default theme;

