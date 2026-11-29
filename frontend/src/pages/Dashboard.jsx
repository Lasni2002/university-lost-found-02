
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';

import {
  ReportProblemOutlined,
  Inventory2Outlined,
  AssignmentOutlined,
  CheckCircleOutlineRounded,
  SearchRounded,
  RefreshRounded,
  ArrowForwardRounded,
} from '@mui/icons-material';

import {
  Link as RouterLink,
  useNavigate,
} from 'react-router-dom';

import axiosClient from '../api/axiosClient';

const statsConfig = [
  {
    key: 'myLostItems',
    title: 'Lost Items',
    icon: ReportProblemOutlined,
    bg: '#FFF1E2',
    color: '#B76A16',
  },
  {
    key: 'myFoundItems',
    title: 'Found Items',
    icon: Inventory2Outlined,
    bg: '#E8F8EE',
    color: '#15803D',
  },
  {
    key: 'activeClaims',
    title: 'Active Claims',
    icon: AssignmentOutlined,
    bg: '#EEE6FF',
    color: '#7155D9',
  },
  {
    key: 'recoveredItems',
    title: 'Recovered Items',
    icon: CheckCircleOutlineRounded,
    bg: '#E6F2FF',
    color: '#2476AE',
  },
];

const actions = [
  {
    title: 'Report Lost Item',
    path: '/report-lost',
    icon: ReportProblemOutlined,
  },
  {
    title: 'Report Found Item',
    path: '/report-found',
    icon: Inventory2Outlined,
  },
  {
    title: 'Browse Items',
    path: '/browse',
    icon: SearchRounded,
  },
  {
    title: 'My Reports',
    path: '/my-reports',
    icon: AssignmentOutlined,
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    let currentUser;

    try {
      currentUser = JSON.parse(
        localStorage.getItem('user') || 'null'
      );
    } catch {
      currentUser = null;
    }

    if (!currentUser?.userId) {
      navigate('/login', { replace: true });
      return () => controller.abort();
    }

    setUser(currentUser);

    const loadStats = async () => {
      setLoading(true);
      setError('');
      setStats(null);

      try {
        const response = await axiosClient.get(
          `/dashboard/stats/${encodeURIComponent(
            currentUser.userId
          )}`,
          { signal: controller.signal }
        );

        if (
          !response.data ||
          typeof response.data !== 'object' ||
          Array.isArray(response.data)
        ) {
          throw new Error('Invalid statistics response');
        }

        if (!controller.signal.aborted) {
          setStats(response.data);
        }
      } catch (err) {
        if (
          controller.signal.aborted ||
          err.code === 'ERR_CANCELED'
        ) {
          return;
        }

        setError('Unable to load dashboard statistics.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadStats();

    return () => controller.abort();
  }, [navigate, refreshKey]);

  if (!user) return null;

  const firstName =
    user.fullName?.trim().split(/\s+/)[0] ||
    'Student';

  return (
    <Box
      className="findora-fade-in"
      sx={{ pb: 4 }}
    >
      {/* HEADER */}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 4,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 27,
              fontWeight: 800,
              color: '#30244F',
            }}
          >
            My Dashboard
          </Typography>

          <Typography
            sx={{
              color: '#786C8B',
              fontSize: 14,
              mt: 0.5,
            }}
          >
            Welcome back, {firstName}!
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshRounded />}
          disabled={loading}
          onClick={() =>
            setRefreshKey((prev) => prev + 1)
          }
          sx={{
            borderRadius: '10px',
          }}
        >
          Refresh
        </Button>
      </Box>

      {/* ERROR */}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* STATISTICS */}

      <Typography
        sx={{
          fontSize: 18,
          fontWeight: 800,
          color: '#30244F',
          mb: 2,
        }}
      >
        Overview
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 2.5,
          mb: 4,
          '@media (max-width: 1100px)': {
            gridTemplateColumns: 'repeat(2, 1fr)',
          },
        }}
      >
        {statsConfig.map((item) => {
          const Icon = item.icon;

          const value = stats?.[item.key];

          const count =
            value != null &&
            Number.isSafeInteger(Number(value)) &&
            Number(value) >= 0
              ? Number(value).toLocaleString()
              : '—';

          return (
            <Card
              key={item.key}
              sx={{
                p: 3,
                bgcolor: item.bg,
                borderRadius: '16px',
                boxShadow: 'none',
              }}
            >
              <Icon
                sx={{
                  fontSize: 30,
                  color: item.color,
                  mb: 2,
                }}
              />

              <Typography
                sx={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: '#30244F',
                  mb: 0.5,
                }}
              >
                {loading ? (
                  <CircularProgress size={23} />
                ) : (
                  count
                )}
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#30244F',
                }}
              >
                {item.title}
              </Typography>
            </Card>
          );
        })}
      </Box>

      {/* QUICK ACTIONS */}

      <Typography
        sx={{
          fontSize: 18,
          fontWeight: 800,
          color: '#30244F',
          mb: 2,
        }}
      >
        Quick Actions
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 2.5,
        }}
      >
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Card
              key={action.path}
              sx={{
                p: 3,
                borderRadius: '15px',
                bgcolor: '#FCFAFF',
                border: '1px solid #E3DCF0',
                boxShadow: 'none',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  mb: 2,
                }}
              >
                <Icon
                  sx={{
                    color: '#7155D9',
                    fontSize: 27,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: '#30244F',
                  }}
                >
                  {action.title}
                </Typography>
              </Box>

              <Button
                component={RouterLink}
                to={action.path}
                variant="outlined"
                endIcon={<ArrowForwardRounded />}
                size="small"
                sx={{
                  borderRadius: '9px',
                  fontWeight: 700,
                }}
              >
                Open
              </Button>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Dashboard;
