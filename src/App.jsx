
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { LoadingProvider } from './contexts/LoadingContext';
import Navigation from './components/layout/Navigation';
import Login from './components/auth/Login';
import SignUp from './components/auth/SignUp';
import Dashboard from './components/dashboard/Dashboard';
import ResumeBuilder from './components/resume/ResumeBuilder';
import LandingPage from './components/landing/LandingPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ErrorBoundary from './components/common/ErrorBoundary';
import NotFound from './components/common/NotFound';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <LoadingProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <Routes>
                {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />

                {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <Dashboard />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/resume"
                element={
                  <ProtectedRoute>
                    <ErrorBoundary>
                      <ResumeBuilder />
                    </ErrorBoundary>
                  </ProtectedRoute>
                }
              />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          </LoadingProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;