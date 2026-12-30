import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import { useAuth } from './context/AuthContext';

import LoginPage from './pages/auth/LoginPage';
import DashboardPlaceholder from './pages/DashboardPlaceholder';

import ProtectedRoute from './components/common/ProtectedRoute';

import { getDashboardPath } from './utils/roleUtils';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import SubmitComplaintPage from './pages/citizen/SubmitComplaintPage';
import MyComplaintsPage from './pages/citizen/MyComplaintsPage';
import OfficerDashboard from './pages/officer/OfficerDashboard';

function AppRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Routes>

      {/* Login */}
      <Route
        path="/login"
        element={
          isAuthenticated && user
            ? <Navigate to={getDashboardPath(user.role)} replace />
            : <LoginPage />
        }
      />

      {/* Citizen dashboard */}
      <Route
        path="/citizen"
        element={
          <ProtectedRoute allowedRoles={['CITIZEN']}>
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />

  <Route
      path="/citizen/submit-complaint"
      element={
        <ProtectedRoute allowedRoles={['CITIZEN']}>
          <SubmitComplaintPage />
        </ProtectedRoute>
       }
/>
        {/* My complaints */}
        <Route
          path="/citizen/my-complaints"
          element={
            <ProtectedRoute allowedRoles={['CITIZEN']}>
              <MyComplaintsPage />
            </ProtectedRoute>
          }
        />


      {/* Complaint officer dashboard */}
      <Route
        path="/officer"
        element={
          <ProtectedRoute allowedRoles={['COMPLAINT_OFFICER']}>
            <OfficerDashboard/>
          </ProtectedRoute>
        }
      />

      {/* Department staff dashboard */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute allowedRoles={['DEPARTMENT_STAFF']}>
            <DashboardPlaceholder />
          </ProtectedRoute>
        }
      />

      {/* Admin dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <DashboardPlaceholder />
          </ProtectedRoute>
        }
      />

      {/* Home */}
      <Route
        path="/"
        element={
          isAuthenticated && user
            ? <Navigate to={getDashboardPath(user.role)} replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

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