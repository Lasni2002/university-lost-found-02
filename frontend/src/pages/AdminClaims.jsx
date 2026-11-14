import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, Card, CardContent, Grid, 
  Button, Chip, CircularProgress, Divider 
} from '@mui/material';
import { CheckCircle, Cancel, Person, LocationOn } from '@mui/icons-material';
import axiosClient from '../api/axiosClient';

const AdminClaims = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    setLoading(true);
    try {
      
      const response = await axiosClient.get('/claims/pending');
      setClaims(response.data);
    } catch (error) {
      console.error("Error fetching claims:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (claimId) => {
    const admin = JSON.parse(localStorage.getItem('user'));
    try {
      
      await axiosClient.put(`/claims/${claimId}/approve?adminId=${admin.userId}`);
      
      alert("Claim Approved Successfully!");
     
      fetchClaims(); 
    } catch (error) {
      console.error("Error approving claim:", error);
      alert("Failed to approve claim.");
    }
  };

  const handleReject = (claimId) => {
    alert("Reject feature coming soon!");
  };

  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" color="error.main" sx={{ fontWeight: 800, mb: 1 }}>
          Manage Claims
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review pending claims and verify ownership.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress size={60} color="error" />
        </Box>
      ) : claims.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10, bgcolor: 'white', borderRadius: 3 }}>
          <Typography variant="h6" color="text.secondary">
            No pending claims to review right now.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {claims.map((claim) => (
            <Grid item xs={12} key={claim.claimId}>
              <Card sx={{ borderRadius: 3, boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={3}>
                    
                    {/* Left Side - Item Info */}
                    <Grid item xs={12} md={5}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main', mb: 1 }}>
                        Claim for: {claim.item?.name}
                      </Typography>
                      <Chip label={claim.item?.category} size="small" sx={{ mb: 2 }} />
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.secondary' }}>
                        <LocationOn fontSize="small" />
                        <Typography variant="body2">{claim.item?.location}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                        <Person fontSize="small" />
                        <Typography variant="body2">Reported by: {claim.item?.user?.fullName}</Typography>
                      </Box>
                    </Grid>

                    <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

                    {/* Right Side - Claim Info */}
                    <Grid item xs={12} md={6}>
                      <Box sx={{ bgcolor: '#F4F7FB', p: 2, borderRadius: 2, mb: 2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                          Why it belongs to {claim.claimant?.fullName}:
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          "{claim.explanation}"
                        </Typography>
                        
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                          Identifying Details:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          "{claim.identifyingDetails}"
                        </Typography>
                      </Box>

                      {/* Action Buttons */}
                      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                        <Button 
                          variant="outlined" 
                          color="error" 
                          startIcon={<Cancel />}
                          onClick={() => handleReject(claim.claimId)}
                        >
                          Reject
                        </Button>
                        <Button 
                          variant="contained" 
                          color="success" 
                          startIcon={<CheckCircle />}
                          onClick={() => handleApprove(claim.claimId)}
                        >
                          Approve Claim
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default AdminClaims;