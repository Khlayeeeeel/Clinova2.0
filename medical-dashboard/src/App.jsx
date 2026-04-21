import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import RootLayout from './components/layout/RootLayout';

// Patient pages
import PatientDashboard from './pages/patient/Dashboard';
import PatientHistory from './pages/patient/History';
import PatientMedications from './pages/patient/Medications';
import PatientReports from './pages/patient/Reports';

// Nurse pages
import NurseDashboard from './pages/nurse/Dashboard';
import NurseMyPatients from './pages/nurse/MyPatients';
import NurseAddVitals from './pages/nurse/AddVitals';
import NursePatientNotes from './pages/nurse/PatientNotes';

// Doctor pages
import DoctorDashboard from './pages/doctor/Dashboard';
import DoctorPatients from './pages/doctor/Patients';
import DoctorPatientDetail from './pages/doctor/PatientDetail';
import DoctorNewPrescription from './pages/doctor/NewPrescription';
import DoctorSchedule from './pages/doctor/Schedule';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminPatients from './pages/admin/Patients';
import AdminStatistics from './pages/admin/Statistics';

// Protected Route wrapper
function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

// Redirect to role dashboard
function RoleDashboard() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const dashboardMap = {
    patient: '/patient/dashboard',
    nurse: '/nurse/dashboard',
    doctor: '/doctor/dashboard',
    admin: '/admin/dashboard',
  };

  const target = dashboardMap[user?.role];

  if (!target) {
    console.warn('User has no valid role for dashboard redirection:', user);
    // If no role, stay here or show a generic "Unauthorized" page instead of looping to /login
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 p-6 text-center">
        <div className="max-w-md space-y-4">
          <h1 className="text-2xl font-black text-rose-500 uppercase">Access Error</h1>
          <p className="text-neutral-500 font-medium">Your account is active but has no assigned role. Please contact administration.</p>
          <button onClick={() => window.location.href = '/login'} className="text-sm font-bold text-primary-500 underline">Back to Login</button>
        </div>
      </div>
    );
  }

  return <Navigate to={target} replace />;
}

function App() {
  const { isAuthenticated } = useAuth();

  return (
      <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
        />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <RootLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<RoleDashboard />} />

          {/* Patient routes */}
          <Route
            path="patient/dashboard"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/history"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/medications"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientMedications />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/reports"
            element={
              <ProtectedRoute allowedRoles={['patient']}>
                <PatientReports />
              </ProtectedRoute>
            }
          />

          {/* Nurse routes */}
          <Route
            path="nurse/dashboard"
            element={
              <ProtectedRoute allowedRoles={['nurse']}>
                <NurseDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="nurse/my-patients"
            element={
              <ProtectedRoute allowedRoles={['nurse']}>
                <NurseMyPatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="nurse/add-vitals"
            element={
              <ProtectedRoute allowedRoles={['nurse']}>
                <NurseAddVitals />
              </ProtectedRoute>
            }
          />
          <Route
            path="nurse/patient-notes"
            element={
              <ProtectedRoute allowedRoles={['nurse']}>
                <NursePatientNotes />
              </ProtectedRoute>
            }
          />

          {/* Doctor routes */}
          <Route
            path="doctor/dashboard"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/patients"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorPatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/patient/:id"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorPatientDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/new-prescription"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorNewPrescription />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/schedule"
            element={
              <ProtectedRoute allowedRoles={['doctor']}>
                <DoctorSchedule />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/users"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/patients"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminPatients />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/statistics"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminStatistics />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
