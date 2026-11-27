
import React from 'react';
import {
  Box, Typography, Button, Divider
} from '@mui/material';
import {
  DashboardRounded, AssignmentTurnedInOutlined,
  Inventory2Outlined, LogoutRounded
} from '@mui/icons-material';
import {
  NavLink, Navigate, Outlet, useNavigate
} from 'react-router-dom';

const menu = [
  ['Dashboard', '/admin', DashboardRounded],
  ['Manage Claims', '/admin/claims', AssignmentTurnedInOutlined],
  ['Manage Items', '/admin/items', Inventory2Outlined]
];

const AdminLayout = () => {
  const navigate = useNavigate();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  if (!user?.userId) {
    return <Navigate to="/login" replace />;
  }

  const role = String(user.role || '')
    .toUpperCase()
    .replace(/^ROLE_/, '');

  if (role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        bgcolor: '#F3EFFB'
      }}
    >
      <Box
        component="aside"
        sx={{
          width: 230,
          flexShrink: 0,
          p: 2.5,
          bgcolor: '#FCFAFF',
          borderRight: '1px solid #E3DCF0',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Typography
          sx={{
            fontSize: 27,
            fontWeight: 900,
            color: '#7155D9',
            mb: 1
          }}
        >
          Findora
        </Typography>

        <Typography color="#786C8B" fontSize={12} mb={3}>
          Admin Panel
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Box component="nav" sx={{ flex: 1 }}>
          {menu.map(([label, path, Icon]) => (
            <Box
              component={NavLink}
              key={path}
              to={path}
              end={path === '/admin'}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                p: 1.5,
                mb: 1,
                color: '#786C8B',
                fontWeight: 700,
                fontSize: 13,
                textDecoration: 'none',
                borderRadius: '10px',
                '&.active': {
                  bgcolor: '#EEE6FF',
                  color: '#7155D9'
                },
                '&:hover': { bgcolor: '#F3EFFB' }
              }}
            >
              <Icon fontSize="small" />
              {label}
            </Box>
          ))}
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Typography fontWeight={700} fontSize={13} mb={1}>
          {user.fullName || 'Administrator'}
        </Typography>

        <Button
          startIcon={<LogoutRounded />}
          color="inherit"
          onClick={logout}
          sx={{ justifyContent: 'flex-start' }}
        >
          Logout
        </Button>
      </Box>

      <Box component="main" sx={{ flex: 1, minWidth: 0, p: 4 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
