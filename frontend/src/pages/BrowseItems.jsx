
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  TextField,
  Button,
  Chip,
  CircularProgress,
  Alert,
  MenuItem,
} from '@mui/material';

import {
  ImageOutlined,
  LocationOnOutlined,
  ArrowForwardRounded,
} from '@mui/icons-material';

import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  dark: '#30244F',
  muted: '#786C8B',
  border: '#E3DCF0',
  lost: '#B76A16',
  lostBg: '#FFF1E2',
  found: '#15803D',
  foundBg: '#E8F8EE',
};

// Convert valid stored URLs/paths to image sources.
const getImageSrc = (value) => {
  if (typeof value !== 'string') return '';

  const path = value.trim();

  if (/^https?:\/\//i.test(path)) return path;

  if (path.startsWith('/') && !path.startsWith('//')) {
    return path;
  }

  if (/^(uploads|images)\//i.test(path)) {
    return `/${path}`;
  }

  return '';
};

// Thumbnail component
const ItemPhoto = ({ imageUrl, name }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const src = getImageSrc(imageUrl);

  return (
    <Box
      sx={{
        width: 100,
        height: 100,
        flexShrink: 0,
        borderRadius: '12px',
        bgcolor: '#EEE6FF',
        border: '1px solid #E3DCF0',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {src && !failed ? (
        <Box
          component="img"
          src={src}
          alt={`${name} photo`}
          onError={() => setFailed(true)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <ImageOutlined
          sx={{
            fontSize: 34,
            color: '#A794D5',
          }}
        />
      )}
    </Box>
  );
};

const BrowseItems = () => {
  const [items, setItems] = useState([]);
  const [type, setType] = useState('ALL');
  const [category, setCategory] = useState('ALL');
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch items
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setLoading(true);
      setError('');

      try {
        const params = {};

        if (type !== 'ALL') {
          params.type = type;
        }

        if (category !== 'ALL') {
          params.category = category;
        }

        const response = await axiosClient.get(
          '/items/all',
          {
            params,
            signal: controller.signal,
          }
        );

        const data = response.data;

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.content)
            ? data.content
            : Array.isArray(data?.items)
              ? data.items
              : null;

        if (!list) {
          throw new Error('Invalid items response');
        }

        if (!controller.signal.aborted) {
          setItems(list);
        }
      } catch (err) {
        if (
          controller.signal.aborted ||
          err.code === 'ERR_CANCELED'
        ) {
          return;
        }

        console.error('Browse items error:', err);
        setError('Unable to load items.');
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => controller.abort();
  }, [type, category]);

  // Available categories
  const categories = [
    ...new Set(
      items
        .map((item) => item.category)
        .filter(Boolean)
    ),
  ].sort();

  // Search
  const filteredItems = items.filter((item) => {
    const text = [
      item.name,
      item.category,
      item.location,
      item.brand,
      item.color,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return text.includes(
      search.trim().toLowerCase()
    );
  });

  return (
    <Box className="findora-fade-in" sx={{ pb: 4 }}>
      {/* HEADER */}

      <Typography
        variant="h5"
        fontWeight={800}
        color={COLORS.dark}
        mb={1}
      >
        Browse Items
      </Typography>

      <Typography
        fontSize={13.5}
        color={COLORS.muted}
        mb={3}
      >
        Search lost and found items.
      </Typography>

      {/* FILTER SECTION */}

      <Card
        sx={{
          p: 2.5,
          mb: 3,
          bgcolor: '#FCFAFF',
          border: `1px solid ${COLORS.border}`,
          borderRadius: '14px',
          boxShadow: 'none',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'center',
          }}
        >
          {/* SEARCH */}

          <TextField
            fullWidth
            size="small"
            label="Search Items"
            placeholder="Search item name or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
              },
            }}
          />

          {/* TYPE FILTER */}

          <TextField
            select
            size="small"
            label="Type"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setCategory('ALL');
            }}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="ALL">All Types</MenuItem>
            <MenuItem value="LOST">Lost</MenuItem>
            <MenuItem value="FOUND">Found</MenuItem>
          </TextField>

          {/* CATEGORY FILTER */}

          <TextField
            select
            size="small"
            label="Category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="ALL">
              All Categories
            </MenuItem>

            {category !== 'ALL' &&
              !categories.includes(category) && (
                <MenuItem value={category}>
                  {category}
                </MenuItem>
              )}

            {categories.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Card>

      {/* ERROR */}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* ITEMS GRID */}

      {loading ? (
        <Box textAlign="center" py={7}>
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(3, minmax(0, 1fr))',
            gap: 2.5,
          }}
        >
          {filteredItems.map((item) => {
            const isFound =
              String(item.type).toUpperCase() ===
              'FOUND';

            return (
              <Card
                key={item.itemId}
                sx={{
                  p: 3,
                  bgcolor: '#FCFAFF',
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '16px',
                  boxShadow: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* ITEM INFORMATION + PHOTO */}

                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 1.5,
                    mb: 2.5,
                    flex: 1,
                  }}
                >
                  {/* LEFT SIDE */}

                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Chip
                      size="small"
                      label={
                        isFound ? 'FOUND' : 'LOST'
                      }
                      sx={{
                        bgcolor: isFound
                          ? COLORS.foundBg
                          : COLORS.lostBg,
                        color: isFound
                          ? COLORS.found
                          : COLORS.lost,
                        fontWeight: 800,
                        mb: 2,
                      }}
                    />

                    <Typography
                      sx={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: COLORS.dark,
                        mb: 1,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {item.name || 'Unnamed Item'}
                    </Typography>

                    <Typography
                      fontSize={13}
                      color={COLORS.muted}
                      mb={1}
                    >
                      {item.category || 'Other'}
                    </Typography>

                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 0.5,
                      }}
                    >
                      <LocationOnOutlined
                        sx={{
                          fontSize: 17,
                          color: COLORS.primary,
                          flexShrink: 0,
                        }}
                      />

                      <Typography
                        fontSize={12.5}
                        color={COLORS.muted}
                        sx={{
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {item.location || 'No location'}
                      </Typography>
                    </Box>
                  </Box>

                  {/* RIGHT SIDE PHOTO */}

                  <ItemPhoto
                    imageUrl={item.imageUrl}
                    name={item.name || 'Item'}
                  />
                </Box>

                {/* VIEW DETAILS */}

                <Button
                  component={Link}
                  to={`/item/${item.itemId}`}
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardRounded />}
                  disabled={item.itemId == null}
                  sx={{
                    alignSelf: 'flex-start',
                    borderRadius: '9px',
                    fontWeight: 700,
                    px: 2,
                  }}
                >
                  View Details
                </Button>
              </Card>
            );
          })}

          {!error && filteredItems.length === 0 && (
            <Typography
              color={COLORS.muted}
              sx={{ gridColumn: '1 / -1' }}
            >
              No items found.
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default BrowseItems;
