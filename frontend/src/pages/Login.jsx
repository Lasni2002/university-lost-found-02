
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
} from '@mui/material';

import {
  EmailOutlined,
  LockOutlined,
  VisibilityOutlined,
  VisibilityOffOutlined,
  ArrowForwardRounded,
  ArrowBackRounded,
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
};

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError('');
  };

  // SHOW / HIDE PASSWORD
  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError('');

    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await axiosClient.post(
        '/auth/login',
        {
          email,
          password,
        }
      );

      const user = response.data;

      if (
        !user ||
        typeof user !== 'object' ||
        Array.isArray(user) ||
        typeof user.role !== 'string' ||
        !user.role.trim()
      ) {
        setError('Invalid login response from the server.');
        return;
      }

      localStorage.setItem(
        'user',
        JSON.stringify(user)
      );

      const role = user.role
        .trim()
        .toUpperCase()
        .replace(/^ROLE_/, '');

      if (role === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Login Error:', err);

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setError('Invalid email or password.');
      } else {
        const data = err.response?.data;

        setError(
          typeof data === 'string'
            ? data
            : data?.message ||
              'Login failed. Please try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#FFFFFF',
      borderRadius: '11px',
      minHeight: 52,
    },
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
          maxWidth: 440,
          p: 4.5,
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
            mb: 4,
          }}
        >
          <Box
            sx={{
              width: 58,
              height: 58,
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'linear-gradient(135deg, #7155D9, #A78BFA)',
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
              fontSize: 12,
              color: COLORS.muted,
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
          Welcome Back!
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: COLORS.muted,
            textAlign: 'center',
            mb: 3,
          }}
        >
          Sign in to your account
        </Typography>

        {/* ERROR */}

        {error && (
          <Alert
            severity="error"
            onClose={() => setError('')}
            sx={{ mb: 2.5, borderRadius: '10px' }}
          >
            {error}
          </Alert>
        )}

        {/* LOGIN FORM */}

        <Box component="form" onSubmit={handleLogin}>
          {/* EMAIL */}

          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: COLORS.dark,
              mb: 1,
            }}
          >
            Email Address
          </Typography>

          <TextField
            fullWidth
            required
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            autoComplete="email"
            size="small"
            sx={{ ...inputStyle, mb: 2.5 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlined
                    sx={{
                      color: '#917EAC',
                      fontSize: 20,
                    }}
                  />
                </InputAdornment>
              ),
            }}
          />

          {/* PASSWORD */}

          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: COLORS.dark,
              mb: 1,
            }}
          >
            Password
          </Typography>

          <Box
            sx={{
              position: 'relative',
              mb: 3,
            }}
          >
            <TextField
              fullWidth
              required
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              autoComplete="current-password"
              size="small"
              sx={{
                ...inputStyle,
                '& .MuiOutlinedInput-input': {
                  paddingRight: '55px !important',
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

            {/* PASSWORD EYE ICON */}

            <IconButton
              type="button"
              onClick={togglePassword}
              onMouseDown={(e) => e.preventDefault()}
              disabled={loading}
              aria-label={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
              title={
                showPassword
                  ? 'Hide password'
                  : 'Show password'
              }
              sx={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 2,
                width: 36,
                height: 36,
                color: COLORS.primary,
                bgcolor: '#FFFFFF',
                '&:hover': {
                  bgcolor: '#EEE6FF',
                },
              }}
            >
              {showPassword ? (
                <VisibilityOffOutlined fontSize="small" />
              ) : (
                <VisibilityOutlined fontSize="small" />
              )}
            </IconButton>
          </Box>

          {/* LOGIN BUTTON */}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            endIcon={
              !loading && <ArrowForwardRounded />
            }
            sx={{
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
              'Sign In'
            )}
          </Button>
        </Box>

        {/* REGISTER LINK */}

        <Typography
          sx={{
            textAlign: 'center',
            fontSize: 13,
            color: COLORS.muted,
            mt: 3,
          }}
        >
          Don't have an account?{' '}

          <Box
            component={RouterLink}
            to="/register"
            sx={{
              color: COLORS.primary,
              fontWeight: 800,
              textDecoration: 'none',
            }}
          >
            Register
          </Box>
        </Typography>

        {/* BACK TO HOME */}

        <Button
          component={RouterLink}
          to="/"
          startIcon={<ArrowBackRounded />}
          fullWidth
          sx={{
            mt: 2.5,
            color: COLORS.muted,
            fontSize: 12,
          }}
        >
          Back to Home
        </Button>
      </Paper>
    </Box>
  );
};

export default Login;
