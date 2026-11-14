
import React, { useState } from 'react';

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Link,
  Container,
  CircularProgress,
  InputAdornment,
  IconButton
} from '@mui/material';

import {
  PersonAddOutlined,
  EmailOutlined,
  PhoneOutlined,
  LockOutlined,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Registration
  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {

      const { confirmPassword, ...dataToSend } = formData;

      const response = await axiosClient.post(
        '/auth/register',
        dataToSend
      );

      console.log("Registration Success:", response.data);

      alert("Registration Successful! Please login.");

      navigate('/login');

    } catch (error) {

      console.error("Registration Error:", error);

      alert(
        error.response?.data || "Registration failed! Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Input Styles
  const inputStyles = {
    '& .MuiOutlinedInput-root': {
      height: '70px',
      fontSize: '1.2rem',
      backgroundColor: 'white',
    },

    '& .MuiInputLabel-root': {
      fontSize: '1.1rem'
    },

    '& input:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 1000px white inset',
      WebkitTextFillColor: '#172B4D',
    },

    '& .MuiInputAdornment-root': {
      marginRight: '8px'
    },

    '& .MuiIconButton-root': {
      color: '#52657A',
      visibility: 'visible',
      opacity: 1
    }
  };

  return (

    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #F4F7FB 0%, #E3F2FD 100%)',
        p: 2,
        py: 6
      }}
    >

      <Container maxWidth="md">

        <Card
          sx={{
            borderRadius: 4,
            boxShadow: '0 20px 40px rgba(22,59,101,0.1)',
            overflow: 'visible',
            position: 'relative',
            mt: 8
          }}
        >

          {/* Register Icon */}

          <Box
            sx={{
              position: 'absolute',
              top: -40,
              left: '50%',
              transform: 'translateX(-50%)',
              bgcolor: 'secondary.main',
              color: 'white',
              width: 90,
              height: 90,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 16px rgba(40,120,200,0.3)'
            }}
          >
            <PersonAddOutlined sx={{ fontSize: 45 }} />
          </Box>

          <CardContent
            sx={{
              p: { xs: 3, sm: 6 },
              pt: 10
            }}
          >

            {/* Heading */}

            <Typography
              variant="h4"
              align="center"
              color="primary"
              sx={{
                fontWeight: 800,
                mb: 1
              }}
            >
              Create Account
            </Typography>

            <Typography
              variant="body2"
              align="center"
              color="text.secondary"
              sx={{
                mb: 5,
                fontSize: '1.1rem'
              }}
            >
              Join the University Lost & Found Portal
            </Typography>

            {/* Registration Form */}

            <form onSubmit={handleRegister} autoComplete="off">

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3.5
                }}
              >

                {/* Full Name */}

                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullName"
                  variant="outlined"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonAddOutlined
                            sx={{
                              color: 'action.active',
                              fontSize: 30
                            }}
                          />
                        </InputAdornment>
                      )
                    }
                  }}
                />

                {/* University Email */}

                <TextField
                  fullWidth
                  label="University Email"
                  name="email"
                  type="email"
                  variant="outlined"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlined
                            sx={{
                              color: 'action.active',
                              fontSize: 30
                            }}
                          />
                        </InputAdornment>
                      )
                    }
                  }}
                />

                {/* Phone Number */}

                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  variant="outlined"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PhoneOutlined
                            sx={{
                              color: 'action.active',
                              fontSize: 30
                            }}
                          />
                        </InputAdornment>
                      )
                    }
                  }}
                />

                {/* Password */}

                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  variant="outlined"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  slotProps={{
                    input: {

                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlined
                            sx={{
                              color: 'action.active',
                              fontSize: 30
                            }}
                          />
                        </InputAdornment>
                      ),

                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(prev => !prev)}
                            edge="end"
                            disabled={loading}
                            aria-label="toggle password visibility"
                            sx={{
                              width: 45,
                              height: 45,
                              color: '#52657A'
                            }}
                          >
                            {showPassword ? (
                              <VisibilityOff sx={{ fontSize: 27 }} />
                            ) : (
                              <Visibility sx={{ fontSize: 27 }} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      )

                    }
                  }}
                />

                {/* Confirm Password */}

                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  variant="outlined"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  slotProps={{
                    input: {

                      startAdornment: (
                        <InputAdornment position="start">
                          <LockOutlined
                            sx={{
                              color: 'action.active',
                              fontSize: 30
                            }}
                          />
                        </InputAdornment>
                      ),

                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() =>
                              setShowConfirmPassword(prev => !prev)
                            }
                            edge="end"
                            disabled={loading}
                            aria-label="toggle confirm password visibility"
                            sx={{
                              width: 45,
                              height: 45,
                              color: '#52657A'
                            }}
                          >
                            {showConfirmPassword ? (
                              <VisibilityOff sx={{ fontSize: 27 }} />
                            ) : (
                              <Visibility sx={{ fontSize: 27 }} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      )

                    }
                  }}
                />

              </Box>

              {/* Register Button */}

              <Button
                type="submit"
                variant="contained"
                color="secondary"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  mt: 5,
                  py: 2,
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  boxShadow: '0 8px 20px rgba(40,120,200,0.2)'
                }}
              >
                {loading ? (
                  <CircularProgress size={28} color="inherit" />
                ) : (
                  'Register Now'
                )}
              </Button>

            </form>

            {/* Login Link */}

            <Box
              sx={{
                mt: 4,
                textAlign: 'center'
              }}
            >
              <Typography
                variant="body1"
                color="text.secondary"
              >
                Already have an account?{' '}

                <Link
                  component="button"
                  variant="body1"
                  onClick={() => navigate('/login')}
                  sx={{
                    fontWeight: 'bold',
                    color: 'primary.main',
                    textDecoration: 'none',
                    verticalAlign: 'baseline'
                  }}
                >
                  Login Here
                </Link>

              </Typography>
            </Box>

          </CardContent>
        </Card>

      </Container>

    </Box>
  );
};

export default Register;
