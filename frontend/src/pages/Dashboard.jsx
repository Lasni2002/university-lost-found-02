import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  return (
    // මේ Box එකෙන් තමයි පිටුව පුරාම විහිදෙන්නේ
    <Box sx={{ width: '100%' }}>
      
      {/* Welcome Banner */}
      <Card sx={{ 
        mb: 4, 
        background: 'linear-gradient(135deg, #163B65 0%, #2878C8 100%)', 
        color: 'white', 
        borderRadius: 3,
        boxShadow: '0 10px 30px rgba(22,59,101,0.2)'
      }}>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}> {/* ඇතුලේ ඉඩ වැඩි කළා */}
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            Welcome back, {user?.fullName?.split(' ')[0] || 'Student'}! 👋
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, fontWeight: 400 }}>
            What would you like to do today? Lost an item or found something?
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: '#F4F7FB' }, mr: 2, fontWeight: 'bold', px: 4, py: 1.5 }}
            onClick={() => navigate('/report-lost')}
          >
            Report Lost Item
          </Button>
          <Button 
            variant="outlined" 
            size="large"
            sx={{ color: 'white', borderColor: 'white', '&:hover': { borderColor: '#F4F7FB', bgcolor: 'rgba(255,255,255,0.1)' }, px: 4, py: 1.5 }}
            onClick={() => navigate('/report-found')}
          >
            Report Found Item
          </Button>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <Grid container spacing={3}>
        {[
          { title: 'My Lost Items', count: 0, color: '#FFEBEE', textColor: 'error.main' },
          { title: 'My Found Items', count: 0, color: '#E3F2FD', textColor: 'secondary.main' },
          { title: 'Active Claims', count: 0, color: '#FFF3E0', textColor: 'warning.main' },
          { title: 'Recovered Items', count: 0, color: '#E8F5E9', textColor: 'success.main' },
        ].map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ 
              borderRadius: 3, 
              height: '100%',
              transition: 'all 0.3s', 
              '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 15px 30px rgba(22,59,101,0.1)' } 
            }}>
              <CardContent sx={{ p: 4 }}> {/* කාඩ් එකේ ඉඩ වැඩි කළා */}
                <Box sx={{ 
                  width: 60, height: 60, 
                  bgcolor: card.color, 
                  borderRadius: '50%', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  mb: 3 
                }}>
                  <Typography variant="h4" sx={{ color: card.textColor, fontWeight: 'bold' }}>
                    {card.count}
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;