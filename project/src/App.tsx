import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import Goals from './pages/Goals';
import Tasks from './pages/Tasks';
import Cycle from './pages/Cycle';
import Chat from './pages/Chat';
import Profile from './pages/Profile';

function App() {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState<boolean | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('lumina-user');
    if (userData) {
      const user = JSON.parse(userData);
      setIsOnboardingComplete(user.onboardingComplete === true);
    } else {
      setIsOnboardingComplete(false);
    }
  }, []);

  // Listen for storage changes to update onboarding status
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('lumina-user');
      if (userData) {
        const user = JSON.parse(userData);
        setIsOnboardingComplete(user.onboardingComplete === true);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  // Show loading state while checking onboarding status
  if (isOnboardingComplete === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FFF9F4] to-[#FADADD]/20 flex items-center justify-center">
        <div className="w-12 h-12 bg-gradient-to-br from-[#FADADD] to-[#DCC6E0] rounded-full animate-pulse"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#FFF9F4] to-[#FADADD]/20">
        <Routes>
          <Route 
            path="/" 
            element={
              isOnboardingComplete ? 
                <Navigate to="/dashboard" replace /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/welcome" 
            element={
              !isOnboardingComplete ? 
                <Welcome /> : 
                <Navigate to="/dashboard" replace />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              isOnboardingComplete ? 
                <Dashboard /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/goals" 
            element={
              isOnboardingComplete ? 
                <Goals /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/tasks" 
            element={
              isOnboardingComplete ? 
                <Tasks /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/cycle" 
            element={
              isOnboardingComplete ? 
                <Cycle /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/chat" 
            element={
              isOnboardingComplete ? 
                <Chat /> : 
                <Navigate to="/welcome" replace />
            } 
          />
          <Route 
            path="/profile" 
            element={
              isOnboardingComplete ? 
                <Profile /> : 
                <Navigate to="/welcome" replace />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;