import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme';


import DashboardLayout from './pages/DashboardLayout';
import AdminLayout from './pages/AdminLayout';


import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportLost from './pages/ReportLost';
import ReportFound from './pages/ReportFound';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';
import ClaimItem from './pages/ClaimItem';
import MyReports from './pages/MyReports';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminClaims from './pages/AdminClaims';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

         
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/report-lost" element={<ReportLost />} />
            <Route path="/report-found" element={<ReportFound />} />
            <Route path="/browse" element={<BrowseItems />} />
            <Route path="/item/:id" element={<ItemDetails />} />
            <Route path="/claim/:itemId" element={<ClaimItem />} />
            <Route path="/my-reports" element={<MyReports />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

           <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            {/* පස්සේ අපි මේවා හදමු */}
            <Route path="/admin/claims" element={<AdminClaims />} /> 
            {/* <Route path="/admin/items" element={<AdminItems />} /> */}
            {/* <Route path="/admin/users" element={<AdminUsers />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;