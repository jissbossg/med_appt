import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import Sign_Up from './components/Sign_Up';
import Login from './components/Login';
import './App.css';

function App() {
  return (
    <Router>
      {/* Componente Notification integrado para visibilidad global */}
      <Notification />
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Welcome to StayHealthy</h1>} />
        <Route path="/signup" element={<Sign_Up />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}
export default App;