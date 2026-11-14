import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Button, 
  TextField, 
  MenuItem,
  Chip,
  CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const BrowseItems = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // ඩේටාබේස් එකෙන් අයිටම්ස් ගන්නවා
  useEffect(() => {
    fetchItems();
  }, [filterType, filterCategory]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      let url = '/items/all';
      const params = [];
      if (filterType) params.push(`type=${filterType}`);
      if (filterCategory) params.push(`category=${filterCategory}`);
      if (params.length > 0) url += `?${params.join('&')}`;

      const response = await axiosClient.get(url);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F4F7FB', py: 6 }}>
      <Container maxWidth="lg">
        
        {/* Header & Filters */}
        <Box sx={{ mb: 6, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 3 }}>
          <Box>
            <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1 }}>
              Browse Items
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Search through all reported lost and found items.
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 2, width: { xs: '100%', md: 'auto' } }}>
            <TextField 
              select 
              label="Type" 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)} 
              sx={{ minWidth: 120, bgcolor: 'white' }}
            >
              <MenuItem value="">All Types</MenuItem>
              <MenuItem value="LOST">Lost</MenuItem>
              <MenuItem value="FOUND">Found</MenuItem>
            </TextField>
            <TextField 
              select 
              label="Category" 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)} 
              sx={{ minWidth: 150, bgcolor: 'white' }}
            >
              <MenuItem value="">All Categories</MenuItem>
              <MenuItem value="Bag">Bag</MenuItem>
              <MenuItem value="Phone">Phone</MenuItem>
              <MenuItem value="Keys">Keys</MenuItem>
              <MenuItem value="Wallet">Wallet</MenuItem>
              <MenuItem value="Books">Books</MenuItem>
              <MenuItem value="ID Card">ID Card</MenuItem>
            </TextField>
          </Box>
        </Box>

        {/* Items Grid */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress size={60} />
          </Box>
        ) : items.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h5" color="text.secondary">
              No items found matching your filters.
            </Typography>
            <Button variant="outlined" onClick={() => { setFilterType(''); setFilterCategory(''); }} sx={{ mt: 3 }}>
              Clear Filters
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {items.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.itemId}>
                <Card sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 15px 30px rgba(22,59,101,0.15)' }
                }}>
                  {/* ෆොටෝ එකක් නැත්නම් ලස්සන Default Image එකක් පෙන්නනවා */}
                  <CardMedia
                    component="img"
                    height="220"
                    image={item.imageUrl && item.imageUrl.startsWith('http') ? item.imageUrl : 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'} 
                    alt={item.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Chip 
                        label={item.type} 
                        color={item.type === 'LOST' ? 'error' : 'success'}
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {item.itemDate}
                      </Typography>
                    </Box>
                    
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }} noWrap>
                      {item.name}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.description || 'No description provided.'}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
                      <Typography variant="body2"><strong>Location:</strong> {item.location}</Typography>
                    </Box>
                  </CardContent>
                  
                  <Box sx={{ p: 3, pt: 0 }}>
                    <Button 
                      fullWidth 
                      variant="contained" 
                      color="primary"
                      onClick={() => navigate(`/item/${item.itemId}`)} 
                    >
                      View Details
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

      </Container>
    </Box>
  );
};

export default BrowseItems;