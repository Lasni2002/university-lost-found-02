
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';

import {
  RefreshRounded,
  SearchRounded,
  CheckCircleOutlineRounded,
  AssignmentTurnedInOutlined,
  Inventory2Outlined,
  PersonOutlineRounded,
} from '@mui/icons-material';

import axiosClient from '../api/axiosClient';

const COLORS = {
  primary: '#7155D9',
  title: '#30244F',
  muted: '#786C8B',
  paper: '#FCFAFF',
  border: '#E3DCF0',
  lavender: '#EEE6FF',
};

const AdminClaims = () => {
  const [claims, setClaims] = useState([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [action, setAction] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // LOAD PENDING CLAIMS
  useEffect(() => {
    const controller = new AbortController();

    const loadClaims = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const response = await axiosClient.get(
          '/claims/pending',
          { signal: controller.signal }
        );

        const data = response.data;

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.content)
            ? data.content
            : null;

        if (!list) {
          throw new Error('Invalid claims response');
        }

        if (!controller.signal.aborted) {
          setClaims(list);
        }
      } catch (err) {
        if (
          controller.signal.aborted ||
          err.code === 'ERR_CANCELED'
        ) {
          return;
        }

        console.error('Load claims error:', err);

        setClaims([]);
        setLoadError('Unable to load pending claims.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadClaims();

    return () => controller.abort();
  }, [refreshKey]);

  // SEARCH
  const filteredClaims = claims.filter((claim) => {
    const text = [
      claim.claimId,
      claim.item?.name,
      claim.item?.category,
      claim.item?.location,
      claim.claimant?.fullName,
      claim.explanation,
      claim.identifyingDetails,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return text.includes(search.trim().toLowerCase());
  });

  // APPROVE / REJECT CLAIM
  const confirmAction = async () => {
    if (!action || submitting) return;

    let admin = null;

    try {
      admin = JSON.parse(
        localStorage.getItem('user') || 'null'
      );
    } catch {
      admin = null;
    }

    if (admin?.userId == null) {
      setError('Admin session missing. Please log in again.');
      setAction(null);
      return;
    }

    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      await axiosClient.put(
        `/claims/${encodeURIComponent(action.claimId)}/${action.type}`,
        null,
        {
          params: {
            adminId: admin.userId,
          },
        }
      );

      setMessage(
        action.type === 'approve'
          ? 'Claim approved successfully!'
          : 'Claim rejected successfully!'
      );

      setAction(null);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      console.error('Update claim error:', err);

      const data = err.response?.data;

      setError(
        typeof data === 'string' && data.trim()
          ? data
          : data?.message || 'Unable to update claim.'
      );

      setAction(null);
    } finally {
      setSubmitting(false);
    }
  };

  const detailLabel = {
    fontSize: 12,
    color: COLORS.muted,
    mb: 0.5,
  };

  const detailValue = {
    fontSize: 14,
    fontWeight: 600,
    color: COLORS.title,
    overflowWrap: 'anywhere',
  };

  return (
    <Box
      className="findora-fade-in"
      sx={{
        maxWidth: 1200,
        mx: 'auto',
        pb: 4,
      }}
    >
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
            color={COLORS.title}
          >
            Manage Claims
          </Typography>

          <Typography
            color={COLORS.muted}
            fontSize={13}
            mt={0.5}
          >
            Review pending ownership claims.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshRounded />}
          disabled={loading || submitting}
          onClick={() =>
            setRefreshKey((prev) => prev + 1)
          }
          sx={{ borderRadius: '10px' }}
        >
          Refresh
        </Button>
      </Box>

      {/* MESSAGES */}

      {loadError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {loadError}
        </Alert>
      )}

      {error && (
        <Alert
          severity="error"
          onClose={() => setError('')}
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {message && (
        <Alert
          severity="success"
          onClose={() => setMessage('')}
          sx={{ mb: 2 }}
        >
          {message}
        </Alert>
      )}

      {/* MAIN CARD */}

      <Card
        sx={{
          bgcolor: COLORS.paper,
          border: `1px solid ${COLORS.border}`,
          borderRadius: '16px',
          boxShadow: 'none',
          p: 3,
        }}
      >
        {/* TITLE AND COUNT */}

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                width: 44,
                height: 44,
                bgcolor: COLORS.lavender,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <AssignmentTurnedInOutlined
                sx={{ color: COLORS.primary }}
              />
            </Box>

            <Typography
              fontSize={18}
              fontWeight={800}
              color={COLORS.title}
            >
              Pending Claims
            </Typography>
          </Box>

          <Chip
            label={loading || loadError ? '—' : claims.length}
            sx={{
              bgcolor: COLORS.lavender,
              color: COLORS.primary,
              fontWeight: 800,
            }}
          />
        </Box>

        {/* SEARCH FIELD */}

        <TextField
          fullWidth
          size="small"
          placeholder="Search claims..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            mb: 3,
            '& .MuiOutlinedInput-root': {
              bgcolor: '#FFFFFF',
              borderRadius: '10px',
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRounded
                  sx={{ color: COLORS.muted }}
                />
              </InputAdornment>
            ),
          }}
        />

        {/* LOADING STATE */}

        {loading ? (
          <Box textAlign="center" py={7}>
            <CircularProgress
              sx={{ color: COLORS.primary }}
            />
          </Box>
        ) : loadError ? (
          <Box textAlign="center" py={5}>
            <Typography color={COLORS.muted}>
              Could not load claims. Please try Refresh.
            </Typography>
          </Box>
        ) : filteredClaims.length === 0 ? (
          /* EMPTY STATE */

          <Box
            sx={{
              py: 7,
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 65,
                height: 65,
                borderRadius: '50%',
                bgcolor: '#E8F8EE',
                mx: 'auto',
                mb: 2,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {claims.length === 0 ? (
                <CheckCircleOutlineRounded
                  sx={{
                    fontSize: 36,
                    color: '#15803D',
                  }}
                />
              ) : (
                <SearchRounded
                  sx={{
                    fontSize: 34,
                    color: '#15803D',
                  }}
                />
              )}
            </Box>

            <Typography
              fontWeight={800}
              fontSize={18}
              color={COLORS.title}
              mb={1}
            >
              {claims.length === 0
                ? 'All Caught Up!'
                : 'No Matching Claims'}
            </Typography>

            <Typography
              fontSize={13}
              color={COLORS.muted}
            >
              {claims.length === 0
                ? 'No pending claims to review right now.'
                : 'Try another search.'}
            </Typography>
          </Box>
        ) : (
          /* CLAIM LIST */

          <Box display="flex" flexDirection="column" gap={2}>
            {filteredClaims.map((claim) => (
              <Card
                key={claim.claimId}
                sx={{
                  p: 3,
                  bgcolor: '#FFFFFF',
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: '12px',
                  boxShadow: 'none',
                }}
              >
                {/* CLAIM HEADER */}

                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  mb={2.5}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    <Inventory2Outlined
                      sx={{ color: COLORS.primary }}
                    />

                    <Typography
                      fontWeight={800}
                      fontSize={17}
                      color={COLORS.title}
                    >
                      {claim.item?.name || 'Unknown Item'}
                    </Typography>
                  </Box>

                  <Chip
                    label="PENDING"
                    size="small"
                    sx={{
                      bgcolor: '#FFF1E2',
                      color: '#B76A16',
                      fontWeight: 700,
                    }}
                  />
                </Box>

                {/* CLAIM DETAILS */}

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 2.5,
                    mb: 3,
                  }}
                >
                  <Box>
                    <Typography sx={detailLabel}>
                      Category
                    </Typography>

                    <Typography sx={detailValue}>
                      {claim.item?.category || 'N/A'}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography sx={detailLabel}>
                      Location
                    </Typography>

                    <Typography sx={detailValue}>
                      {claim.item?.location || 'N/A'}
                    </Typography>
                  </Box>

                  <Box sx={{ gridColumn: '1 / -1' }}>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      mb={0.5}
                    >
                      <PersonOutlineRounded
                        sx={{
                          color: COLORS.primary,
                          fontSize: 18,
                        }}
                      />

                      <Typography sx={detailLabel}>
                        Claimant
                      </Typography>
                    </Box>

                    <Typography sx={detailValue}>
                      {claim.claimant?.fullName || 'Unknown'}
                    </Typography>
                  </Box>

                  <Box sx={{ gridColumn: '1 / -1' }}>
                    <Typography sx={detailLabel}>
                      Explanation
                    </Typography>

                    <Typography sx={detailValue}>
                      {claim.explanation || 'Not provided'}
                    </Typography>
                  </Box>

                  <Box sx={{ gridColumn: '1 / -1' }}>
                    <Typography sx={detailLabel}>
                      Identifying Details
                    </Typography>

                    <Typography sx={detailValue}>
                      {claim.identifyingDetails || 'Not provided'}
                    </Typography>
                  </Box>
                </Box>

                {/* ACTION BUTTONS */}

                <Box display="flex" gap={1.5}>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    disabled={
                      claim.claimId == null || submitting
                    }
                    onClick={() =>
                      setAction({
                        claimId: claim.claimId,
                        type: 'approve',
                      })
                    }
                    sx={{ borderRadius: '9px', px: 3 }}
                  >
                    Approve
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    disabled={
                      claim.claimId == null || submitting
                    }
                    onClick={() =>
                      setAction({
                        claimId: claim.claimId,
                        type: 'reject',
                      })
                    }
                    sx={{ borderRadius: '9px', px: 3 }}
                  >
                    Reject
                  </Button>
                </Box>
              </Card>
            ))}
          </Box>
        )}
      </Card>

      {/* CONFIRMATION DIALOG */}

      <Dialog
        open={Boolean(action)}
        onClose={() => {
          if (!submitting) setAction(null);
        }}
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
            fontWeight: 800,
            color: COLORS.title,
          }}
        >
          {action?.type === 'approve'
            ? 'Approve Claim?'
            : 'Reject Claim?'}
        </DialogTitle>

        <DialogContent>
          <Typography
            fontSize={14}
            color={COLORS.muted}
          >
            Are you sure you want to {action?.type} this claim?
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, gap: 1 }}>
          <Button
            onClick={() => setAction(null)}
            disabled={submitting}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            onClick={confirmAction}
            variant="contained"
            color={
              action?.type === 'approve'
                ? 'success'
                : 'error'
            }
            disabled={submitting}
            sx={{ borderRadius: '10px' }}
          >
            {submitting ? 'Processing...' : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminClaims;
