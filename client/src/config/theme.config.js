// Theme Configuration for TodoGym Pro
// Material-UI theme customization

import { createTheme } from '@mui/material/styles';

// Color palette
const colors = {
  primary: {
    main: '#10B981', // Healthy emerald green
    light: '#34D399',
    dark: '#059669',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#0EA5E9', // Fresh sky blue
    light: '#38BDF8',
    dark: '#0284C7',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#22C55E',
    light: '#4ADE80',
    dark: '#16A34A',
  },
  warning: {
    main: '#F59E0B',
    light: '#FBBF24',
    dark: '#D97706',
  },
  error: {
    main: '#EF4444',
    light: '#F87171',
    dark: '#DC2626',
  },
  info: {
    main: '#06B6D4',
    light: '#22D3EE',
    dark: '#0891B2',
  },
  background: {
    default: '#F0FDF4',
    paper: '#FFFFFF',
    dark: '#1A1A2E',
  },
  text: {
    primary: '#1F2937',
    secondary: '#6B7280',
    disabled: '#9CA3AF',
  },
};

const gradients = {
  primary: 'linear-gradient(135deg, #10B981 0%, #34D399 35%, #0EA5E9 100%)',
  accent: 'linear-gradient(135deg, #22C55E 0%, #10B981 100%)',
  surface: 'linear-gradient(135deg, rgba(255,255,255,0.96) 0%, rgba(240,253,244,0.94) 100%)',
};

const baseTypography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '2.75rem',
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: '-0.02em',
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.25,
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 600,
    lineHeight: 1.3,
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1.35,
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 500,
    lineHeight: 1.4,
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.45,
  },
  button: {
    textTransform: 'none',
    fontWeight: 600,
    letterSpacing: '0.02em',
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.7,
  },
  body2: {
    fontSize: '0.95rem',
    lineHeight: 1.6,
    color: colors.text.secondary,
  },
};

const customShadows = [
  'none',
  '0px 2px 4px rgba(15,23,42,0.06)',
  '0px 4px 8px rgba(15,23,42,0.08)',
  '0px 8px 16px rgba(15,23,42,0.1)',
  '0px 12px 24px rgba(15,23,42,0.12)',
  '0px 16px 32px rgba(15,23,42,0.14)',
  ...Array(19).fill('0px 18px 45px rgba(15,23,42,0.16)'),
];

const glassSurface = (mode = 'light') => ({
  borderRadius: 20,
  border: mode === 'light' ? '1px solid rgba(255,255,255,0.6)' : '1px solid rgba(255,255,255,0.18)',
  backdropFilter: 'blur(18px)',
  background:
    mode === 'light'
      ? 'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(245,247,250,0.95))'
      : 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(9,9,20,0.92))',
  boxShadow:
    mode === 'light'
      ? '0px 18px 45px rgba(15,23,42,0.08)'
      : '0px 18px 45px rgba(2,6,23,0.55)',
});

const createComponents = (mode = 'light') => ({
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 999,
        padding: '12px 28px',
        fontSize: '1rem',
        fontWeight: 600,
        textTransform: 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: mode === 'light' 
          ? '0px 12px 30px rgba(16, 185, 129, 0.15)'
          : '0px 12px 30px rgba(16, 185, 129, 0.25)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: mode === 'light'
            ? '0px 20px 40px rgba(16, 185, 129, 0.25)'
            : '0px 20px 40px rgba(16, 185, 129, 0.35)',
        },
        '&:active': {
          transform: 'scale(0.98)',
        },
      },
      containedPrimary: {
        backgroundImage: gradients.primary,
        color: '#FFFFFF',
        boxShadow: mode === 'light'
          ? '0px 20px 50px rgba(16, 185, 129, 0.4), 0px 8px 16px rgba(16, 185, 129, 0.3)'
          : '0px 20px 50px rgba(16, 185, 129, 0.5), 0px 8px 16px rgba(16, 185, 129, 0.4)',
        '&:hover': {
          boxShadow: mode === 'light'
            ? '0px 25px 60px rgba(16, 185, 129, 0.5), 0px 12px 24px rgba(16, 185, 129, 0.4)'
            : '0px 25px 60px rgba(16, 185, 129, 0.6), 0px 12px 24px rgba(16, 185, 129, 0.5)',
          transform: 'translateY(-3px)',
        },
      },
      outlinedPrimary: {
        borderWidth: 2,
        borderColor: mode === 'light' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(16, 185, 129, 0.6)',
        boxShadow: mode === 'light'
          ? '0px 8px 20px rgba(16, 185, 129, 0.15)'
          : '0px 8px 20px rgba(16, 185, 129, 0.25)',
        '&:hover': {
          borderWidth: 2,
          backgroundColor: mode === 'light' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.12)',
          boxShadow: mode === 'light'
            ? '0px 12px 30px rgba(16, 185, 129, 0.25)'
            : '0px 12px 30px rgba(16, 185, 129, 0.35)',
        },
      },
      textPrimary: {
        fontWeight: 700,
        color: colors.primary.main,
        '&:hover': {
          backgroundColor: mode === 'light' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.12)',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        ...glassSurface(mode),
        borderRadius: 24,
        padding: '1px',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        ...glassSurface(mode),
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        fontWeight: 600,
        borderRadius: 999,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 14,
          backgroundColor: mode === 'light' ? 'rgba(255,255,255,0.85)' : 'rgba(9,9,20,0.8)',
          '& fieldset': {
            borderColor: mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.2)',
          },
          '&:hover fieldset': {
            borderColor: colors.primary.main,
          },
          '&.Mui-focused fieldset': {
            borderColor: colors.primary.main,
            borderWidth: 2,
          },
        },
      },
    },
  },
});

// Create light theme
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    ...colors,
    gradient: gradients,
  },
  typography: baseTypography,
  shape: {
    borderRadius: 16,
  },
  shadows: customShadows,
  components: createComponents('light'),
});

// Create dark theme
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: colors.primary,
    secondary: colors.secondary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    background: {
      default: '#0F0F1E',
      paper: '#1A1A2E',
    },
    text: {
      primary: '#ECEFF1',
      secondary: '#B0BEC5',
      disabled: '#78909C',
    },
    gradient: {
      ...gradients,
      surface: 'linear-gradient(135deg, rgba(26,26,46,0.92), rgba(9,9,20,0.9))',
    },
  },
  typography: baseTypography,
  shape: {
    borderRadius: 16,
  },
  shadows: customShadows.map((shadow, index) => (index === 0 ? 'none' : shadow.replace('rgba(15,23,42', 'rgba(0,0,0'))),
  components: {
    ...createComponents('dark'),
    MuiCard: {
      styleOverrides: {
        root: {
          ...glassSurface('dark'),
          borderRadius: 24,
          border: '1px solid rgba(255,255,255,0.12)',
        },
      },
    },
  },
});

export default lightTheme;
