import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SidebarProvider } from './components/ui/sidebar';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './components/Dashboard';
import { StudentDetail } from './components/StudentDetail';
import { Problems } from './components/Problems';
import { Settings } from './components/Settings';
import { RunGrading } from './components/RunGrading';
import { GradingProvider } from './components/GradingContext';

export default function App() {
  return (
    <GradingProvider>
      <SidebarProvider>
        <Router>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="students/:id" element={<StudentDetail />} />
              <Route path="problems" element={<Problems />} />
              <Route path="settings" element={<Settings />} />
              <Route path="run-grading" element={<RunGrading />} />
              {/* Catch-all route for unmatched paths */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Route>
          </Routes>
        </Router>
      </SidebarProvider>
    </GradingProvider>
  );
}