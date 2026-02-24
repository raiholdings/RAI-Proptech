import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Role-based Dashboards */}
        <Route path="/dashboard/buyer" element={<Dashboard role="BUYER" />} />
        <Route path="/dashboard/sale" element={<Dashboard role="SALE" />} />
        <Route path="/dashboard/agency" element={<Dashboard role="AGENCY" />} />
        <Route path="/dashboard/developer" element={<Dashboard role="DEVELOPER" />} />
        <Route path="/dashboard/finance" element={<Dashboard role="FINANCE" />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
