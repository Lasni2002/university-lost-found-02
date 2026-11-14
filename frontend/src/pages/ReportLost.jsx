import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Container, CircularProgress, Grid } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

// Date Picker සඳහා අවශ්‍ය Imports
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

const ReportLost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: 'LOST',
    name: '',
    category: '',
    description: '',
    brand: '',
    color: '',
    itemDate: '',
    location: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null); // අලුත් Date State එක

  const user = JSON.parse(localStorage.getItem('user'));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calendar එකෙන් දිනයක් තෝරාගත්තම වෙන දේ
  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
    if (newDate) {
      // දිනය YYYY-MM-DD විදියට format කරලා දත්ත එකට එකතු කරනවා
      setFormData({ ...formData, itemDate: newDate.format('YYYY-MM-DD') });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setFormData({ ...formData, imageUrl: file.name }); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first!");
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosClient.post(`/items/add?userId=${user.userId}`, formData);
      console.log("Item Added:", response.data);
      alert("Lost Item Reported Successfully!");
      navigate('/dashboard');
    } catch (error) {
      console.error("Error:", error);
      alert(error.response?.data || "Failed to report item. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': { 
      backgroundColor: 'white',
      borderRadius: '12px', 
      height: '60px', 
      fontSize: '1.1rem'
    },
    '& .MuiInputLabel-root': {
      fontSize: '1.1rem'
    }
  };

  return (
    // Date Picker එක වැඩ කරන්න මේ LocalizationProvider එකෙන් මුළු ඇප් එකම Wrap කරලා තියෙන්න ඕනේ
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ minHeight: '100vh', bgcolor: '#F4F7FB', py: 6 }}>
        <Container maxWidth="md">
          <Card sx={{ borderRadius: 4, boxShadow: '0 10px 30px rgba(22,59,101,0.1)' }}>
            <CardContent sx={{ p: { xs: 3, sm: 6 } }}>
              <Typography variant="h4" align="center" color="error.main" sx={{ fontWeight: 800, mb: 1 }}>
                Report Lost Item
              </Typography>
              <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 5 }}>
                Please provide as much detail as possible to help us find your item.
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={7}>
                    <TextField 
                      fullWidth label="Item Name" name="name" value={formData.name} onChange={handleChange} required sx={inputStyles} placeholder="e.g., iPhone 13, Black Wallet"
                    />
                  </Grid>
                  <Grid item xs={12} sm={5}>
                    <TextField 
                      fullWidth label="Category" name="category" value={formData.category} onChange={handleChange} required sx={inputStyles} placeholder="e.g., Bag, Phone"
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Brand (Optional)" name="brand" value={formData.brand} onChange={handleChange} sx={inputStyles} placeholder="e.g., Nike, Apple"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Color" name="color" value={formData.color} onChange={handleChange} required sx={inputStyles} placeholder="e.g., Black, Blue"
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6}>
                    {/* අලුත් Date Picker එක */}
                    <DatePicker
                      label="Date Lost"
                      value={selectedDate}
                      onChange={handleDateChange}
                      maxDate={dayjs()} // අනාගත දින තෝරන්න බැරි වෙන්න
                      slotProps={{ 
                        textField: { 
                          fullWidth: true, 
                          required: true,
                          sx: inputStyles 
                        } 
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Location Lost" name="location" value={formData.location} onChange={handleChange} required sx={inputStyles} placeholder="e.g., Main Library"
                    />
                  </Grid>
                </Grid>

                <Box sx={{ mb: 4 }}>
                  <TextField 
                    fullWidth multiline rows={4} label="Additional Details (Optional)" name="description" value={formData.description} onChange={handleChange} 
                    sx={{ '& .MuiOutlinedInput-root': { backgroundColor: 'white', borderRadius: '12px', fontSize: '1.1rem' } }} 
                    placeholder="Tell us more about the item..."
                  />
                </Box>

                <Box sx={{ mb: 5 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.primary' }}>
                    Upload Item Photo (Optional)
                  </Typography>
                  <Box
                    component="label"
                    sx={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      border: '2px dashed #B0BEC5', borderRadius: '12px', p: 4, cursor: 'pointer', bgcolor: '#FAFBFC',
                      transition: 'all 0.3s', '&:hover': { bgcolor: '#F4F7FB', borderColor: 'primary.main' }
                    }}
                  >
                    <CloudUpload sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {imagePreview ? 'Image Selected!' : 'Click to browse or drag and drop'}
                    </Typography>
                    <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                  </Box>
                  {imagePreview && (
                    <Box sx={{ mt: 2, textAlign: 'center' }}>
                      <img src={imagePreview} alt="Preview" style={{ maxHeight: '150px', borderRadius: '10px' }} />
                    </Box>
                  )}
                </Box>

                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Button 
                    type="button" variant="outlined" color="inherit" onClick={() => navigate('/dashboard')} sx={{ flex: 1, py: 1.8, fontSize: '1.1rem', borderRadius: 2 }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" variant="contained" color="error" disabled={loading} 
                    sx={{ flex: 2, py: 1.8, fontSize: '1.1rem', fontWeight: 'bold', borderRadius: 2, boxShadow: '0 8px 20px rgba(211,47,47,0.2)' }}
                  >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Report'}
                  </Button>
                </Box>
              </form>

            </CardContent>
          </Card>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default ReportLost;