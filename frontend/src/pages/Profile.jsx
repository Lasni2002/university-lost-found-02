
import React, { useState } from 'react';

import {
  Box,
  Typography,
  Card,
  TextField,
  Button,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  IconButton,
} from '@mui/material';

import {
  VisibilityOutlined,
  VisibilityOffOutlined,
  LockOutlined,
} from '@mui/icons-material';

import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  title: '#30244F',
  muted: '#786C8B',
  paper: '#FCFAFF',
  border: '#E3DCF0',
  lavender: '#EEE6FF',
};

const emptyPasswords = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const hiddenPasswords = {
  currentPassword: false,
  newPassword: false,
  confirmPassword: false,
};

const cardStyle = {
  p: 4,
  bgcolor: COLORS.paper,
  border: `1px solid ${COLORS.border}`,
  borderRadius: '16px',
  boxShadow: 'none',
};

const inputStyle = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#FFFFFF',
    borderRadius: '10px',
  },
};

const Profile = () => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('user') || 'null'
      );
    } catch {
      return null;
    }
  });

  const [fullName, setFullName] = useState(
    user?.fullName || ''
  );

  const [phone, setPhone] = useState(
    user?.phone || ''
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const [passwords, setPasswords] = useState({
    ...emptyPasswords,
  });

  const [visible, setVisible] = useState({
    ...hiddenPasswords,
  });

  // SHOW / HIDE PASSWORD
  const togglePassword = (field) => {
    setVisible((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // RESET PASSWORD FIELDS
  const resetPasswords = () => {
    setPasswords({ ...emptyPasswords });
    setVisible({ ...hiddenPasswords });
    setPasswordError('');
  };

  // SAVE PERSONAL INFORMATION
  const saveProfile = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError('');
    setMessage('');

    if (!fullName.trim() || !phone.trim()) {
      setError('Name and phone number are required.');
      return;
    }

    if (user?.userId == null) {
      setError('Please log in again.');
      return;
    }

    setLoading(true);

    try {
      await axiosClient.put(
        `/users/profile/${encodeURIComponent(user.userId)}`,
        {
          fullName: fullName.trim(),
          phone: phone.trim(),
        }
      );

      const updatedUser = {
        ...user,
        fullName: fullName.trim(),
        phone: phone.trim(),
      };

      localStorage.setItem(
        'user',
        JSON.stringify(updatedUser)
      );

      setUser(updatedUser);
      setMessage('Profile updated successfully!');
    } catch (err) {
      const data = err.response?.data;

      setError(
        typeof data === 'string'
          ? data
          : data?.message || 'Unable to update profile.'
      );
    } finally {
      setLoading(false);
    }
  };

  // OPEN PASSWORD DIALOG
  const openPasswordDialog = () => {
    resetPasswords();
    setPasswordOpen(true);
  };

  // CLOSE PASSWORD DIALOG
  const closePasswordDialog = () => {
    if (loading) return;

    setPasswordOpen(false);
    resetPasswords();
  };

  // CHANGE PASSWORD
  const changePassword = async (e) => {
    e.preventDefault();

    if (loading) return;

    setPasswordError('');
    setMessage('');

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setPasswordError('Please complete all fields.');
      return;
    }

    if (
      passwords.newPassword !== passwords.confirmPassword
    ) {
      setPasswordError('New passwords do not match.');
      return;
    }

    if (user?.userId == null) {
      setPasswordError('Please log in again.');
      return;
    }

    setLoading(true);

    try {
      await axiosClient.put(
        `/users/change-password/${encodeURIComponent(user.userId)}`,
        {
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
        }
      );

      setPasswordOpen(false);
      resetPasswords();
      setError('');
      setMessage('Password changed successfully!');
    } catch (err) {
      const data = err.response?.data;

      setPasswordError(
        typeof data === 'string'
          ? data
          : data?.message || 'Unable to change password.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (user?.userId == null) {
    return (
      <Alert severity="warning">
        Please log in first.
      </Alert>
    );
  }

  const passwordFields = [
    ['currentPassword', 'Current Password'],
    ['newPassword', 'New Password'],
    ['confirmPassword', 'Confirm Password'],
  ];

  return (
    <Box
      className="findora-fade-in"
      sx={{
        maxWidth: 1000,
        mx: 'auto',
        pb: 4,
      }}
    >
      {/* HEADER */}

      <Typography
        sx={{
          fontSize: 26,
          fontWeight: 800,
          color: COLORS.title,
          mb: 3,
        }}
      >
        My Profile
      </Typography>

      {message && (
        <Alert
          severity="success"
          onClose={() => setMessage('')}
          sx={{ mb: 3 }}
        >
          {message}
        </Alert>
      )}

      {error && (
        <Alert
          severity="error"
          onClose={() => setError('')}
          sx={{ mb: 3 }}
        >
          {error}
        </Alert>
      )}

      {/* TWO COLUMN LAYOUT */}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: 3,
          alignItems: 'start',
        }}
      >
        {/* PERSONAL INFORMATION */}

        <Card sx={cardStyle}>
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 800,
              color: COLORS.title,
              mb: 4,
            }}
          >
            Personal Information
          </Typography>

          <Box component="form" onSubmit={saveProfile}>
            {/* FULL NAME */}

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.title,
                  mb: 1,
                }}
              >
                Full Name
              </Typography>

              <TextField
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
                fullWidth
                required
                size="small"
                disabled={loading}
                placeholder="Enter full name"
                autoComplete="name"
                inputProps={{
                  'aria-label': 'Full Name',
                }}
                sx={inputStyle}
              />
            </Box>

            {/* EMAIL */}

            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.title,
                  mb: 1,
                }}
              >
                Email Address
              </Typography>

              <TextField
                value={user.email || ''}
                fullWidth
                size="small"
                disabled
                inputProps={{
                  'aria-label': 'Email Address',
                }}
                sx={inputStyle}
              />
            </Box>

            {/* PHONE */}

            <Box sx={{ mb: 4 }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.title,
                  mb: 1,
                }}
              >
                Phone Number
              </Typography>

              <TextField
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                fullWidth
                required
                size="small"
                disabled={loading}
                placeholder="Enter phone number"
                autoComplete="tel"
                inputProps={{
                  'aria-label': 'Phone Number',
                }}
                sx={inputStyle}
              />
            </Box>

            {/* SAVE BUTTON */}

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                bgcolor: COLORS.primary,
                borderRadius: '10px',
                px: 3.5,
                py: 1.1,
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': {
                  bgcolor: COLORS.primaryDark,
                },
              }}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </Box>
        </Card>

        {/* PASSWORD & SECURITY */}

        <Card sx={cardStyle}>
          <Box
            sx={{
              width: 44,
              height: 44,
              bgcolor: COLORS.lavender,
              borderRadius: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
            }}
          >
            <LockOutlined
              sx={{ color: COLORS.primary }}
            />
          </Box>

          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 800,
              color: COLORS.title,
              mb: 2,
            }}
          >
            Password & Security
          </Typography>

          <Typography
            sx={{
              color: COLORS.muted,
              fontSize: 13,
              lineHeight: 1.8,
              mb: 3,
            }}
          >
            Update your account password.
          </Typography>

          <Button
            variant="outlined"
            fullWidth
            onClick={openPasswordDialog}
            sx={{
              borderColor: '#CDBCF2',
              color: COLORS.primary,
              borderRadius: '10px',
              py: 1.1,
              fontWeight: 700,
              textTransform: 'none',
            }}
          >
            Change Password
          </Button>
        </Card>
      </Box>

      {/* CHANGE PASSWORD DIALOG */}

      <Dialog
        open={passwordOpen}
        onClose={closePasswordDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            bgcolor: COLORS.paper,
            borderRadius: '16px',
          },
        }}
      >
        <Box
          component="form"
          onSubmit={changePassword}
        >
          <DialogTitle
            sx={{
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.title,
              px: 3,
              pt: 3,
              pb: 2,
            }}
          >
            Change Password
          </DialogTitle>

          <DialogContent sx={{ px: 3 }}>
            {passwordError && (
              <Alert
                severity="error"
                sx={{ mb: 3 }}
              >
                {passwordError}
              </Alert>
            )}

            {/* PASSWORD INPUTS */}

            {passwordFields.map(([field, label]) => (
              <Box
                key={field}
                sx={{ mb: 3 }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.title,
                    mb: 1,
                  }}
                >
                  {label}
                </Typography>

                <Box
                  sx={{
                    position: 'relative',
                  }}
                >
                  <TextField
                    type={
                      visible[field]
                        ? 'text'
                        : 'password'
                    }
                    value={passwords[field]}
                    onChange={(e) => {
                      setPasswords((prev) => ({
                        ...prev,
                        [field]: e.target.value,
                      }));
                      setPasswordError('');
                    }}
                    fullWidth
                    required
                    size="small"
                    disabled={loading}
                    autoComplete={
                      field === 'currentPassword'
                        ? 'current-password'
                        : 'new-password'
                    }
                    inputProps={{
                      'aria-label': label,
                    }}
                    sx={{
                      ...inputStyle,
                      '& .MuiOutlinedInput-input': {
                        paddingRight: '50px !important',
                      },
                    }}
                  />

                  {/* ONLY EYE ICON */}

                  <IconButton
                    type="button"
                    disabled={loading}
                    onMouseDown={(e) =>
                      e.preventDefault()
                    }
                    onClick={() =>
                      togglePassword(field)
                    }
                    aria-label={
                      visible[field]
                        ? `Hide ${label}`
                        : `Show ${label}`
                    }
                    sx={{
                      position: 'absolute',
                      right: 7,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 5,
                      color: COLORS.primary,
                      bgcolor: '#FFFFFF',
                      width: 34,
                      height: 34,
                      '&:hover': {
                        bgcolor: COLORS.lavender,
                      },
                    }}
                  >
                    {visible[field] ? (
                      <VisibilityOffOutlined
                        sx={{ fontSize: 20 }}
                      />
                    ) : (
                      <VisibilityOutlined
                        sx={{ fontSize: 20 }}
                      />
                    )}
                  </IconButton>
                </Box>
              </Box>
            ))}
          </DialogContent>

          {/* DIALOG BUTTONS */}

          <DialogActions
            sx={{
              px: 3,
              pb: 3,
              gap: 1.5,
            }}
          >
            <Button
              type="button"
              onClick={closePasswordDialog}
              disabled={loading}
              color="inherit"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                bgcolor: COLORS.primary,
                borderRadius: '10px',
                px: 3,
                '&:hover': {
                  bgcolor: COLORS.primaryDark,
                },
              }}
            >
              {loading ? (
                <CircularProgress
                  size={20}
                  color="inherit"
                />
              ) : (
                'Update Password'
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default Profile;
