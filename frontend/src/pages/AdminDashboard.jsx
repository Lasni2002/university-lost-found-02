
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';

import {
  Inventory2Outlined,
  ReportProblemOutlined,
  CheckCircleOutlineRounded,
  AssignmentTurnedInOutlined,
  ArrowForwardRounded,
  RefreshRounded,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  dark: '#30244F',
  muted: '#786C8B',
  paper: '#FCFAFF',
  border: '#E3DCF0',
};

const cardStyle = {
  bgcolor: COLORS.paper,
  border: `1px solid ${COLORS.border}`,
  borderRadius: '15px',
  boxShadow: 'none',
};

// Support array and paginated API responses
const getArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  return null;
};

const AdminDashboard = () => {
  const [items, setItems] = useState(null);
  const [claims, setClaims] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  // LOAD ADMIN DATA
  useEffect(() => {
    const controller = new AbortController();

    const fetchDashboard = async () => {
      setLoading(true);
      setError('');
      setItems(null);
      setClaims(null);

      const results = await Promise.allSettled([
        axiosClient.get('/admin/items', {
          signal: controller.signal,
        }),

        axiosClient.get('/claims/pending', {
          signal: controller.signal,
        }),
      ]);

      if (controller.signal.aborted) return;

      const [itemsResult, claimsResult] = results;

      const itemList =
        itemsResult.status === 'fulfilled'
          ? getArray(itemsResult.value.data)
          : null;

      const claimList =
        claimsResult.status === 'fulfilled'
          ? getArray(claimsResult.value.data)
          : null;

      setItems(itemList);
      setClaims(claimList);

      if (!itemList || !claimList) {
        setError(
          'Some dashboard statistics could not be loaded.'
        );
      }

      setLoading(false);
    };

    fetchDashboard();

    return () => controller.abort();
  }, [refreshKey]);

  // STATISTICS
  const totalItems = items?.length;

  const lostItems = items?.filter(
    (item) =>
      String(item.type).toUpperCase() === 'LOST'
  ).length;

  const foundItems = items?.filter(
    (item) =>
      String(item.type).toUpperCase() === 'FOUND'
  ).length;

  const pendingClaims = claims?.length;

  const stats = [
    {
      title: 'Total Items',
      value: totalItems,
      icon: Inventory2Outlined,
      color: '#7155D9',
      bg: '#EEE6FF',
    },
    {
      title: 'Lost Items',
      value: lostItems,
      icon: ReportProblemOutlined,
      color: '#B76A16',
      bg: '#FFF1E2',
    },
    {
      title: 'Found Items',
      value: foundItems,
      icon: CheckCircleOutlineRounded,
      color: '#15803D',
      bg: '#E8F8EE',
    },
    {
      title: 'Pending Claims',
      value: pendingClaims,
      icon: AssignmentTurnedInOutlined,
      color: '#2563EB',
      bg: '#E9F1FF',
    },
  ];

  const actions = [
    {
      title: 'Manage Claims',
      description: 'Review pending ownership claims.',
      path: '/admin/claims',
      icon: AssignmentTurnedInOutlined,
    },
    {
      title: 'Manage Items',
      description: 'View and manage reported items.',
      path: '/admin/items',
      icon: Inventory2Outlined,
    },
  ];

  return (
    <Box
      className="findora-fade-in"
      sx={{
        maxWidth: 1300,
        mx: 'auto',
        pb: 4,
      }}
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
              color: COLORS.dark,
              mb: 0.5,
            }}
          >
            Admin Dashboard
          </Typography>

          <Typography
            sx={{
              color: COLORS.muted,
              fontSize: 14,
            }}
          >
            Overview of lost and found reports.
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
            fontWeight: 700,
          }}
        >
          Refresh
        </Button>
      </Box>

      {/* ERROR */}

      {error && (
        <Alert
          severity="warning"
          sx={{ mb: 3, borderRadius: '10px' }}
        >
          {error}
        </Alert>
      )}

      {/* STATISTICS */}

      <Typography
        sx={{
          fontSize: 18,
          fontWeight: 800,
          color: COLORS.dark,
          mb: 2.5,
        }}
      >
        Overview
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(4, minmax(0, 1fr))',
          gap: 2.5,
          mb: 4,

          '@media (max-width: 1100px)': {
            gridTemplateColumns:
              'repeat(2, minmax(0, 1fr))',
          },
        }}
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              sx={{
                ...cardStyle,
                p: 3,
              }}
            >
              {/* STAT ICON */}

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: stat.bg,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2.5,
                }}
              >
                <Icon
                  sx={{
                    color: stat.color,
                    fontSize: 26,
                  }}
                />
              </Box>

              {/* STAT COUNT */}

              <Typography
                sx={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: COLORS.dark,
                  mb: 0.5,
                }}
              >
                {loading ? (
                  <CircularProgress
                    size={25}
                    sx={{ color: stat.color }}
                  />
                ) : (
                  stat.value ?? '—'
                )}
              </Typography>

              {/* STAT LABEL */}

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: COLORS.muted,
                }}
              >
                {stat.title}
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
          color: COLORS.dark,
          mb: 2.5,
        }}
      >
        Quick Actions
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(2, minmax(0, 1fr))',
          gap: 2.5,
        }}
      >
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Card
              key={action.path}
              sx={{
                ...cardStyle,
                p: 3.5,
              }}
            >
              {/* ACTION ICON */}

              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: '#EEE6FF',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                <Icon
                  sx={{
                    fontSize: 26,
                    color: COLORS.primary,
                  }}
                />
              </Box>

              {/* ACTION TITLE */}

              <Typography
                sx={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: COLORS.dark,
                  mb: 1,
                }}
              >
                {action.title}
              </Typography>

              {/* DESCRIPTION */}

              <Typography
                sx={{
                  color: COLORS.muted,
                  fontSize: 13,
                  mb: 2.5,
                }}
              >
                {action.description}
              </Typography>

              {/* OPEN BUTTON */}

              <Button
                component={Link}
                to={action.path}
                variant="outlined"
                endIcon={<ArrowForwardRounded />}
                sx={{
                  borderRadius: '10px',
                  fontWeight: 700,
                  px: 2.5,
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

export default AdminDashboard;
