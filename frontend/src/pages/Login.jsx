import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Link, Container, InputAdornment, IconButton, CircularProgress } from '@mui/material';
import { LockOutlined, EmailOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axiosClient.post('/auth/login', formData);

      localStorage.setItem('user', JSON.stringify(response.data));
      
      alert("Login Successful!");
      
      if (response.data.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
      
    } catch (error) {
      console.error("Login Error:", error);
      alert(error.response?.data || "Invalid email or password!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': { 
      height: '65px', 
      fontSize: '1.1rem',
      backgroundColor: 'white', 
    },
    '& .MuiInputLabel-root': { fontSize: '1.1rem' },
    '& input:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 1000px white inset',
      WebkitTextFillColor: '#172B4D',
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #F4F7FB 0%, #E3F2FD 100%)',
      p: 2
    }}>
      <Container maxWidth="sm">
        <Card sx={{ 
          borderRadius: 4, 
          boxShadow: '0 20px 40px rgba(22,59,101,0.1)',
          overflow: 'visible',
          position: 'relative',
          mt: 8
        }}>
          <Box sx={{ 
            position: 'absolute', 
            top: -40, 
            left: '50%', 
            transform: 'translateX(-50%)',
            bgcolor: 'primary.main',
            color: 'white',
            width: 80,
            height: 80,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 16px rgba(22,59,101,0.3)'
          }}>
            <LockOutlined sx={{ fontSize: 40 }} />
          </Box>

          <CardContent sx={{ p: { xs: 3, sm: 5 }, pt: 8 }}>
            <Typography variant="h4" align="center" color="primary" sx={{ fontWeight: 800, mb: 1 }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 4, fontSize: '1rem' }}>
              Login to access your Lost & Found account
            </Typography>

            <form onSubmit={handleLogin} autoComplete="off">
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  variant="outlined"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  sx={inputStyles}
                  InputProps={{
                    startAdornment: <EmailOutlined sx={{ color: 'action.active', mr: 1.5, fontSize: 26 }} />,
                  }}
                />
                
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
                  InputProps={{
                    startAdornment: <LockOutlined sx={{ color: 'action.active', mr: 1.5, fontSize: 26 }} />,
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary" 
                  size="large" 
                  fullWidth
                  disabled={loading}
                  sx={{ mt: 3, py: 1.8, fontSize: '1.1rem', fontWeight: 'bold', borderRadius: 2, boxShadow: '0 8px 20px rgba(22,59,101,0.2)' }}
                >
                  {loading ? <CircularProgress size={26} color="inherit" /> : 'Login'}
                </Button>
              </Box>
            </form>

            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{' '}
                <Link 
                  component="button"
                  variant="body2"
                  onClick={() => navigate('/register')}
                  sx={{ fontWeight: 'bold', color: 'secondary.main', textDecoration: 'none', verticalAlign: 'baseline' }}
                >
                  Register Now
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;