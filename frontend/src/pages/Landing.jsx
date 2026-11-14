import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Stack, 
  AppBar, 
  Toolbar, 
  Grid, 
  Card
} from '@mui/material';
import { 
  ReportProblem,
  Handshake,
  CheckCircle
} from '@mui/icons-material';

const Landing = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F4F7FB', overflowX: 'hidden' }}>
      
      {/* Navigation Bar */}
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ bgcolor: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(229, 234, 242, 0.8)', zIndex: 1100 }}>
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 5 } }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box sx={{ width: 32, height: 32, bgcolor: 'primary.main', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>LF</Typography>
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: '-0.5px' }}>
              Lost & Found <span style={{ color: '#2878C8' }}>Portal</span>
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <Button color="inherit" href="/login" sx={{ color: 'text.primary', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>Login</Button>
            <Button variant="contained" color="primary" href="/register" sx={{ borderRadius: '20px', px: 3, boxShadow: '0 4px 10px rgba(22,59,101,0.2)' }}>Get Started</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ 
        position: 'relative',
        background: 'linear-gradient(135deg, #163B65 0%, #2878C8 100%)',
        color: 'white',
        pt: 12, pb: 20, 
        borderBottomLeftRadius: '60px',
        borderBottomRightRadius: '60px',
        boxShadow: '0 20px 40px rgba(22,59,101,0.2)',
        overflow: 'hidden'
      }}>
        <Box sx={{ position: 'absolute', top: -50, right: -50, width: 300, height: 300, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        <Box sx={{ position: 'absolute', bottom: -50, left: -50, width: 200, height: 200, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <Typography variant="h1" sx={{ fontWeight: 800, mb: 4, lineHeight: 1.2, letterSpacing: '-1.5px', fontSize: { xs: '2.5rem', md: '4rem' } }}>
            Lost Something? <br /> Let's Help You Find It.
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.9, maxWidth: 650, mx: 'auto', lineHeight: 1.6 }}>
            The official platform for University students to report and recover lost items quickly, securely, and effortlessly.
          </Typography>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Container maxWidth="lg" sx={{ py: 12, position: 'relative', mt: -8 }}>
        <Typography variant="h3" align="center" color="primary" sx={{ fontWeight: 800, mb: 2 }}>
          How It Works
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 8, fontWeight: 400 }}>
          Recovering your lost items is just 3 simple steps away.
        </Typography>
        
        <Grid container spacing={4} justifyContent="center" alignItems="stretch">
          {[1, 2, 3].map((step) => (
            <Grid item xs={12} sm={6} md={4} key={step} sx={{ display: 'flex' }}>
              <Card sx={{ 
                textAlign: 'center', 
                p: 4, 
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'all 0.4s ease', 
                '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 20px 40px rgba(22,59,101,0.15)' } 
              }}>
                <Box sx={{ 
                  width: 70, height: 70, 
                  bgcolor: step === 1 ? '#FFEBEE' : step === 2 ? '#E3F2FD' : '#E8F5E9', 
                  borderRadius: '20px', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  mb: 3
                }}>
                  {step === 1 ? <ReportProblem sx={{ fontSize: 35, color: 'error.main' }} /> : 
                   step === 2 ? <Handshake sx={{ fontSize: 35, color: 'secondary.main' }} /> : 
                   <CheckCircle sx={{ fontSize: 35, color: 'success.main' }} />}
                </Box>
                
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: 'primary.main' }}>
                  {step === 1 ? '1. Report Item' : step === 2 ? '2. Get Matched' : '3. Claim & Recover'}
                </Typography>
                
                <Typography color="text.secondary" sx={{ lineHeight: 1.6, flexGrow: 1 }}>
                  {step === 1 ? 'Post details about what you lost or found quickly and easily.' : 
                   step === 2 ? 'Our smart system automatically matches lost and found items.' : 
                   'Verify ownership and get your item back safely.'}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: 'white', py: 6, borderTop: '1px solid #E5EAF2', mt: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="space-between" alignItems="center">
            
            {/* Left Side: Brand Name & Description */}
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              <Stack 
                direction="row" 
                alignItems="center" 
                spacing={1} 
                justifyContent={{ xs: 'center', md: 'flex-start' }} 
                sx={{ mb: 1 }}
              >
                <Box sx={{ width: 28, height: 28, bgcolor: 'primary.main', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 'bold' }}>LF</Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', textAlign: { xs: 'center', md: 'left' } }}>
                  Lost & Found <span style={{ color: '#2878C8' }}>Portal</span>
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                The official item recovery system for University students.
              </Typography>
            </Grid>
            
            {/* Right Side: Links */}
            <Grid item xs={12} md={6}>
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={{ xs: 1.5, sm: 4 }} 
                justifyContent={{ xs: 'center', md: 'flex-end' }} 
                alignItems="center"
              >
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>
                  Privacy Policy
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>
                  Terms of Service
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>
                  Contact Us
                </Typography>
              </Stack>
            </Grid>

          </Grid>

          {/* Bottom Copyright */}
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 5, pt: 3, borderTop: '1px solid #E5EAF2' }}>
            © {new Date().getFullYear()} University Lost & Found Portal. All rights reserved.
          </Typography>
        </Container>
      </Box>

    </Box>
  );
};

export default Landing;