import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Contacts from './pages/Contacts';
import Chat from './pages/Chat';
import Profile from './pages/Profile';

function App() {
  const isAuthenticated = !!localStorage.getItem('user');

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/contacts" /> : <Login />} />
        <Route path="/contacts" element={isAuthenticated ? <Contacts /> : <Navigate to="/" />} />
        <Route path="/chat/:id" element={isAuthenticated ? <Chat /> : <Navigate to="/" />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
