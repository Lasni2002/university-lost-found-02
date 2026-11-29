
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import {
  ThemeProvider,
  CssBaseline,
  Box,
  Typography,
  Button,
  Container,
} from '@mui/material';

import { theme } from './theme';

// Layouts
import DashboardLayout from './pages/DashboardLayout';
import AdminLayout from './pages/AdminLayout';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// User Pages
import Dashboard from './pages/Dashboard';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';
import ClaimItem from './pages/ClaimItem';
import MyReports from './pages/MyReports';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminClaims from './pages/AdminClaims';
import AdminItems from './pages/AdminItems';

// 404 Not Found Page
function NotFound() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, #F8F7FF 0%, #EEE9FF 50%, #FDFBFF 100%)',
        px: 4,
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 5,
            padding: 6,
            boxShadow: '0 20px 60px rgba(91, 71, 160, 0.10)',
            border: '1px solid #EEE9FF',
          }}
        >
          <Typography
            sx={{
              fontSize: '7rem',
              fontWeight: 900,
              lineHeight: 1,
              color: '#7155D9',
              mb: 2,
            }}
          >
            404
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: '#24213A',
              mb: 2,
            }}
          >
            Page Not Found
          </Typography>

          <Typography
            sx={{
              color: '#77738A',
              fontSize: '1rem',
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            Oops! The page you're looking for doesn't exist
            or may have been moved.
          </Typography>

          <Button
            component={Link}
            to="/"
            variant="contained"
            size="large"
            sx={{
              backgroundColor: '#7155D9',
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 700,
              px: 4,
              py: 1.5,
              boxShadow: '0 8px 20px rgba(113, 85, 217, 0.20)',

              '&:hover': {
                backgroundColor: '#5D43C5',
              },
            }}
          >
            Back to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Routes>
          {/* ========== PUBLIC ROUTES ========== */}

          <Route path="/" element={<Landing />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          {/* ========== USER ROUTES ========== */}

          <Route element={<DashboardLayout />}>
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/report-lost"
              element={<ReportLost />}
            />

            <Route
              path="/report-found"
              element={<ReportFound />}
            />

            <Route
              path="/browse"
              element={<BrowseItems />}
            />

            <Route
              path="/item/:id"
              element={<ItemDetails />}
            />

            <Route
              path="/claim/:itemId"
              element={<ClaimItem />}
            />

            <Route
              path="/my-reports"
              element={<MyReports />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />
          </Route>

          {/* ========== ADMIN ROUTES ========== */}

          <Route element={<AdminLayout />}>
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/claims"
              element={<AdminClaims />}
            />

            <Route
              path="/admin/items"
              element={<AdminItems />}
            />
          </Route>

          {/* ========== 404 PAGE ========== */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
