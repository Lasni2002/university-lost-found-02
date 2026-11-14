import React, { useState, useEffect } from 'react';
import { 
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, 
  Typography, AppBar, Toolbar, Avatar, Divider, IconButton
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  People, 
  Assignment, 
  Search, 
  Logout,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

const drawerWidth = 260;

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== 'ADMIN') {
        navigate('/dashboard');
      }
      setUser(parsedUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { text: 'Admin Dashboard', icon: <DashboardIcon />, path: '/admin' },
    { text: 'Manage Claims', icon: <Assignment />, path: '/admin/claims' },
    { text: 'Manage Items', icon: <Search />, path: '/admin/items' },
    { text: 'Manage Users', icon: <People />, path: '/admin/users' },
  ];

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: 'error.main', width: 45, height: 45 }}>
          {user?.fullName?.charAt(0) || 'A'}
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'error.main' }}>
            {user?.fullName || 'Admin'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ADMIN
          </Typography>
        </Box>
      </Box>
      <Divider />
      
      <List sx={{ px: 2, py: 3, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton 
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                sx={{ 
                  borderRadius: 2,
                  bgcolor: isActive ? 'error.main' : 'transparent',
                  color: isActive ? 'white' : 'text.secondary',
                  '&:hover': { 
                    bgcolor: isActive ? 'error.dark' : 'rgba(211,47,47,0.05)' 
                  }
                }}
              >
                <ListItemIcon sx={{ color: isActive ? 'white' : 'text.secondary', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  slotProps={{ primary: { fontWeight: isActive ? 700 : 500 } }} 
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main' }}>
            <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" slotProps={{ primary: { fontWeight: 600 } }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
   
    <Box sx={{ display: 'flex', bgcolor: '#F4F7FB', minHeight: '100vh', overflowX: 'hidden' }}>
      <AppBar 
        position="fixed" 
        sx={{ 
          width: { sm: `calc(100% - ${drawerWidth}px)` }, 
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white', color: 'text.primary', boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}
      >
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: 'error.main' }}>
            Admin Panel
          </Typography>
          <Avatar sx={{ bgcolor: 'error.main', cursor: 'pointer' }}>
            {user?.fullName?.charAt(0) || 'A'}
          </Avatar>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>
          {drawerContent}
        </Drawer>
        <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid #E5EAF2' } }} open>
          {drawerContent}
        </Drawer>
      </Box>

      
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: 8, overflowX: 'hidden' }}>
        <Outlet /> 
      </Box>
    </Box>
  );
};

export default AdminLayout;