
import React, { useEffect, useState } from 'react';

import {
  Box,
  Typography,
  Card,
  Button,
  TextField,
  Chip,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';

import {
  SearchRounded,
  RefreshRounded,
  DeleteOutlineRounded,
  Inventory2Outlined,
  ImageOutlined,
} from '@mui/icons-material';

import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  primaryDark: '#5D43C5',
  title: '#30244F',
  muted: '#786C8B',
  background: '#F3EFFB',
  paper: '#FCFAFF',
  border: '#E3DCF0',
  lavender: '#EEE6FF',
};

// Resolve image URL
const getImageSrc = (value) => {
  if (typeof value !== 'string' || !value.trim()) {
    return '';
  }

  const path = value.trim();

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (path.startsWith('//')) {
    return '';
  }

  const apiBase = axiosClient.defaults.baseURL || '/api';

  const backendOrigin = new URL(
    apiBase,
    window.location.origin
  ).origin;

  if (path.startsWith('/')) {
    return `${backendOrigin}${path}`;
  }

  if (/^(uploads|images)\//i.test(path)) {
    return `${backendOrigin}/${path}`;
  }

  return '';
};

// Small item photo
const ItemPhoto = ({ imageUrl, name }) => {
  const [failedSrc, setFailedSrc] = useState('');

  const src = getImageSrc(imageUrl);
  const showPhoto = Boolean(src && failedSrc !== src);

  return (
    <Box
      sx={{
        width: 54,
        height: 54,
        flexShrink: 0,
        borderRadius: '10px',
        border: `1px solid ${COLORS.border}`,
        bgcolor: COLORS.lavender,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {showPhoto ? (
        <Box
          component="img"
          src={src}
          alt={name || 'Item'}
          onError={() => setFailedSrc(src)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <ImageOutlined
          sx={{
            fontSize: 25,
            color: '#A794D5',
          }}
        />
      )}
    </Box>
  );
};

// Type badge
const TypeBadge = ({ type }) => {
  const isFound =
    String(type).toUpperCase() === 'FOUND';

  return (
    <Chip
      label={type || 'N/A'}
      size="small"
      sx={{
        bgcolor: isFound ? '#E8F8EE' : '#FFF1E2',
        color: isFound ? '#15803D' : '#B76A16',
        fontWeight: 800,
        fontSize: 11,
      }}
    />
  );
};

// Status badge
const StatusBadge = ({ status }) => {
  const value = String(status || 'N/A').toUpperCase();

  const active = value === 'ACTIVE';
  const returned = value === 'RETURNED';

  return (
    <Chip
      label={value}
      size="small"
      sx={{
        bgcolor: active
          ? '#EEE6FF'
          : returned
            ? '#E8F8EE'
            : '#F1EFF5',

        color: active
          ? COLORS.primary
          : returned
            ? '#15803D'
            : COLORS.muted,

        fontWeight: 800,
        fontSize: 11,
      }}
    />
  );
};

const AdminItems = () => {
  const [items, setItems] = useState([]);

  const [search, setSearch] = useState('');
  const [type, setType] = useState('ALL');
  const [status, setStatus] = useState('ALL');

  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const [loadError, setLoadError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [success, setSuccess] = useState('');

  const [deleteItem, setDeleteItem] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // LOAD ITEMS
  useEffect(() => {
    const controller = new AbortController();

    const fetchItems = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const response = await axiosClient.get(
          '/admin/items',
          { signal: controller.signal }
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
          throw new Error('Invalid items response.');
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

        console.error('Load items error:', err);

        setItems([]);
        setLoadError('Unable to load items.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => controller.abort();
  }, [refreshKey]);

  // STATUS FILTER VALUES
  const statuses = [
    ...new Set(
      items
        .map((item) =>
          String(item.status || 'ACTIVE').toUpperCase()
        )
    ),
  ].sort();

  // FILTER ITEMS
  const filteredItems = items.filter((item) => {
    const itemType = String(
      item.type || ''
    ).toUpperCase();

    const itemStatus = String(
      item.status || 'ACTIVE'
    ).toUpperCase();

    const text = [
      item.itemId,
      item.name,
      item.category,
      item.location,
      item.user?.fullName,
      item.type,
      item.status,
    ]
      .filter((value) => value != null)
      .join(' ')
      .toLowerCase();

    return (
      text.includes(search.trim().toLowerCase()) &&
      (type === 'ALL' || itemType === type) &&
      (status === 'ALL' || itemStatus === status)
    );
  });

  // RESET FILTERS
  const resetFilters = () => {
    setSearch('');
    setType('ALL');
    setStatus('ALL');
  };

  // DELETE ITEM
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
    } catch (err) {
      console.error('Delete item error:', err);

      const data = err.response?.data;

      setDeleteError(
        typeof data === 'string' && data.trim()
          ? data
          : data?.message ||
            'Unable to delete item.'
      );
    } finally {
      setDeleting(false);
    }
  };

  // CLOSE DELETE DIALOG
  const closeDeleteDialog = () => {
    if (deleting) return;

    setDeleteItem(null);
    setDeleteError('');
  };

  const filterStyle = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#FFFFFF',
      borderRadius: '10px',
    },
  };

  const tableHeaderStyle = {
    fontWeight: 800,
    fontSize: 12,
    color: COLORS.title,
    borderColor: COLORS.border,
    py: 2,
  };

  const tableCellStyle = {
    fontSize: 13,
    color: COLORS.title,
    borderColor: COLORS.border,
    py: 1.8,
  };

  return (
    <Box
      className="findora-fade-in"
      sx={{
        maxWidth: 1400,
        mx: 'auto',
        pb: 4,
      }}
    >
      {/* PAGE HEADER */}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 27,
              fontWeight: 800,
              color: COLORS.title,
              mb: 0.5,
            }}
          >
            Manage Items
          </Typography>

          <Typography
            sx={{
              color: COLORS.muted,
              fontSize: 13.5,
            }}
          >
            View and manage reported items.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshRounded />}
          disabled={loading || deleting}
          onClick={() => {
            setSuccess('');
            setRefreshKey((prev) => prev + 1);
          }}
          sx={{
            borderRadius: '10px',
            fontWeight: 700,
          }}
        >
          Refresh
        </Button>
      </Box>

      {/* MESSAGES */}

      {loadError && (
        <Alert
          severity="error"
          sx={{ mb: 3, borderRadius: '10px' }}
        >
          {loadError}
        </Alert>
      )}

      {success && (
        <Alert
          severity="success"
          onClose={() => setSuccess('')}
          sx={{ mb: 3, borderRadius: '10px' }}
        >
          {success}
        </Alert>
      )}

      {/* FILTER SECTION */}

      <Card
        sx={{
          p: 2.5,
          mb: 3,
          bgcolor: COLORS.paper,
          border: `1px solid ${COLORS.border}`,
          borderRadius: '15px',
          boxShadow: 'none',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {/* SEARCH */}

          <TextField
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            fullWidth
            sx={{
              ...filterStyle,
              flexGrow: 1,
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded
                    sx={{
                      color: COLORS.muted,
                      fontSize: 21,
                    }}
                  />
                </InputAdornment>
              ),
            }}
          />

          {/* TYPE FILTER */}

          <TextField
            select
            label="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            size="small"
            sx={{
              ...filterStyle,
              width: 175,
              flexShrink: 0,
            }}
          >
            <MenuItem value="ALL">All Types</MenuItem>
            <MenuItem value="LOST">Lost</MenuItem>
            <MenuItem value="FOUND">Found</MenuItem>
          </TextField>

          {/* STATUS FILTER */}

          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            size="small"
            sx={{
              ...filterStyle,
              width: 185,
              flexShrink: 0,
            }}
          >
            <MenuItem value="ALL">All Statuses</MenuItem>

            {status !== 'ALL' &&
              !statuses.includes(status) && (
                <MenuItem value={status}>
                  {status}
                </MenuItem>
              )}

            {statuses.map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </TextField>

          {/* RESET */}

          <Button
            onClick={resetFilters}
            color="inherit"
            sx={{
              flexShrink: 0,
              fontWeight: 700,
            }}
          >
            Clear
          </Button>
        </Box>
      </Card>

      {/* ITEMS TABLE */}

      <Card
        sx={{
          bgcolor: COLORS.paper,
          border: `1px solid ${COLORS.border}`,
          borderRadius: '15px',
          boxShadow: 'none',
          overflow: 'hidden',
        }}
      >
        {/* TABLE HEADER */}

        <Box
          sx={{
            p: 2.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
            }}
          >
            <Inventory2Outlined
              sx={{ color: COLORS.primary }}
            />

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: COLORS.title,
              }}
            >
              Reported Items
            </Typography>
          </Box>

          <Chip
            label={
              loading || loadError
                ? '—'
                : `${filteredItems.length} Items`
            }
            sx={{
              bgcolor: COLORS.lavender,
              color: COLORS.primary,
              fontWeight: 800,
            }}
          />
        </Box>

        {/* LOADING */}

        {loading ? (
          <Box
            sx={{
              py: 8,
              textAlign: 'center',
            }}
          >
            <CircularProgress
              sx={{ color: COLORS.primary }}
            />
          </Box>
        ) : loadError ? (
          <Box
            sx={{
              py: 6,
              textAlign: 'center',
            }}
          >
            <Typography color={COLORS.muted}>
              Items could not be loaded.
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              {/* COLUMN HEADERS */}

              <TableHead
                sx={{
                  bgcolor: '#F0E9FC',
                }}
              >
                <TableRow>
                  {[
                    'Item',
                    'Type',
                    'Category',
                    'Reported By',
                    'Status',
                    'Action',
                  ].map((label) => (
                    <TableCell
                      key={label}
                      sx={tableHeaderStyle}
                    >
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              {/* TABLE BODY */}

              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow
                    key={item.itemId}
                    hover
                    sx={{
                      '&:hover': {
                        bgcolor: '#F8F5FF',
                      },
                    }}
                  >
                    {/* ITEM NAME + PHOTO */}

                    <TableCell sx={tableCellStyle}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          minWidth: 170,
                        }}
                      >
                        <ItemPhoto
                          imageUrl={item.imageUrl}
                          name={item.name}
                        />

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: 13.5,
                              fontWeight: 800,
                              color: COLORS.title,
                              overflowWrap: 'anywhere',
                            }}
                          >
                            {item.name || 'Unnamed Item'}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 11,
                              color: COLORS.muted,
                              mt: 0.3,
                            }}
                          >
                            ID: {item.itemId}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* TYPE */}

                    <TableCell sx={tableCellStyle}>
                      <TypeBadge type={item.type} />
                    </TableCell>

                    {/* CATEGORY */}

                    <TableCell sx={tableCellStyle}>
                      {item.category || 'N/A'}
                    </TableCell>

                    {/* REPORTED BY */}

                    <TableCell sx={tableCellStyle}>
                      {item.user?.fullName || 'Unknown'}
                    </TableCell>

                    {/* STATUS */}

                    <TableCell sx={tableCellStyle}>
                      <StatusBadge status={item.status} />
                    </TableCell>

                    {/* DELETE BUTTON */}

                    <TableCell sx={tableCellStyle}>
                      <Button
                        color="error"
                        variant="outlined"
                        size="small"
                        startIcon={<DeleteOutlineRounded />}
                        disabled={
                          item.itemId == null || deleting
                        }
                        onClick={() => {
                          setDeleteError('');
                          setDeleteItem(item);
                        }}
                        sx={{
                          borderRadius: '9px',
                          fontWeight: 700,
                          textTransform: 'none',
                        }}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {/* NO ITEMS */}

                {filteredItems.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <Box
                        sx={{
                          py: 6,
                          textAlign: 'center',
                        }}
                      >
                        <Inventory2Outlined
                          sx={{
                            fontSize: 40,
                            color: '#B6A8D2',
                            mb: 1,
                          }}
                        />

                        <Typography
                          fontWeight={800}
                          color={COLORS.title}
                          mb={0.5}
                        >
                          {items.length === 0
                            ? 'No Reported Items'
                            : 'No Matching Items'}
                        </Typography>

                        <Typography
                          fontSize={13}
                          color={COLORS.muted}
                        >
                          {items.length === 0
                            ? 'No items have been reported yet.'
                            : 'Try changing your search or filters.'}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* DELETE CONFIRMATION */}

      <Dialog
        open={Boolean(deleteItem)}
        onClose={closeDeleteDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            bgcolor: COLORS.paper,
            borderRadius: '16px',
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.title,
          }}
        >
          Delete Item?
        </DialogTitle>

        <DialogContent>
          <Typography
            fontSize={14}
            color={COLORS.muted}
            mb={2}
          >
            Are you sure you want to permanently delete
            this item?
          </Typography>

          <Typography
            fontWeight={800}
            color={COLORS.title}
          >
            {deleteItem?.name}
          </Typography>

          {deleteError && (
            <Alert
              severity="error"
              sx={{
                mt: 2,
                borderRadius: '10px',
              }}
            >
              {deleteError}
            </Alert>
          )}
        </DialogContent>

        <DialogActions
          sx={{
            p: 2.5,
            gap: 1,
          }}
        >
          <Button
            color="inherit"
            onClick={closeDeleteDialog}
            disabled={deleting}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            disabled={deleting}
            onClick={handleDelete}
            sx={{
              borderRadius: '10px',
              px: 3,
              fontWeight: 700,
            }}
          >
            {deleting ? (
              <CircularProgress
                size={20}
                color="inherit"
              />
            ) : (
              'Delete Item'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminItems;
