
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
} from '@mui/material';

import {
  DashboardRounded,
  AddCircleOutlineRounded,
  SearchRounded,
  AssignmentOutlined,
  PersonOutlineRounded,
  LogoutRounded,
  SchoolOutlined,
  KeyboardArrowRightRounded,
  ReportProblemOutlined,
} from '@mui/icons-material';

import {
  Link as RouterLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';

const DRAWER_WIDTH = 272;

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  title: '#30244F',
  muted: '#756B87',
  sidebar: '#F0E9FC',
  border: '#DFD4F1',
};

const MENU_ITEMS = [
  {
    label: 'Dashboard',
    icon: DashboardRounded,
    path: '/dashboard',
  },
  {
    label: 'Report Lost Item',
    icon: ReportProblemOutlined,
    path: '/report-lost',
  },
  {
    label: 'Report Found Item',
    icon: AddCircleOutlineRounded,
    path: '/report-found',
  },
  {
    label: 'Browse Items',
    icon: SearchRounded,
    path: '/browse',
  },
  {
    label: 'My Reports',
    icon: AssignmentOutlined,
    path: '/my-reports',
  },
  {
    label: 'My Profile',
    icon: PersonOutlineRounded,
    path: '/profile',
  },
];

const readStoredUser = () => {
  try {
    const storedUser = localStorage.getItem('user');

    if (!storedUser) return null;

    const parsedUser = JSON.parse(storedUser);

    if (
      !parsedUser ||
      typeof parsedUser !== 'object' ||
      Array.isArray(parsedUser) ||
      parsedUser.userId == null
    ) {
      return null;
    }

    return parsedUser;
  } catch {
    return null;
  }
};

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(readStoredUser);

  // CHECK LOGIN SESSION
  useEffect(() => {
    const syncUser = () => {
      const storedUser = readStoredUser();

      if (!storedUser) {
        setUser(null);
        navigate('/login', { replace: true });
        return;
      }

      setUser(storedUser);
    };

    syncUser();

    window.addEventListener('focus', syncUser);
    window.addEventListener('storage', syncUser);

    return () => {
      window.removeEventListener('focus', syncUser);
      window.removeEventListener('storage', syncUser);
    };
  }, [navigate, location.pathname]);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login', { replace: true });
  };

  const fullName =
    typeof user?.fullName === 'string' &&
    user.fullName.trim()
      ? user.fullName.trim()
      : 'Student';

  const firstName = fullName.split(/\s+/)[0];

  const userInitial = fullName.charAt(0).toUpperCase();

  const userRole =
    typeof user?.role === 'string'
      ? user.role
          .replace(/^ROLE_/, '')
          .replace(/_/g, ' ')
      : 'STUDENT';

  // ACTIVE ROUTE
  const isActiveRoute = (path) => {
    if (location.pathname === path) {
      return true;
    }

    if (location.pathname.startsWith(`${path}/`)) {
      return true;
    }

    if (
      path === '/browse' &&
      (
        location.pathname.startsWith('/item/') ||
        location.pathname.startsWith('/claim/')
      )
    ) {
      return true;
    }

    return false;
  };

  // PAGE TITLE
  const getPageTitle = () => {
    if (location.pathname.startsWith('/item/')) {
      return 'Item Details';
    }

    if (location.pathname.startsWith('/claim/')) {
      return 'Claim Item';
    }

    const activeItem = MENU_ITEMS.find(
      (item) => isActiveRoute(item.path)
    );

    return activeItem?.label || 'Dashboard';
  };

  if (!user) return null;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        bgcolor: 'background.default',
      }}
    >
      {/* LEFT SIDEBAR */}

      <Box
        component="aside"
        sx={{
          width: DRAWER_WIDTH,
          minWidth: DRAWER_WIDTH,
          height: '100vh',
          position: 'sticky',
          top: 0,
          display: 'flex',
          flexDirection: 'column',
          background:
            'linear-gradient(180deg, #F0E9FC 0%, #F7F2FF 65%, #F2EBFF 100%)',
          borderRight: `1px solid ${COLORS.border}`,
          overflowY: 'auto',
          overflowX: 'hidden',
          zIndex: 10,
        }}
      >
        {/* LOGO */}

        <Box
          component={RouterLink}
          to="/dashboard"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 3,
            pt: 3.5,
            pb: 3,
            textDecoration: 'none',
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'linear-gradient(135deg, #7155D9, #A78BFA)',
              boxShadow:
                '0 8px 20px rgba(113,85,217,0.22)',
            }}
          >
            <Typography
              sx={{
                color: '#FFFFFF',
                fontSize: 27,
                fontWeight: 900,
              }}
            >
              F
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 25,
                fontWeight: 900,
                color: COLORS.title,
                lineHeight: 1.1,
              }}
            >
              Find
              <Box
                component="span"
                sx={{ color: COLORS.primary }}
              >
                ora
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: 9.5,
                fontWeight: 800,
                color: '#897B9E',
                letterSpacing: 1.1,
                mt: 0.6,
              }}
            >
              CAMPUS LOST & FOUND
            </Typography>
          </Box>
        </Box>

        {/* USER PROFILE */}

        <Box sx={{ px: 2.5, pb: 2.5 }}>
          <Box
            component={RouterLink}
            to="/profile"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.4,
              p: 2,
              bgcolor: '#E5D9FA',
              border: '1px solid #D7C5F3',
              borderRadius: '15px',
              textDecoration: 'none',
              '&:hover': {
                bgcolor: '#DED0F8',
              },
            }}
          >
            <Avatar
              sx={{
                width: 44,
                height: 44,
                bgcolor: COLORS.primary,
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            >
              {userInitial}
            </Avatar>

            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography
                noWrap
                sx={{
                  color: COLORS.title,
                  fontSize: 13,
                  fontWeight: 800,
                  mb: 0.5,
                }}
              >
                {fullName}
              </Typography>

              <Chip
                label={userRole}
                size="small"
                sx={{
                  height: 23,
                  bgcolor: '#F6F1FF',
                  color: COLORS.primary,
                  fontWeight: 800,
                  fontSize: 10,
                }}
              />
            </Box>

            <KeyboardArrowRightRounded
              sx={{ color: COLORS.primary }}
            />
          </Box>
        </Box>

        <Divider
          sx={{
            mx: 2.5,
            borderColor: '#DBCEF1',
          }}
        />

        {/* SIDEBAR MENU */}

        <Box
          component="nav"
          aria-label="Student navigation"
          sx={{
            px: 2,
            pt: 2.5,
            flexGrow: 1,
          }}
        >
          <Typography
            sx={{
              px: 2,
              mb: 1.7,
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: 1.5,
              color: '#8A7B9E',
            }}
          >
            WORKSPACE
          </Typography>

          <List disablePadding>
            {MENU_ITEMS.map((item) => {
              const active = isActiveRoute(item.path);
              const Icon = item.icon;

              return (
                <ListItem
                  key={item.path}
                  disablePadding
                  sx={{ mb: 0.8 }}
                >
                  <ListItemButton
                    component={RouterLink}
                    to={item.path}
                    selected={active}
                    aria-current={
                      active ? 'page' : undefined
                    }
                    sx={{
                      minHeight: 48,
                      px: 2,
                      py: 1.2,
                      borderRadius: '12px',

                      color: active
                        ? '#FFFFFF'
                        : '#625578',

                      bgcolor: active
                        ? COLORS.primary
                        : 'transparent',

                      '&.Mui-selected': {
                        bgcolor: COLORS.primary,
                        color: '#FFFFFF',
                        boxShadow:
                          '0 6px 16px rgba(113,85,217,0.20)',
                      },

                      '&.Mui-selected:hover': {
                        bgcolor: COLORS.primaryDark,
                      },

                      '&:hover': {
                        bgcolor: active
                          ? COLORS.primaryDark
                          : '#E5D9FA',
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 39,
                        color: 'inherit',
                      }}
                    >
                      <Icon sx={{ fontSize: 21 }} />
                    </ListItemIcon>

                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: 13.5,
                        fontWeight: active ? 800 : 650,
                      }}
                    />

                    {active && (
                      <KeyboardArrowRightRounded
                        sx={{
                          color: '#FFFFFF',
                          fontSize: 19,
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>

        {/* FOUND SOMETHING CARD REMOVED */}

        <Divider
          sx={{
            mx: 2.5,
            borderColor: '#DBCEF1',
          }}
        />

        {/* LOGOUT */}

        <Box sx={{ p: 2 }}>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: '11px',
              py: 1.3,
              px: 2,
              color: '#DC2626',
              '&:hover': {
                bgcolor: '#FDE5E5',
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 39,
                color: '#DC2626',
              }}
            >
              <LogoutRounded sx={{ fontSize: 21 }} />
            </ListItemIcon>

            <ListItemText
              primary="Logout"
              primaryTypographyProps={{
                fontWeight: 800,
                fontSize: 13.5,
              }}
            />
          </ListItemButton>
        </Box>

        {/* SIDEBAR FOOTER */}

        <Box sx={{ px: 2.5, pb: 2.5 }}>
          <Typography
            sx={{
              fontSize: 10,
              color: '#9588A7',
              textAlign: 'center',
            }}
          >
            Findora • Campus Lost & Found
          </Typography>
        </Box>
      </Box>

      {/* RIGHT CONTENT AREA */}

      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        {/* TOP HEADER */}

        <Box
          component="header"
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 9,
            height: 79,
            minHeight: 79,
            px: 4,
            bgcolor: 'rgba(252,250,255,0.96)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid #E2D9F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          {/* PAGE TITLE */}

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 900,
                color: COLORS.title,
              }}
            >
              {getPageTitle()}
            </Typography>

            <Typography
              sx={{
                fontSize: 11.5,
                color: COLORS.muted,
                mt: 0.4,
              }}
            >
              Findora Student Workspace
            </Typography>
          </Box>

          {/* HEADER RIGHT */}

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2.5,
            }}
          >
            <Chip
              icon={<SchoolOutlined />}
              label="Campus Portal"
              sx={{
                bgcolor: '#EEE6FF',
                color: COLORS.primary,
                height: 34,
                borderRadius: '9px',
                fontSize: 11.5,
                fontWeight: 800,
                '& .MuiChip-icon': {
                  color: COLORS.primary,
                },
              }}
            />

            <Divider
              orientation="vertical"
              flexItem
              sx={{
                my: 1,
                borderColor: COLORS.border,
              }}
            />

            <Box sx={{ textAlign: 'right' }}>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLORS.title,
                }}
              >
                {firstName}
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: COLORS.muted,
                  mt: 0.3,
                }}
              >
                {userRole}
              </Typography>
            </Box>

            <Avatar
              component={RouterLink}
              to="/profile"
              aria-label="View my profile"
              sx={{
                width: 43,
                height: 43,
                bgcolor: COLORS.primary,
                color: '#FFFFFF',
                textDecoration: 'none',
                fontSize: 16,
                fontWeight: 800,
                border: '3px solid #E6DCFF',
              }}
            >
              {userInitial}
            </Avatar>
          </Box>
        </Box>

        {/* MAIN PAGE */}

        <Box
          component="main"
          id="main-content"
          sx={{
            flexGrow: 1,
            width: '100%',
            px: 4,
            py: 4,
            bgcolor: 'background.default',
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: 1600,
              mx: 'auto',
            }}
          >
            <Outlet />
          </Box>
        </Box>

        {/* FOOTER */}

        <Box
          component="footer"
          sx={{
            px: 4,
            py: 2,
            borderTop: '1px solid #E2D9F0',
            bgcolor: '#F8F4FE',
          }}
        >
          <Typography
            sx={{
              fontSize: 11,
              color: COLORS.muted,
              textAlign: 'center',
            }}
          >
            Findora — Helping lost things find
            their way home.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
