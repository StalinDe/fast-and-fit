import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Catalog() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <main>
        <section className="page-section">
          <h2 className="section-title">Nuestro Catálogo Premium</h2>
          <p className="section-subtitle">Snacks de alto valor biológico diseñados para potenciar tus entrenamientos.</p>
          
          <div className="catalog-grid">
            {/* Producto 1 */}
            <article className="product-card">
              <div className="card-image-wrapper">
                {/* Nota: En Vite, la ruta empieza con / si está en public */}
                <img src="/img/Barra Deluxe Choco-Almendra.png" alt="Barra Deluxe Choco-Almendra" className="catalog-img" />
                <span className="card-badge premium">Top Ventas 🔥</span>
              </div>
              <div className="card-content">
                <h3>Barra Deluxe Choco-Almendra</h3>
                <p className="product-benefits">🍫 Post-Entrenamiento | 12g Proteína</p>
                <p className="product-text">Combinación perfecta de cacao puro desgrasado y almendras crujientes seleccionadas para una óptima recuperación muscular.</p>
                <div className="card-footer">
                  <span className="price">$2.50</span>
                  <button onClick={() => navigate('/custom')} className="btn-secondary-outline">Personalizar Base</button>
                </div>
              </div>
            </article>

            {/* Producto 2 */}
            <article className="product-card">
              <div className="card-image-wrapper">
                <img src="/img/Barra Premium Avena-Mani.png" alt="Barra Premium Avena-Maní" className="catalog-img" />
                <span className="card-badge energy">Energía Sostenida ⚡</span>
              </div>
              <div className="card-content">
                <h3>Barra Premium Avena-Maní</h3>
                <p className="product-benefits">🥜 Pre-Entrenamiento | Carbohidratos Complejos</p>
                <p className="product-text">Avena integral premium mezclada con mantequilla de maní artesanal libre de aceites hidrogenados. Energía limpia y duradera.</p>
                <div className="card-footer">
                  <span className="price">$2.25</span>
                  <button onClick={() => navigate('/custom')} className="btn-secondary-outline">Personalizar Base</button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}

export default Catalog;