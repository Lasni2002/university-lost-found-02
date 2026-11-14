import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, Typography, Button, Chip, Card, CardMedia, CircularProgress, Divider, Paper } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { LocationOn, CalendarMonth, Person, ArrowBack, CheckCircle } from '@mui/icons-material';
import axiosClient from '../api/axiosClient';

const ItemDetails = () => {
  const { id } = useParams(); // URL එකෙන් Item ID එක ගන්නවා
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        // මෙතන අපි අපේ Backend එකෙන් අදාළ Item එක ගන්නවා (මේ Endpoint එක අපි හදන්න ඕනේ)
        const response = await axiosClient.get(`/items/${id}`);
        setItem(response.data);
      } catch (err) {
        console.error("Error fetching item:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: '#F4F7FB' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error || !item) {
    return (
      <Box sx={{ textAlign: 'center', py: 10, bgcolor: '#F4F7FB', minHeight: '100vh' }}>
        <Typography variant="h4" color="error">Item not found!</Typography>
        <Button variant="contained" onClick={() => navigate('/browse')} sx={{ mt: 3 }}>Back to Browse</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F4F7FB', py: 6 }}>
      <Container maxWidth="lg">
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/browse')} 
          sx={{ mb: 4, color: 'text.secondary', fontWeight: 600 }}
        >
          Back to Browse
        </Button>

        <Paper sx={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 10px 30px rgba(22,59,101,0.1)' }}>
          <Grid container>
            
            {/* පින්තූරය පෙන්නන කොටස */}
            <Grid item xs={12} md={6}>
              <Box sx={{ height: '100%', minHeight: { xs: 300, md: 500 }, bgcolor: '#E5EAF2' }}>
                <CardMedia
                  component="img"
                  image={item.imageUrl && item.imageUrl.startsWith('http') ? item.imageUrl : 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                  alt={item.name}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </Grid>

            {/* විස්තර පෙන්නන කොටස */}
            <Grid item xs={12} md={6}>
              <Box sx={{ p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
                
                <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                  <Chip 
                    label={item.type} 
                    color={item.type === 'LOST' ? 'error' : 'success'} 
                    sx={{ fontWeight: 'bold' }}
                  />
                  <Chip 
                    label={item.category} 
                    variant="outlined" 
                    color="primary"
                  />
                </Box>

                <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main', mb: 2 }}>
                  {item.name}
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                  {item.description || 'No detailed description provided for this item.'}
                </Typography>

                <Divider sx={{ mb: 4 }} />

                <Grid container spacing={3} sx={{ mb: 5 }}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary' }}>
                      <LocationOn color="primary" />
                      <Box>
                        <Typography variant="caption" display="block">Location</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>{item.location}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary' }}>
                      <CalendarMonth color="primary" />
                      <Box>
                        <Typography variant="caption" display="block">Date Reported</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>{item.itemDate}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary' }}>
                      <Person color="primary" />
                      <Box>
                        <Typography variant="caption" display="block">Reported By</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>{item.user?.fullName || 'Unknown'}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                {/* Claim Button එක (FOUND එකක් නම් විතරයි) */}
                {item.type === 'FOUND' && item.status === 'ACTIVE' && (
                  <Button 
                    variant="contained" 
                    color="primary" 
                    size="large" 
                    fullWidth
                    startIcon={<CheckCircle />}
                    onClick={() => navigate(`/claim/${item.itemId}`)}
                    sx={{ mt: 'auto', py: 2, fontSize: '1.1rem', fontWeight: 'bold', borderRadius: 2 }}
                  >
                    Claim This Item
                  </Button>
                )}

                {item.status === 'RETURNED' && (
                  <Box sx={{ mt: 'auto', p: 2, bgcolor: '#E8F5E9', borderRadius: 2, textAlign: 'center' }}>
                    <Typography variant="h6" color="success.main" sx={{ fontWeight: 'bold' }}>
                      ✅ This item has been returned to its owner.
                    </Typography>
                  </Box>
                )}

              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default ItemDetails;