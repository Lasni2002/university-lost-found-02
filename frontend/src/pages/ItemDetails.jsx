
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';

import {
  ArrowBackRounded,
  ImageOutlined,
  LocationOnOutlined,
  CalendarTodayOutlined,
} from '@mui/icons-material';

import { Link, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  dark: '#30244F',
  muted: '#786C8B',
  paper: '#FCFAFF',
  border: '#E3DCF0',
  lavender: '#EEE6FF',
};

// GET IMAGE URL
const getImageUrl = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') {
    return '';
  }

  const url = imageUrl.trim();

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  if (url.startsWith('//')) return '';

  const apiBase = axiosClient.defaults.baseURL || '/api';

  const backendOrigin = new URL(
    apiBase,
    window.location.origin
  ).origin;

  if (url.startsWith('/')) {
    return `${backendOrigin}${url}`;
  }

  if (/^(uploads|images)\//i.test(url)) {
    return `${backendOrigin}/${url}`;
  }

  return '';
};

// ITEM PHOTO
const ItemPhoto = ({ imageUrl, name }) => {
  const [failedSrc, setFailedSrc] = useState('');

  const src = getImageUrl(imageUrl);
  const showImage = src && failedSrc !== src;

  return (
    <Box
      sx={{
        width: '100%',
        height: 350,
        bgcolor: '#F3EFFB',
        borderRadius: '14px',
        border: `1px solid ${COLORS.border}`,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {showImage ? (
        <Box
          component="img"
          src={src}
          alt={name || 'Item photo'}
          onError={() => setFailedSrc(src)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            p: 2,
          }}
        />
      ) : (
        <Box textAlign="center">
          <ImageOutlined
            sx={{
              fontSize: 65,
              color: '#B2A0DD',
              mb: 1,
            }}
          />
          <Typography
            color={COLORS.muted}
            fontSize={13}
          >
            No Photo Available
          </Typography>
        </Box>
      )}
    </Box>
  );
};

// DETAIL FIELD
const DetailField = ({ label, value, icon }) => (
  <Box
    sx={{
      py: 1.5,
      borderBottom: '1px solid #EEE8F5',
    }}
  >
    <Typography
      sx={{
        fontSize: 12,
        color: COLORS.muted,
        mb: 0.8,
      }}
    >
      {label}
    </Typography>

    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
      }}
    >
      {icon}

      <Typography
        sx={{
          fontSize: 14,
          fontWeight: 600,
          color: COLORS.dark,
          overflowWrap: 'anywhere',
        }}
      >
        {value || 'Not provided'}
      </Typography>
    </Box>
  </Box>
);

const ItemDetails = () => {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FETCH ITEM DETAILS
  useEffect(() => {
    const controller = new AbortController();

    const fetchItem = async () => {
      setLoading(true);
      setError('');
      setItem(null);

      try {
        const response = await axiosClient.get(
          `/items/${encodeURIComponent(id)}`,
          {
            signal: controller.signal,
          }
        );

        if (!controller.signal.aborted) {
          setItem(response.data);
        }
      } catch (err) {
        if (
          controller.signal.aborted ||
          err.code === 'ERR_CANCELED'
        ) {
          return;
        }

        setError('Unable to load item details.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchItem();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <Box textAlign="center" py={8}>
        <CircularProgress
          sx={{ color: COLORS.primary }}
        />
      </Box>
    );
  }

  if (error || !item) {
    return (
      <Alert severity="error">
        {error || 'Item not found.'}
      </Alert>
    );
  }

  const isFound =
    String(item.type).toUpperCase() === 'FOUND';

  const isActive =
    String(item.status).toUpperCase() === 'ACTIVE';

  const canClaim =
    isFound && isActive && item.itemId != null;

  const details = [
    {
      label: 'Category',
      value: item.category,
    },
    {
      label: 'Brand',
      value: item.brand,
    },
    {
      label: 'Color',
      value: item.color,
    },
    {
      label: 'Location',
      value: item.location,
      icon: (
        <LocationOnOutlined
          sx={{ fontSize: 17, color: COLORS.primary }}
        />
      ),
    },
    {
      label: 'Date',
      value: item.itemDate,
      icon: (
        <CalendarTodayOutlined
          sx={{ fontSize: 15, color: COLORS.primary }}
        />
      ),
    },
    {
      label: 'Status',
      value: item.status,
    },
  ];

  return (
    <Box
      className="findora-fade-in"
      sx={{
        maxWidth: 1100,
        mx: 'auto',
        pb: 4,
      }}
    >
      {/* BACK BUTTON */}

      <Button
        component={Link}
        to="/browse"
        startIcon={<ArrowBackRounded />}
        sx={{
          mb: 3,
          fontWeight: 700,
          color: COLORS.primary,
        }}
      >
        Back to Browse
      </Button>

      {/* MAIN CARD */}

      <Card
        sx={{
          p: 4,
          bgcolor: COLORS.paper,
          border: `1px solid ${COLORS.border}`,
          borderRadius: '18px',
          boxShadow: 'none',
        }}
      >
        {/* TWO COLUMN LAYOUT */}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns:
              'minmax(0, 1fr) minmax(0, 1.15fr)',
            gap: 4,
            alignItems: 'start',

            '@media (max-width: 850px)': {
              gridTemplateColumns: '1fr',
            },
          }}
        >
          {/* LEFT - ITEM PHOTO */}

          <Box>
            <ItemPhoto
              imageUrl={item.imageUrl}
              name={item.name}
            />
          </Box>

          {/* RIGHT - ITEM DETAILS */}

          <Box>
            {/* ITEM TYPE */}

            <Chip
              label={isFound ? 'FOUND' : 'LOST'}
              size="small"
              sx={{
                mb: 2,
                bgcolor: isFound
                  ? '#E8F8EE'
                  : COLORS.lavender,
                color: isFound
                  ? '#15803D'
                  : COLORS.primary,
                fontWeight: 800,
                px: 1,
              }}
            />

            {/* ITEM NAME */}

            <Typography
              sx={{
                fontSize: 27,
                fontWeight: 900,
                color: COLORS.dark,
                mb: 2,
                overflowWrap: 'anywhere',
              }}
            >
              {item.name || 'Unnamed Item'}
            </Typography>

            {/* DETAILS GRID */}

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                columnGap: 3,
                rowGap: 0.5,
              }}
            >
              {details.map((detail) => (
                <DetailField
                  key={detail.label}
                  label={detail.label}
                  value={detail.value}
                  icon={detail.icon}
                />
              ))}
            </Box>

            {/* CLAIM BUTTON */}

            {canClaim && (
              <Button
                component={Link}
                to={`/claim/${item.itemId}`}
                variant="contained"
                sx={{
                  mt: 3,
                  bgcolor: COLORS.primary,
                  borderRadius: '10px',
                  px: 3,
                  py: 1.2,
                  fontWeight: 700,

                  '&:hover': {
                    bgcolor: '#5D43C5',
                  },
                }}
              >
                Claim This Item
              </Button>
            )}
          </Box>
        </Box>

        {/* DESCRIPTION */}

        <Divider sx={{ my: 4, borderColor: COLORS.border }} />

        <Box>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: COLORS.dark,
              mb: 1.5,
            }}
          >
            Description
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              lineHeight: 1.8,
              color: COLORS.muted,
              whiteSpace: 'pre-wrap',
            }}
          >
            {item.description || 'No description provided.'}
          </Typography>
        </Box>
      </Card>
    </Box>
  );
};

export default ItemDetails;
