import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { People, Assignment, Search } from '@mui/icons-material';

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" color="error.main" sx={{ fontWeight: 800, mb: 1 }}>
          Admin Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome to the Admin Panel. Manage users, items, and claims here.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {[
          { title: 'Total Users', count: 0, icon: <People sx={{ fontSize: 40, color: 'primary.main' }} />, color: '#E3F2FD' },
          { title: 'Pending Claims', count: 0, icon: <Assignment sx={{ fontSize: 40, color: 'warning.main' }} />, color: '#FFF3E0' },
          { title: 'Total Items', count: 0, icon: <Search sx={{ fontSize: 40, color: 'success.main' }} />, color: '#E8F5E9' },
        ].map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ borderRadius: 3, height: '100%', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' } }}>
              <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: 70, height: 70, bgcolor: card.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {card.icon}
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>{card.count}</Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 600 }}>{card.title}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AdminDashboard;