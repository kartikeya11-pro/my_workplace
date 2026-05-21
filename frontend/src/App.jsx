import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/layout/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import ManageUsers from './pages/ManageUsers';
import NewProject from './pages/NewProject';
import Dashboard from './pages/Dashboard';

import ProjectDetails from './pages/ProjectDetails';

// Custom PrivateRoute component
const PrivateRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div className="h-screen w-screen flex justify-center items-center bg-corp-blue-50 dark:bg-dark-bg text-corp-accent-blue text-2xl">Loading MyWorkPlace...</div>;
  }

  return currentUser ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes Wrapper */}
            <Route path="/*" element={
              <PrivateRoute>
                <div className="flex h-screen bg-corp-blue-50 dark:bg-dark-bg overflow-hidden text-corp-blue-900 dark:text-gray-100 font-sans transition-colors duration-300">
                  <Sidebar />
                  <div className="flex-1 overflow-x-hidden overflow-y-auto bg-corp-blue-50 dark:bg-dark-bg scrollbar-thin transition-colors duration-300">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/projects/:id/*" element={<ProjectDetails />} />
                      <Route path="/manage-users" element={<ManageUsers />} />
                      <Route path="/projects/new" element={<NewProject />} />
                      {/* Additional routes will be added here */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </div>
                </div>
              </PrivateRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
