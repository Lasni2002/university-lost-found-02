import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Container, CircularProgress } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { Security, AssignmentTurnedIn } from '@mui/icons-material';
import axiosClient from '../api/axiosClient';

const ClaimItem = () => {
  const { itemId } = useParams(); // URL එකෙන් Item ID එක ගන්නවා
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    explanation: '',
    identifyingDetails: ''
  });
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState(null);

  const user = JSON.parse(localStorage.getItem('user'));

  // පිටුව load වෙද්දී අයිටම් එකේ විස්තර ටික ගන්නවා (උඩ පෙන්නන්න)
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await axiosClient.get(`/items/${itemId}`);
        setItem(response.data);
      } catch (err) {
        console.error("Error fetching item:", err);
      }
    };
    fetchItem();
  }, [itemId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
      // Claim එක Backend එකට යවනවා
      const claimData = {
        itemId: parseInt(itemId),
        claimantId: user.userId,
        explanation: formData.explanation,
        identifyingDetails: formData.identifyingDetails
      };

      const response = await axiosClient.post('/claims/submit', claimData);
      console.log("Claim Submitted:", response.data);
      alert("Your claim has been submitted successfully! Admin will review it soon.");
      navigate('/browse');
    } catch (error) {
      console.error("Error submitting claim:", error);
      alert(error.response?.data || "Failed to submit claim. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = {
    '& .MuiOutlinedInput-root': { 
      backgroundColor: 'white',
      borderRadius: '12px', 
      fontSize: '1.1rem'
    },
    '& .MuiInputLabel-root': {
      fontSize: '1.1rem'
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F4F7FB', py: 6 }}>
      <Container maxWidth="md">
        <Card sx={{ borderRadius: 4, boxShadow: '0 10px 30px rgba(22,59,101,0.1)' }}>
          <CardContent sx={{ p: { xs: 3, sm: 6 } }}>
            
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{ 
                width: 80, height: 80, 
                bgcolor: 'primary.main', 
                borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                mx: 'auto', mb: 2 
              }}>
                <Security sx={{ fontSize: 40, color: 'white' }} />
              </Box>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 800, mb: 1 }}>
                Claim This Item
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please provide proof that this item belongs to you.
              </Typography>
            </Box>

            {/* අයිටම් එකේ නම පෙන්නනවා (මතක් වෙන්න) */}
            {item && (
              <Box sx={{ bgcolor: '#F4F7FB', p: 2, borderRadius: 2, mb: 4, textAlign: 'center' }}>
                <Typography variant="subtitle1" color="text.secondary">
                  You are claiming: <strong>{item.name}</strong> ({item.category})
                </Typography>
              </Box>
            )}

            <form onSubmit={handleSubmit}>
              
              <Box sx={{ mb: 3 }}>
                <TextField 
                  fullWidth 
                  multiline 
                  rows={4} 
                  label="Why does this item belong to you?" 
                  name="explanation" 
                  value={formData.explanation} 
                  onChange={handleChange} 
                  required 
                  sx={inputStyles} 
                  placeholder="Explain how you lost it, when, etc."
                />
              </Box>

              <Box sx={{ mb: 4 }}>
                <TextField 
                  fullWidth 
                  multiline 
                  rows={3} 
                  label="Identifying Details (Hidden features, marks, etc.)" 
                  name="identifyingDetails" 
                  value={formData.identifyingDetails} 
                  onChange={handleChange} 
                  required 
                  sx={inputStyles} 
                  placeholder="e.g., There is a blue sticker inside the front pocket."
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 3 }}>
                <Button 
                  type="button" 
                  variant="outlined" 
                  color="inherit" 
                  onClick={() => navigate(-1)} // ආපහු යන්න
                  sx={{ flex: 1, py: 1.8, fontSize: '1.1rem', borderRadius: 2 }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary" 
                  disabled={loading} 
                  startIcon={<AssignmentTurnedIn />}
                  sx={{ flex: 2, py: 1.8, fontSize: '1.1rem', fontWeight: 'bold', borderRadius: 2, boxShadow: '0 8px 20px rgba(22,59,101,0.2)' }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Claim'}
                </Button>
              </Box>
            </form>

            <Box sx={{ mt: 4, p: 2, bgcolor: '#FFF3E0', borderRadius: 2, borderLeft: '4px solid #ED6C02' }}>
              <Typography variant="body2" color="text.secondary">
                <strong>Note:</strong> Submitting a false claim is a violation of University rules. Your claim will be reviewed by an Admin before the item is handed over.
              </Typography>
            </Box>

          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default ClaimItem;