
import React, { useState } from 'react';

import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import {
  PersonOutlineRounded,
  EmailOutlined,
  PhoneOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForwardRounded,
  ArrowBackRounded,
  CheckCircleOutlineRounded,
} from '@mui/icons-material';

import {
  Link as RouterLink,
  useNavigate,
} from 'react-router-dom';

import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  dark: '#30244F',
  muted: '#786C8B',
  border: '#E3DCF0',
  lavender: '#EEE6FF',
};

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

const inputStyle = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#FFFFFF',
    borderRadius: '11px',
    minHeight: 52,
  },
};

// VALIDATION
const validateForm = (data) => {
  const errors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required.';
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      data.email.trim()
    )
  ) {
    errors.email = 'Enter a valid email address.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required.';
  }

  if (!data.password) {
    errors.password = 'Password is required.';
  }

  if (!data.confirmPassword) {
    errors.confirmPassword =
      'Please confirm your password.';
  } else if (
    data.password !== data.confirmPassword
  ) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
};

// REUSABLE INPUT FIELD
const RegisterField = ({
  name,
  label,
  value,
  onChange,
  icon: Icon,
  error,
  ...props
}) => (
  <TextField
    fullWidth
    required
    size="small"
    name={name}
    label={label}
    value={value}
    onChange={onChange}
    error={Boolean(error)}
    helperText={error}
    sx={inputStyle}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <Icon
            sx={{
              fontSize: 20,
              color: '#917EAC',
            }}
          />
        </InputAdornment>
      ),
    }}
    {...props}
  />
);

// PASSWORD FIELD WITH EYE ICON
const PasswordField = ({
  name,
  label,
  value,
  onChange,
  visible,
  onToggle,
  error,
  disabled,
  placeholder,
}) => (
  <Box sx={{ position: 'relative', minWidth: 0 }}>
    <TextField
      fullWidth
      required
      size="small"
      name={name}
      label={label}
      placeholder={placeholder}
      type={visible ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      disabled={disabled}
      error={Boolean(error)}
      helperText={error}
      autoComplete="new-password"
      sx={{
        ...inputStyle,
        '& .MuiOutlinedInput-input': {
          paddingRight: '52px !important',
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <LockOutlined
              sx={{
                color: '#917EAC',
                fontSize: 20,
              }}
            />
          </InputAdornment>
        ),
      }}
    />

    {/* EYE ICON ONLY */}
    <IconButton
      type="button"
      disabled={disabled}
      onClick={onToggle}
      onMouseDown={(e) => e.preventDefault()}
      aria-label={
        visible ? `Hide ${label}` : `Show ${label}`
      }
      title={
        visible ? `Hide ${label}` : `Show ${label}`
      }
      sx={{
        position: 'absolute',
        right: 9,
        top: 8,
        zIndex: 2,
        width: 36,
        height: 36,
        color: COLORS.primary,
        bgcolor: '#FFFFFF',
        '&:hover': {
          bgcolor: COLORS.lavender,
        },
      }}
    >
      {visible ? (
        <VisibilityOffOutlined fontSize="small" />
      ) : (
        <VisibilityOutlined fontSize="small" />
      )}
    </IconButton>
  </Box>
);

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    ...initialForm,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const [loading, setLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] =
    useState(false);

  // SHOW / HIDE PASSWORD
  const [showPassword, setShowPassword] = useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
      ...(name === 'password'
        ? { confirmPassword: '' }
        : {}),
    }));

    setServerError('');
  };

  // REGISTER API
  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading || registrationSuccess) return;

    setServerError('');

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      };

      await axiosClient.post('/auth/register', payload);

      setRegistrationSuccess(true);
    } catch (err) {
      console.error('Registration Error:', err);

      const data = err.response?.data;

      if (typeof data === 'string' && data.trim()) {
        setServerError(data);
      } else if (data?.message) {
        setServerError(data.message);
      } else if (err.response?.status === 409) {
        setServerError('Account already exists.');
      } else if (!err.response) {
        setServerError('Unable to connect to the server.');
      } else {
        setServerError(
          'Registration failed. Please try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => {
    navigate('/login', { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, #F0E9FC, #F9F6FF, #EEE6FF)',
        px: 3,
        py: 5,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 590,
          p: 4,
          bgcolor: '#FCFAFF',
          border: `1px solid ${COLORS.border}`,
          borderRadius: '20px',
          boxShadow:
            '0 12px 35px rgba(113,85,217,0.09)',
        }}
      >
        {/* LOGO */}

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Box
            sx={{
              width: 58,
              height: 58,
              borderRadius: '16px',
              background:
                'linear-gradient(135deg, #7155D9, #A78BFA)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography
              sx={{
                color: '#FFFFFF',
                fontSize: 32,
                fontWeight: 900,
              }}
            >
              F
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 27,
              fontWeight: 900,
              color: COLORS.primary,
            }}
          >
            Findora
          </Typography>

          <Typography
            sx={{
              color: COLORS.muted,
              fontSize: 12,
              mt: 0.5,
            }}
          >
            Campus Lost & Found
          </Typography>
        </Box>

        {/* TITLE */}

        <Typography
          sx={{
            fontSize: 24,
            fontWeight: 800,
            color: COLORS.dark,
            textAlign: 'center',
            mb: 1,
          }}
        >
          Create Your Account
        </Typography>

        <Typography
          sx={{
            color: COLORS.muted,
            fontSize: 13,
            textAlign: 'center',
            mb: 3,
          }}
        >
          Join Findora today
        </Typography>

        {/* SERVER ERROR */}

        {serverError && (
          <Alert
            severity="error"
            onClose={() => setServerError('')}
            sx={{
              mb: 2.5,
              borderRadius: '10px',
            }}
          >
            {serverError}
          </Alert>
        )}

        {/* REGISTRATION FORM */}

        <Box
          component="form"
          onSubmit={handleRegister}
          noValidate
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(2, minmax(0, 1fr))',
              gap: 2.5,
            }}
          >
            {/* FULL NAME */}

            <Box sx={{ gridColumn: '1 / -1' }}>
              <RegisterField
                name="fullName"
                label="Full Name"
                placeholder="Enter your full name"
                icon={PersonOutlineRounded}
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
                disabled={loading}
                autoComplete="name"
              />
            </Box>

            {/* EMAIL */}

            <RegisterField
              name="email"
              label="University Email"
              type="email"
              placeholder="Enter your email"
              icon={EmailOutlined}
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              disabled={loading}
              autoComplete="email"
            />

            {/* PHONE */}

            <RegisterField
              name="phone"
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone"
              icon={PhoneOutlined}
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              disabled={loading}
              autoComplete="tel"
            />

            {/* PASSWORD */}

            <PasswordField
              name="password"
              label="Password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              visible={showPassword}
              onToggle={() =>
                setShowPassword((prev) => !prev)
              }
              error={errors.password}
              disabled={loading}
            />

            {/* CONFIRM PASSWORD */}

            <PasswordField
              name="confirmPassword"
              label="Confirm Password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              visible={showConfirmPassword}
              onToggle={() =>
                setShowConfirmPassword((prev) => !prev)
              }
              error={errors.confirmPassword}
              disabled={loading}
            />
          </Box>

          {/* REGISTER BUTTON */}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            endIcon={
              !loading && <ArrowForwardRounded />
            }
            sx={{
              mt: 3.5,
              py: 1.5,
              bgcolor: COLORS.primary,
              borderRadius: '11px',
              fontSize: 14,
              fontWeight: 800,
              '&:hover': {
                bgcolor: COLORS.primaryDark,
              },
            }}
          >
            {loading ? (
              <CircularProgress
                size={22}
                color="inherit"
              />
            ) : (
              'Create Account'
            )}
          </Button>
        </Box>

        {/* LOGIN LINK */}

        <Typography
          sx={{
            textAlign: 'center',
            color: COLORS.muted,
            fontSize: 13,
            mt: 3,
          }}
        >
          Already have an account?{' '}

          <Box
            component={RouterLink}
            to="/login"
            sx={{
              color: COLORS.primary,
              fontWeight: 800,
              textDecoration: 'none',
            }}
          >
            Sign In
          </Box>
        </Typography>

        {/* BACK TO HOME */}

        <Button
          component={RouterLink}
          to="/"
          startIcon={<ArrowBackRounded />}
          fullWidth
          sx={{
            mt: 2,
            color: COLORS.muted,
            fontSize: 12,
          }}
        >
          Back to Home
        </Button>
      </Paper>

      {/* SUCCESS DIALOG */}

      <Dialog
        open={registrationSuccess}
        onClose={goToLogin}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            bgcolor: '#FCFAFF',
            borderRadius: '19px',
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: 21,
            fontWeight: 800,
            color: COLORS.dark,
            textAlign: 'center',
            pt: 4,
          }}
        >
          Account Created!
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              width: 75,
              height: 75,
              bgcolor: '#E8F8EE',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            <CheckCircleOutlineRounded
              sx={{
                fontSize: 43,
                color: '#15803D',
              }}
            />
          </Box>

          <Typography
            sx={{
              fontSize: 13.5,
              color: COLORS.muted,
              textAlign: 'center',
              lineHeight: 1.8,
            }}
          >
            Your Findora account has been created
            successfully. You can now sign in.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={goToLogin}
            endIcon={<ArrowForwardRounded />}
            sx={{
              bgcolor: COLORS.primary,
              borderRadius: '11px',
              py: 1.4,
              '&:hover': {
                bgcolor: COLORS.primaryDark,
              },
            }}
          >
            Continue to Login
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Register;
