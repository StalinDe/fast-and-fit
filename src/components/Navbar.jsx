import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  return (
    <header>
      <div className="header-container">
        <h1>Fast & Fit <span className="badge-pro">PRO</span></h1>
        <nav>
          <button onClick={() => navigate('/home')}>Inicio</button>
          <button onClick={() => navigate('/catalog')}>Catálogo</button>
          <button onClick={() => navigate('/custom')} className="btn-highlight">Personalizar</button>
          <button onClick={() => navigate('/login')} style={{ marginLeft: '1.5rem', color: '#e74c3c' }}>Salir</button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;