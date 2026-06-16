import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main>
        <section className="page-section">
          {/* Banner Principal */}
          <div className="hero-banner">
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <span className="hero-tagline">⚡ NUTRICIÓN DE ALTO RENDIMIENTO</span>
              <h2>Lleva tu entrenamiento al siguiente nivel con Fast & Fit</h2>
              <p>Barras energéticas y proteicas 100% naturales. Energía limpia basada en granolas seleccionadas y frutos secos para potenciar cada repetición.</p>
              <div className="hero-buttons">
                <button onClick={() => navigate('/catalog')} className="btn-primary">Ver Catálogo</button>
                <button onClick={() => navigate('/custom')} className="btn-secondary">Armar Barra Personalizada</button>
              </div>
            </div>
          </div>

          {/* Bloque de Características */}
          <div className="features-section">
            <h3 className="home-subtitle">¿Por qué elegir Fast & Fit?</h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">💪</div>
                <h4>Máxima Proteína</h4>
                <p>Acelera la recuperación muscular post-entrenamiento con ingredientes densos en nutrientes de alta calidad.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🌱</div>
                <h4>100% Natural</h4>
                <p>Sin azúcares añadidos, conservantes ni aceites hidrogenados. Solo energía real de la tierra a tu mochila.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h4>A tu medida</h4>
                <p>Usa nuestro configurador dinámico inteligente para adaptar los macros y sabores según tus objetivos fitness.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;