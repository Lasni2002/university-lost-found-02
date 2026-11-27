
import { createTheme } from '@mui/material/styles';

// ============================================
// FINDORA - SOFT LAVENDER DESIGN SYSTEM
// ============================================

const colors = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  primaryLight: '#A78BFA',

  secondary: '#9675DF',

  // Soft lavender surfaces
  background: '#F3EFFB',
  paper: '#FCFAFF',
  card: '#F9F6FF',
  surfaceSoft: '#EEE6FF',

  textPrimary: '#24213A',
  textSecondary: '#6F6682',

  border: '#E3DCF0',

  success: '#16A34A',
  warning: '#E99B26',
  error: '#EF4444',
  info: '#3B82F6',
};

export const theme = createTheme({
  // ============================================
  // COLOR PALETTE
  // ============================================

  palette: {
    mode: 'light',

    primary: {
      main: colors.primary,
      dark: colors.primaryDark,
      light: colors.primaryLight,
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: colors.secondary,
      dark: colors.primary,
      light: '#EDE7FF',
      contrastText: '#FFFFFF',
    },

    background: {
      default: colors.background,
      paper: colors.paper,
    },

    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
    },

    success: {
      main: colors.success,
    },

    warning: {
      main: colors.warning,
    },

    error: {
      main: colors.error,
    },

    info: {
      main: colors.info,
    },

    divider: colors.border,
  },

  // ============================================
  // TYPOGRAPHY
  // ============================================

  typography: {
    fontFamily:
      '"Inter", "Segoe UI", "Roboto", sans-serif',

    h1: {
      fontSize: '2.8rem',
      fontWeight: 800,
      lineHeight: 1.2,
      letterSpacing: '-0.8px',
    },

    h2: {
      fontSize: '2.2rem',
      fontWeight: 800,
      lineHeight: 1.3,
      letterSpacing: '-0.5px',
    },

    h3: {
      fontSize: '1.8rem',
      fontWeight: 800,
      letterSpacing: '-0.5px',
    },

    h4: {
      fontSize: '1.5rem',
      fontWeight: 800,
    },

    h5: {
      fontSize: '1.25rem',
      fontWeight: 700,
    },

    h6: {
      fontSize: '1.1rem',
      fontWeight: 700,
    },

    subtitle1: {
      fontWeight: 600,
    },

    body1: {
      fontSize: '0.95rem',
      lineHeight: 1.7,
    },

    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.7,
    },

    button: {
      textTransform: 'none',
      fontWeight: 700,
      fontSize: '0.875rem',
    },
  },

  // ============================================
  // SHAPE
  // ============================================

  shape: {
    borderRadius: 12,
  },

  // ============================================
  // COMPONENT OVERRIDES
  // ============================================

  components: {
    // GLOBAL PAGE

    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: colors.background,
          color: colors.textPrimary,
          WebkitFontSmoothing: 'antialiased',
        },

        '::selection': {
          backgroundColor: '#DDD1FA',
          color: colors.textPrimary,
        },
      },
    },

    // ==========================================
    // BUTTONS
    // ==========================================

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 11,
          padding: '10px 22px',
          fontWeight: 700,
          textTransform: 'none',
          boxShadow: 'none',

          transition:
            'background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
        },

        containedPrimary: {
          backgroundColor: colors.primary,
          color: '#FFFFFF',

          '&:hover': {
            backgroundColor: colors.primaryDark,
            boxShadow:
              '0 8px 22px rgba(113,85,217,0.23)',
            transform: 'translateY(-1px)',
          },
        },

        outlinedPrimary: {
          borderColor: '#CFC0F4',
          color: colors.primary,

          '&:hover': {
            borderColor: colors.primary,
            backgroundColor: '#EEE6FF',
          },
        },

        textPrimary: {
          '&:hover': {
            backgroundColor: '#EEE6FF',
          },
        },
      },
    },

    // ==========================================
    // CARDS - SOFT PURPLE INSTEAD OF PURE WHITE
    // ==========================================

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: colors.card,
          borderRadius: 17,

          border:
            `1px solid ${colors.border}`,

          boxShadow:
            '0 5px 22px rgba(80,54,138,0.055)',

          overflow: 'hidden',

          transition:
            'box-shadow 0.25s ease, border-color 0.25s ease',

          '&:hover': {
            borderColor: '#D4C6F2',
            boxShadow:
              '0 12px 30px rgba(113,85,217,0.10)',
          },
        },
      },
    },

    // ==========================================
    // PAPER
    // ==========================================

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: colors.paper,
        },

        rounded: {
          borderRadius: 15,
        },
      },
    },

    // ==========================================
    // TEXT FIELDS
    // ==========================================

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 11,

          transition:
            'border-color 0.2s ease, box-shadow 0.2s ease',

          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#DAD1E9',
          },

          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: colors.primaryLight,
          },

          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: colors.primary,
            borderWidth: 2,
          },

          '&.Mui-focused': {
            boxShadow:
              '0 0 0 3px rgba(113,85,217,0.08)',
          },

          '&.Mui-disabled': {
            backgroundColor: '#F1EEF6',
          },
        },

        input: {
          padding: '13px 15px',
          fontSize: '0.9rem',
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: colors.textSecondary,

          '&.Mui-focused': {
            color: colors.primary,
          },
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: '0.75rem',
        },
      },
    },

    // ==========================================
    // CHIPS
    // ==========================================

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          fontWeight: 700,
          fontSize: '0.75rem',

          '&.MuiChip-colorDefault': {
            backgroundColor: '#EEE6FF',
            color: '#664AB9',
          },
        },
      },
    },

    // ==========================================
    // TABLES
    // ==========================================

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom:
            `1px solid ${colors.border}`,

          padding: '15px 18px',
          fontSize: '0.875rem',
        },

        head: {
          backgroundColor: '#EEE8FA',
          color: colors.textPrimary,
          fontWeight: 800,
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.MuiTableRow-hover:hover': {
            backgroundColor: '#F0EAFB',
          },
        },
      },
    },

    // ==========================================
    // DIALOGS
    // ==========================================

    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FCFAFF',
          border: '1px solid #E5DCF2',
          borderRadius: 19,

          boxShadow:
            '0 22px 65px rgba(47,28,87,0.16)',
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontWeight: 800,
          color: colors.textPrimary,
          padding: '24px 28px 12px',
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '20px 28px',
        },
      },
    },

    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '16px 28px 24px',
        },
      },
    },

    // ==========================================
    // TABS
    // ==========================================

    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: colors.primary,
          height: 3,
          borderRadius: 3,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          minHeight: 48,

          '&.Mui-selected': {
            color: colors.primary,
          },
        },
      },
    },

    // ==========================================
    // TOOLTIP
    // ==========================================

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.textPrimary,
          color: '#FFFFFF',
          fontSize: '0.75rem',
          borderRadius: 9,
          padding: '9px 13px',
        },
      },
    },

    // ==========================================
    // DIVIDER
    // ==========================================

    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: colors.border,
        },
      },
    },

    // ==========================================
    // ICON BUTTONS
    // ==========================================

    MuiIconButton: {
      styleOverrides: {
        root: {
          transition:
            'background-color 0.2s ease',

          '&:hover': {
            backgroundColor: '#EEE6FF',
          },
        },
      },
    },

    // ==========================================
    // LINKS
    // ==========================================

    MuiLink: {
      styleOverrides: {
        root: {
          color: colors.primary,
          textDecorationColor: '#C9B9F6',

          '&:hover': {
            color: colors.primaryDark,
          },
        },
      },
    },

    // ==========================================
    // ALERTS
    // ==========================================

    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          alignItems: 'center',
        },

        standardInfo: {
          backgroundColor: '#EAF1FF',
        },

        standardSuccess: {
          backgroundColor: '#E8F8EE',
        },

        standardWarning: {
          backgroundColor: '#FFF2DD',
        },

        standardError: {
          backgroundColor: '#FDECEC',
        },
      },
    },

    // ==========================================
    // MENU ITEMS
    // ==========================================

    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 7,
          margin: '3px 5px',

          '&:hover': {
            backgroundColor: '#F0EAFF',
          },

          '&.Mui-selected': {
            backgroundColor: '#E9DFFF',

            '&:hover': {
              backgroundColor: '#DED0FA',
            },
          },
        },
      },
    },

    // ==========================================
    // SKELETON LOADING
    // ==========================================

    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: '#E9E2F4',
        },
      },
    },
  },
});

export default theme;
