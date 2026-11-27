
import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, TextField,
  Button, Alert, CircularProgress
} from '@mui/material';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const ClaimItem = () => {
  const { itemId } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [identifyingDetails, setIdentifyingDetails] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    axiosClient.get(`/items/${encodeURIComponent(itemId)}`, {
      signal: controller.signal
    })
      .then(res => {
        if (!controller.signal.aborted) setItem(res.data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('Unable to load item.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [itemId]);

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!explanation.trim() || !identifyingDetails.trim()) {
      setError('Please complete both fields.');
      return;
    }

    let user = null;
    try {
      user = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      user = null;
    }

    if (user?.userId == null) {
      navigate('/login');
      return;
    }

    const numericId = Number(itemId);
    if (!Number.isSafeInteger(numericId) || numericId <= 0) {
      setError('Invalid item ID.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await axiosClient.post('/claims/submit', {
        itemId: numericId,
        claimantId: user.userId,
        explanation: explanation.trim(),
        identifyingDetails: identifyingDetails.trim()
      });
      navigate('/browse', { replace: true });
    } catch (err) {
      const data = err.response?.data;
      setError(
        typeof data === 'string'
          ? data
          : data?.message || 'Unable to submit claim.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Box py={7} textAlign="center"><CircularProgress /></Box>;
  }

  const canClaim =
    String(item?.type).toUpperCase() === 'FOUND' &&
    String(item?.status).toUpperCase() === 'ACTIVE';

  return (
    <Box sx={{ maxWidth: 740, mx: 'auto' }}>
      <Button component={Link} to="/browse" sx={{ mb: 2 }}>
        Back to Browse
      </Button>

      <Typography variant="h5" fontWeight={800} mb={1}>
        Claim an Item
      </Typography>
      <Typography color="#786C8B" mb={3}>
        {item?.name || 'Item'}
      </Typography>

      <Card
        sx={{
          p: 4, bgcolor: '#FCFAFF',
          borderRadius: '16px',
          border: '1px solid #E3DCF0',
          boxShadow: 'none'
        }}
      >
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {!canClaim ? (
          <Typography color="#786C8B">
            This item is not available for claiming.
          </Typography>
        ) : (
          <Box component="form" onSubmit={submit}>
            <TextField
              fullWidth
              required
              multiline
              rows={3}
              label="Why is this item yours?"
              value={explanation}
              onChange={e => setExplanation(e.target.value)}
              disabled={submitting}
              sx={{ mb: 3 }}
            />
            <TextField
              fullWidth
              required
              multiline
              rows={3}
              label="Identifying Details"
              value={identifyingDetails}
              onChange={e => setIdentifyingDetails(e.target.value)}
              disabled={submitting}
              sx={{ mb: 3 }}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{ bgcolor: '#7155D9', borderRadius: '10px' }}
            >
              {submitting ? 'Submitting...' : 'Submit Claim'}
            </Button>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default ClaimItem;
