
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  TextField,
  Button,
  Chip,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
} from '@mui/material';

import {
  EditOutlined,
  DeleteOutlineRounded,
  RefreshRounded,
  ImageOutlined,
} from '@mui/icons-material';

import axiosClient from '../api/axiosClient';
import EditItemModal from './EditItemModal';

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

// Only use image URLs or paths that can be served.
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

// Small item photo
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

const MyReports = () => {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState('ALL');
  const [search, setSearch] = useState('');

  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [success, setSuccess] = useState('');

  const [refreshKey, setRefreshKey] = useState(0);

  // Logged-in user
  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem('user') || 'null'
    );
  } catch {
    user = null;
  }

  const userId = user?.userId;

  // Fetch reports
  useEffect(() => {
    const controller = new AbortController();

    const fetchReports = async () => {
      if (userId == null) {
        setItems([]);
        setError('Please log in to view your reports.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const response = await axiosClient.get(
          '/items/all',
          { signal: controller.signal }
        );

        const data = response.data;

        const allItems = Array.isArray(data)
          ? data
          : Array.isArray(data?.content)
            ? data.content
            : Array.isArray(data?.items)
              ? data.items
              : null;

        if (!allItems) {
          throw new Error('Invalid response');
        }

        const myItems = allItems.filter((item) => {
          const ownerId =
            item.user?.userId ??
            item.userId ??
            item.reporter?.userId;

          return (
            ownerId != null &&
            String(ownerId) === String(userId)
          );
        });

        if (!controller.signal.aborted) {
          setItems(myItems);
        }
      } catch (err) {
        if (
          controller.signal.aborted ||
          err.code === 'ERR_CANCELED'
        ) {
          return;
        }

        setError('Unable to load your reports.');
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchReports();

    return () => controller.abort();
  }, [userId, refreshKey]);

  // Filter reports
  const filteredItems = items.filter((item) => {
    const itemType = String(
      item.type || ''
    ).toUpperCase();

    const matchesTab =
      tab === 'ALL' || itemType === tab;

    const text = [
      item.name,
      item.category,
      item.location,
      item.status,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return (
      matchesTab &&
      text.includes(search.trim().toLowerCase())
    );
  });

  // After item edit
  const handleItemSaved = () => {
    setSuccess('Item updated successfully!');
    setRefreshKey((prev) => prev + 1);
  };

  // Delete report
  const handleDelete = async () => {
    if (
      deleteItem?.itemId == null ||
      deleting
    ) {
      return;
    }

    const itemId = deleteItem.itemId;

    setDeleting(true);
    setDeleteError('');
    setSuccess('');

    try {
      await axiosClient.delete(
        `/items/${encodeURIComponent(itemId)}`
      );

      setItems((previous) =>
        previous.filter(
          (item) =>
            String(item.itemId) !== String(itemId)
        )
      );

      setDeleteItem(null);
      setSuccess('Item deleted successfully!');
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      const data = err.response?.data;

      setDeleteError(
        typeof data === 'string'
          ? data
          : data?.message ||
            'Failed to delete the item.'
      );
    } finally {
      setDeleting(false);
    }
  };

  const lostCount = items.filter(
    (item) =>
      String(item.type).toUpperCase() === 'LOST'
  ).length;

  const foundCount = items.filter(
    (item) =>
      String(item.type).toUpperCase() === 'FOUND'
  ).length;

  return (
    <Box className="findora-fade-in" sx={{ pb: 4 }}>
      {/* HEADER */}

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography
            variant="h5"
            fontWeight={800}
            color={COLORS.dark}
          >
            My Reports
          </Typography>

          <Typography color={COLORS.muted} fontSize={13}>
            Manage your reported items.
          </Typography>
        </Box>

        <Button
          startIcon={<RefreshRounded />}
          variant="outlined"
          disabled={loading || deleting}
          onClick={() =>
            setRefreshKey((prev) => prev + 1)
          }
        >
          Refresh
        </Button>
      </Box>

      {success && (
        <Alert
          severity="success"
          onClose={() => setSuccess('')}
          sx={{ mb: 2 }}
        >
          {success}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* COUNTS */}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 2,
          mb: 3,
        }}
      >
        {[
          {
            label: 'Total Reports',
            value: items.length,
            bg: '#EEE6FF',
          },
          {
            label: 'Lost Items',
            value: lostCount,
            bg: COLORS.lostBg,
          },
          {
            label: 'Found Items',
            value: foundCount,
            bg: COLORS.foundBg,
          },
        ].map((stat) => (
          <Card
            key={stat.label}
            sx={{
              p: 2.5,
              bgcolor: stat.bg,
              borderRadius: '13px',
              boxShadow: 'none',
            }}
          >
            <Typography
              fontSize={25}
              fontWeight={800}
              color={COLORS.dark}
            >
              {loading || error ? '—' : stat.value}
            </Typography>

            <Typography
              fontSize={13}
              color={COLORS.muted}
            >
              {stat.label}
            </Typography>
          </Card>
        ))}
      </Box>

      {/* SEARCH AND FILTERS */}

      <Card
        sx={{
          p: 2,
          mb: 3,
          bgcolor: '#FCFAFF',
          border: `1px solid ${COLORS.border}`,
          borderRadius: '13px',
          boxShadow: 'none',
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          gap={2}
        >
          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
          >
            <Tab value="ALL" label="All" />
            <Tab value="LOST" label="Lost" />
            <Tab value="FOUND" label="Found" />
          </Tabs>

          <TextField
            size="small"
            placeholder="Search reports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ width: 250 }}
          />
        </Box>
      </Card>

      {/* REPORT CARDS */}

      {loading ? (
        <Box textAlign="center" py={7}>
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(2, minmax(0, 1fr))',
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
                  borderRadius: '15px',
                  boxShadow: 'none',
                }}
              >
                {/* DETAILS + PHOTO */}

                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 2,
                    mb: 2.5,
                  }}
                >
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Chip
                      size="small"
                      label={isFound ? 'FOUND' : 'LOST'}
                      sx={{
                        bgcolor: isFound
                          ? COLORS.foundBg
                          : COLORS.lostBg,
                        color: isFound
                          ? COLORS.found
                          : COLORS.lost,
                        fontWeight: 800,
                        mb: 1.5,
                      }}
                    />

                    <Typography
                      fontSize={17}
                      fontWeight={800}
                      color={COLORS.dark}
                      sx={{
                        mb: 1,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {item.name || 'Unnamed Item'}
                    </Typography>

                    <Typography
                      fontSize={13}
                      color={COLORS.muted}
                      mb={0.7}
                    >
                      {item.category || 'Other'}
                    </Typography>

                    <Typography
                      fontSize={13}
                      color={COLORS.muted}
                      mb={0.7}
                    >
                      {item.location || 'No location'}
                    </Typography>

                    <Typography
                      fontSize={12}
                      color={COLORS.muted}
                    >
                      Status: {item.status || 'N/A'}
                    </Typography>
                  </Box>

                  <ItemPhoto
                    imageUrl={item.imageUrl}
                    name={item.name || 'Item'}
                  />
                </Box>

                {/* BUTTONS */}

                <Box display="flex" gap={1.5}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<EditOutlined />}
                    disabled={item.itemId == null}
                    onClick={() => setEditItem(item)}
                    sx={{ borderRadius: '9px' }}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteOutlineRounded />}
                    disabled={item.itemId == null}
                    onClick={() => {
                      setDeleteError('');
                      setDeleteItem(item);
                    }}
                    sx={{ borderRadius: '9px' }}
                  >
                    Delete
                  </Button>
                </Box>
              </Card>
            );
          })}

          {!error && filteredItems.length === 0 && (
            <Typography color={COLORS.muted}>
              No reports found.
            </Typography>
          )}
        </Box>
      )}

      {/* EDIT POPUP */}

      <EditItemModal
        open={Boolean(editItem)}
        item={editItem}
        onClose={() => setEditItem(null)}
        onSaved={handleItemSaved}
      />

      {/* DELETE POPUP */}

      <Dialog
        open={Boolean(deleteItem)}
        onClose={() => {
          if (!deleting) setDeleteItem(null);
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Delete Item?</DialogTitle>

        <DialogContent>
          <Typography>
            Delete "{deleteItem?.name}" permanently?
          </Typography>

          {deleteError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {deleteError}
            </Alert>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            color="inherit"
            disabled={deleting}
            onClick={() => setDeleteItem(null)}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyReports;
