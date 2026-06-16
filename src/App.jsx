import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Recovery from './pages/Recovery';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import CustomBar from './pages/CustomBar';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Rutas del Módulo de Acceso */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recovery" element={<Recovery />} />
        <Route path="/home" element={<Home />} />  
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/custom" element={<CustomBar />} />
        
        {/* URL que no existe */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;