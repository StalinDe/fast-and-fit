import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

function CustomBar() {
  const [base, setBase] = useState('');
  const [nuts, setNuts] = useState({ almendras: false, nueces: false });
  const [hasAllergy, setHasAllergy] = useState('no');
  const [allergyText, setAllergyText] = useState('');

  const [totalPrice, setTotalPrice] = useState('0.00');
  const [imageSrc, setImageSrc] = useState('/img/default.jpg');

  useEffect(() => {
    let price = 0;
    let img = '/img/default.jpg';

    if (base === 'avena') {
      price += 2.00;
      img = '/img/base-avena.jpg';
      
      if (nuts.almendras && nuts.nueces) {
        price += 1.25; // 0.50 + 0.75
        img = '/img/avena-mix-frutos.jpg';
      } else if (nuts.almendras) {
        price += 0.50;
        img = '/img/avena-almendras.jpg';
      } else if (nuts.nueces) {
        price += 0.75;
        img = '/img/avena-nueces.jpg';
      }
    } else if (base === 'quinoa') {
      price += 2.50;
      img = '/img/base-quinoa.jpg';
    } else if (base === 'mix') {
      price += 3.00;
      img = '/img/base-mix.jpg';
    }

    setTotalPrice(price.toFixed(2));
    setImageSrc(img);
  }, [base, nuts]);

  const handleNutChange = (e) => {
    setNuts({ ...nuts, [e.target.value]: e.target.checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Pedido de Fast & Fit añadido al carrito!\nTotal: $${totalPrice}`);
    setBase('');
    setNuts({ almendras: false, nueces: false });
    setHasAllergy('no');
    setAllergyText('');
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="page-section">
          <div className="ecommerce-layout">
            
            <div className="product-gallery">
              <div className="image-box">
                <img src={imageSrc} alt="Tu Barra Fast & Fit" />
              </div>
              <div className="nutrition-badges">
                <span className="badge">💪 10g Proteína</span>
                <span className="badge">🌱 100% Natural</span>
                <span className="badge">⚡ Energía Real</span>
              </div>
            </div>

            <div className="product-details">
              <h2 className="product-title">Barra Personalizada Deluxe</h2>
              <p className="product-price">Desde $2.00</p>
              <p className="product-description">Adapta tu snack a tus metas fitness. Elige tu base rica en carbohidratos complejos, añade tus frutos secos favoritos y nosotros la preparamos al instante.</p>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="base"><strong>1. Selecciona tu base:</strong></label>
                  <select id="base" value={base} onChange={(e) => {
                    setBase(e.target.value);
                    if(e.target.value !== 'avena') setNuts({almendras: false, nueces: false});
                  }} className="modern-select" required>
                    <option value="">Elige una opción...</option>
                    <option value="avena">Base de Avena ($2.00)</option>
                    <option value="quinoa">Base de Quinoa Pop ($2.50)</option>
                    <option value="mix">Mix Premium Cereales ($3.00)</option>
                  </select>
                </div>

                {base === 'avena' && (
                  <div className="form-group mt-1">
                    <label><strong>2. Agrega Frutos Secos (Opcional):</strong></label>
                    <p className="hint">Excelente fuente de grasas saludables.</p>
                    <div className="checkbox-grid">
                      <label className="checkbox-card">
                        <input type="checkbox" value="almendras" checked={nuts.almendras} onChange={handleNutChange} /> + Almendras ($0.50)
                      </label>
                      <label className="checkbox-card">
                        <input type="checkbox" value="nueces" checked={nuts.nueces} onChange={handleNutChange} /> + Nueces ($0.75)
                      </label>
                    </div>
                  </div>
                )}

                <div className="form-group mt-1">
                  <label><strong>3. ¿Tienes alergias alimentarias?</strong></label>
                  <div className="radio-group">
                    <label className="radio-btn">
                      <input type="radio" name="allergy" value="no" checked={hasAllergy === 'no'} onChange={(e) => setHasAllergy(e.target.value)} /> Ninguna
                    </label>
                    <label className="radio-btn">
                      <input type="radio" name="allergy" value="yes" checked={hasAllergy === 'yes'} onChange={(e) => setHasAllergy(e.target.value)} /> Sí, tengo alergias
                    </label>
                  </div>
                  
                  {hasAllergy === 'yes' && (
                    <div className="mt-1">
                      <input 
                        type="text" 
                        value={allergyText} 
                        onChange={(e) => setAllergyText(e.target.value)} 
                        className="modern-input" 
                        placeholder="Ej. Soy alérgico al gluten, maní..." 
                        required 
                      />
                    </div>
                  )}
                </div>

                {/* Resumen Final */}
                <div className="checkout-box">
                  <div className="price-total">
                    <span>Total a pagar:</span>
                    <strong>${totalPrice}</strong>
                  </div>
                  <button type="submit" className="btn-primary btn-large">Añadir al Carrito</button>
                </div>
              </form>
            </div>

          </div>
        </section>
      </main>
    </>
  );
}

export default CustomBar;