import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import MainLayout from './layouts/MainLayout';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import WorkspacePage from './pages/WorkspacePage';

function AppRoutes() {
  const { activeSection, scrollToSection } = useSmoothScroll();

  return (
    <MainLayout activeSection={activeSection} onNavigateSection={scrollToSection}>
      <Routes>
        <Route
          path="/"
          element={<HomePage onNavigateSection={scrollToSection} />}
        />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/workspace/:username" element={<WorkspacePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
