import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';
import LoginPage from './pages/auth/LoginPage';
import DashboardPlaceholder from './pages/DashboardPlaceholder';

function AppRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to={`/${user?.role.toLowerCase().replace('_', '-')}`} />
            : <LoginPage />
        }
      />

      <Route
        path="/citizen"
        element={
          isAuthenticated && user?.role === 'CITIZEN'
            ? <DashboardPlaceholder />
            : <Navigate to="/login" />
        }
      />

      <Route
        path="/officer"
        element={
          isAuthenticated && user?.role === 'COMPLAINT_OFFICER'
            ? <DashboardPlaceholder />
            : <Navigate to="/login" />
        }
      />

      <Route
        path="/staff"
        element={
          isAuthenticated && user?.role === 'DEPARTMENT_STAFF'
            ? <DashboardPlaceholder />
            : <Navigate to="/login" />
        }
      />

      <Route
        path="/admin"
        element={
          isAuthenticated && user?.role === 'ADMIN'
            ? <DashboardPlaceholder />
            : <Navigate to="/login" />
        }
      />

      <Route
        path="/"
        element={
          isAuthenticated
            ? <Navigate to={
                user?.role === 'CITIZEN' ? '/citizen' :
                user?.role === 'COMPLAINT_OFFICER' ? '/officer' :
                user?.role === 'DEPARTMENT_STAFF' ? '/staff' :
                '/admin'
              } />
            : <Navigate to="/login" />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;