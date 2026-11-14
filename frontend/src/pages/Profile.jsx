import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, Grid, Card, Avatar, TextField, 
  Button, Divider, Chip, Dialog, DialogTitle, DialogContent, 
  DialogActions, InputAdornment, IconButton 
} from '@mui/material';
import { Person, Email, Phone, Edit, Save, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', phone: '' });
  
  // Change Password Modal State
  const [openPasswordModal, setOpenPasswordModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setFormData({
        fullName: parsedUser.fullName || '',
        phone: parsedUser.phone || ''
      });
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    
    alert("Profile update API coming soon!");
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    alert("Password changed successfully! (Demo)");
    setOpenPasswordModal(false);
  };

  if (!user) return null;

  
  const disabledInputStyle = {
    '& .MuiInputBase-input.Mui-disabled': {
      WebkitTextFillColor: '#172B4D', 
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 4 }}>
        My Profile
      </Typography>

      <Grid container spacing={4}>
        {/* Left Side - User Info Card */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 4, textAlign: 'center', p: 3, boxShadow: '0 10px 30px rgba(22,59,101,0.1)' }}>
            <Avatar sx={{ width: 120, height: 120, bgcolor: 'primary.main', fontSize: '3rem', mx: 'auto', mb: 2, boxShadow: '0 8px 16px rgba(22,59,101,0.2)' }}>
              {user.fullName?.charAt(0) || 'U'}
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              {user.fullName}
            </Typography>
            <Chip label={user.role || 'STUDENT'} color="secondary" size="small" sx={{ mt: 1, fontWeight: 'bold' }} />
            <Divider sx={{ my: 3 }} />
            <Box sx={{ textAlign: 'left' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Email color="action" />
                <Typography variant="body2" color="text.secondary">{user.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Phone color="action" />
                <Typography variant="body2" color="text.secondary">{user.phone || 'Not provided'}</Typography>
              </Box>
            </Box>
          </Card>
        </Grid>

        {/* Right Side - Edit Form */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 4, p: { xs: 3, sm: 5 }, boxShadow: '0 10px 30px rgba(22,59,101,0.1)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                Account Details
              </Typography>
              {!isEditing ? (
                <Button variant="outlined" startIcon={<Edit />} onClick={() => setIsEditing(true)}>Edit Profile</Button>
              ) : (
                <Button variant="contained" color="success" startIcon={<Save />} onClick={handleSave}>Save Changes</Button>
              )}
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField 
                  fullWidth 
                  label="Full Name" 
                  name="fullName" 
                  value={formData.fullName} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  sx={disabledInputStyle}
                  InputProps={{ startAdornment: <Person sx={{ color: 'action.active', mr: 1 }} /> }} 
                />
              </Grid>
              <Grid item xs={12}>
                <TextField 
                  fullWidth 
                  label="University Email (Cannot be changed)" 
                  value={user.email} 
                  disabled 
                  sx={disabledInputStyle}
                  InputProps={{ startAdornment: <Email sx={{ color: 'action.active', mr: 1 }} /> }} 
                />
              </Grid>
              <Grid item xs={12}>
                <TextField 
                  fullWidth 
                  label="Phone Number" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  sx={{
                    ...disabledInputStyle,
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: isEditing ? 'white' : 'transparent', 
                    }
                  }}
                  InputProps={{ startAdornment: <Phone sx={{ color: 'action.active', mr: 1 }} /> }} 
                />
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Lock color="action" /> Security
                </Typography>
                <Button 
                  variant="outlined" 
                  color="warning" 
                  onClick={() => setOpenPasswordModal(true)}
                >
                  Change Password
                </Button>
              </Grid>
            </Grid>
          </Card>
        </Grid>
      </Grid>

      {/* Change Password Dialog */}
      <Dialog open={openPasswordModal} onClose={() => setOpenPasswordModal(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold', color: 'primary.main' }}>Change Password</DialogTitle>
        <DialogContent dividers>
          <TextField 
            fullWidth 
            label="Current Password" 
            type={showPassword ? 'text' : 'password'} 
            margin="normal" 
            variant="outlined" 
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField 
            fullWidth 
            label="New Password" 
            type={showPassword ? 'text' : 'password'} 
            margin="normal" 
            variant="outlined" 
          />
          <TextField 
            fullWidth 
            label="Confirm New Password" 
            type={showPassword ? 'text' : 'password'} 
            margin="normal" 
            variant="outlined" 
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenPasswordModal(false)} color="inherit">Cancel</Button>
          <Button onClick={handlePasswordChange} variant="contained" color="primary">Update Password</Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default Profile;