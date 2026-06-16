import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Recovery() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Ingresa tu correo para buscar tu cuenta.');
      setMessage('');
      return;
    }
    
    setError('');
    setMessage(`Te hemos enviado un enlace de recuperación a: ${email}`);
    setEmail('');
  };

  return (
    <main style={styles.container}>
      <div style={styles.loginBox}>
        <header style={styles.header}>
          <h1 style={styles.title}>Fast & Fit</h1>
          <p style={styles.subtitle}>Recuperación de contraseña</p>
        </header>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          {error && <div style={styles.errorAlert}>{error}</div>}
          {message && <div style={styles.successAlert}>{message}</div>}

          <p style={{fontSize: '0.9rem', color: '#666', lineHeight: '1.4', margin: '0 0 1rem 0'}}>
            Ingresa la dirección de correo electrónico asociada a tu cuenta y te enviaremos un enlace para restablecer tu contraseña.
          </p>

          <div style={styles.formGroup}>
            <label style={styles.label}>Correo Electrónico:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required placeholder="correo@ejemplo.com"/>
          </div>

          <button type="submit" style={styles.button}>Enviar Enlace</button>
        </form>

        <footer style={styles.linksFooter}>
          <p style={styles.linkText}>
            ¿Recordaste tu contraseña? <span onClick={() => navigate('/login')} style={styles.linkHighlight}>Volver al Login</span>
          </p>
        </footer>
      </div>
    </main>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f9f9f9', fontFamily: 'Roboto, sans-serif', padding: '1rem' },
  loginBox: { width: '100%', maxWidth: '400px', background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', boxSizing: 'border-box' },
  header: { textAlign: 'center', marginBottom: '1.5rem' },
  title: { margin: 0, color: '#63a31f', fontSize: '2rem', fontWeight: 'bold' },
  subtitle: { margin: '0.3rem 0 0 0', color: '#666666', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '0.3rem' },
  label: { fontSize: '0.85rem', fontWeight: 'bold', color: '#333' },
  input: { padding: '0.7rem', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '1rem', backgroundColor: '#fafafa' },
  button: { backgroundColor: '#78C227', color: 'white', border: 'none', padding: '0.9rem', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '0.5rem', transition: 'background 0.3s' },
  errorAlert: { backgroundColor: '#fadbd8', color: '#78281f', padding: '0.7rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', border: '1px solid #f5b7b1' },
  successAlert: { backgroundColor: '#d5f5e3', color: '#145a32', padding: '0.7rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', border: '1px solid #a9dfbf' },
  linksFooter: { marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid #e0e0e0', paddingTop: '1rem' },
  linkText: { margin: 0, fontSize: '0.85rem', color: '#666' },
  linkHighlight: { color: '#78C227', cursor: 'pointer', fontWeight: 'bold' }
};

export default Recovery;