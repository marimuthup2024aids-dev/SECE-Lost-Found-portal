import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import StudentForm from './pages/StudentForm';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  const [page, setPage] = useState('landing');
  const [student, setStudent] = useState(null);

  const handleStudentSubmit = (data) => {
    setStudent(data);
    setPage('dashboard');
  };

  if (page === 'landing') return <LandingPage onEnter={() => setPage('studentForm')} />;
  if (page === 'studentForm') return <StudentForm onSubmit={handleStudentSubmit} onAdmin={() => setPage('adminLogin')} />;
  if (page === 'adminLogin') return <AdminLogin onSuccess={() => setPage('adminPanel')} onBack={() => setPage('studentForm')} />;
  if (page === 'adminPanel') return <AdminPanel onLogout={() => setPage('landing')} />;
  if (page === 'dashboard') return <Dashboard student={student} onLogout={() => setPage('landing')} />;
}
