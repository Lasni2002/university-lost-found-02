import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, Grid, Card, CardContent, CardMedia, 
  Button, Tabs, Tab, Chip, IconButton, Dialog, DialogTitle, 
  DialogContent, DialogContentText, DialogActions, CircularProgress
} from '@mui/material';
import { Delete, Edit, Visibility } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

const MyReports = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0); // 0 = Lost, 1 = Found
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null); // ID of the item to delete
  
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchMyItems();
  }, []);

  const fetchMyItems = async () => {
    setLoading(true);
    try {
      // Fetch all items from the Backend
      const response = await axiosClient.get('/items/all');
      // Filter to get only the current user's items
      const myItems = response.data.filter(item => item.user?.userId === user.userId);
      setItems(myItems);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      // Send Delete Request to the Backend API
      await axiosClient.delete(`/items/${deleteId}`);
      
      alert("Item deleted successfully!");
      
      // Re-fetch the items list to remove the deleted item from the UI
      fetchMyItems(); 
      setDeleteId(null);
      
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item.");
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Filter items based on the selected tab
  const filteredItems = items.filter(item => 
    tabValue === 0 ? item.type === 'LOST' : item.type === 'FOUND'
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1 }}>
          My Reports
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage all the items you have reported.
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} textColor="primary" indicatorColor="primary">
          <Tab label="Lost Items" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }} />
          <Tab label="Found Items" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }} />
        </Tabs>
      </Box>

      {/* Items Grid */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress size={60} />
        </Box>
      ) : filteredItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 3 }}>
          <Typography variant="h6" color="text.secondary">
            You haven't reported any {tabValue === 0 ? 'lost' : 'found'} items yet.
          </Typography>
          <Button 
            variant="contained" 
            onClick={() => navigate(tabValue === 0 ? '/report-lost' : '/report-found')} 
            sx={{ mt: 3 }}
          >
            Report Now
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.itemId}>
              <Card sx={{ 
                height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3,
                transition: 'all 0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 20px rgba(22,59,101,0.1)' }
              }}>
                <CardMedia
                  component="img"
                  height="160"
                  image={item.imageUrl && item.imageUrl.startsWith('http') ? item.imageUrl : 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}
                  alt={item.name}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Chip 
                      label={item.status || 'ACTIVE'} 
                      color={item.status === 'RETURNED' ? 'success' : 'warning'} 
                      size="small" 
                      sx={{ fontWeight: 'bold' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {item.itemDate}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }} noWrap>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {item.category} • {item.location}
                  </Typography>
                </CardContent>
                
                {/* Action Buttons */}
                <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                  <Button 
                    size="small" 
                    variant="outlined" 
                    startIcon={<Visibility />}
                    onClick={() => navigate(`/item/${item.itemId}`)}
                    sx={{ flex: 1 }}
                  >
                    View
                  </Button>
                  <IconButton size="small" color="primary" sx={{ border: '1px solid #E5EAF2' }}>
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    color="error" 
                    sx={{ border: '1px solid #E5EAF2' }}
                    onClick={() => setDeleteId(item.itemId)}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <DialogTitle>Delete Item?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this item? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)} color="inherit">Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">Delete</Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default MyReports;