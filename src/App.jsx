import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ToastContainer from './components/ui/Toast'
import DashboardLayout from './components/layout/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import { ThemeProvider } from './context/ThemeContext'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import TrackTicketPage from './pages/TrackTicketPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminSettings from './pages/admin/AdminSettings'
import DepartmentManagement from './pages/admin/DepartmentManagement'
import StaffManagement from './pages/admin/StaffManagement'
import TicketManagement from './pages/admin/TicketManagement'
import Dashboard from './pages/student/Dashboard'
import ProfileSettings from './pages/student/ProfileSettings'
import SubmitTicket from './pages/student/SubmitTicket'
import TicketCalendar from './pages/student/TicketCalendar'
import TicketDetails from './pages/student/TicketDetails'

export default function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/track" element={<TrackTicketPage />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="submit" element={<SubmitTicket />} />
                <Route path="tickets/:id" element={<TicketDetails />} />
                <Route path="calendar" element={<TicketCalendar />} />
                <Route path="settings" element={<ProfileSettings />} />
              </Route>

              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly>
                    <DashboardLayout isAdmin />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="tickets" element={<TicketManagement />} />
                <Route path="departments" element={<DepartmentManagement />} />
                <Route path="staff" element={<StaffManagement />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <ToastContainer />
          </BrowserRouter>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  )
}
