import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setError('');
    alert(`¡Bienvenido a Fast & Fit!\nAutenticado como: ${email}`);
    

  };

  return (
    <main style={styles.container}>
      <div style={styles.loginBox}>
        <header style={styles.header}>
          <h1 style={styles.title}>Fast & Fit <span style={styles.badge}>PRO</span></h1>
          <p style={styles.subtitle}>Nutrición de Alto Rendimiento</p>
        </header>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          <h2 style={styles.formTitle}>Iniciar Sesión</h2>
          
          {error && <div style={styles.errorAlert}>{error}</div>}

          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>Correo Electrónico:</label>
            <input
              type="email"
              id="email"
              className="modern-input"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>Contraseña:</label>
            <input
              type="password"
              id="password"
              className="modern-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.button}>
            Ingresar
          </button>
        </form>

        <footer style={styles.linksFooter}>
          <p style={styles.linkText}>
            ¿Olvidaste tu contraseña? <span onClick={() => navigate('/recovery')} style={styles.link}>Recupérala aquí</span>
          </p>
          <p style={styles.linkText}>
            ¿No tienes cuenta? <span onClick={() => navigate('/register')} style={styles.linkHighlight}>Regístrate</span>
          </p>
        </footer>
      </div>
    </main>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f9f9f9', fontFamily: 'Roboto, sans-serif' },
  loginBox: { width: '100%', maxWidth: '400px', background: 'white', padding: '2.5rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', boxSizing: 'border-box' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  title: { margin: 0, color: '#63a31f', fontSize: '2.2rem', fontWeight: 'bold' },
  badge: { backgroundColor: '#78C227', color: 'white', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '4px', verticalAlign: 'middle' },
  subtitle: { margin: '0.3rem 0 0 0', color: '#666666', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  formTitle: { margin: '0 0 0.5rem 0', fontSize: '1.4rem', color: '#333' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.9rem', fontWeight: 'bold', color: '#333' },
  input: { padding: '0.8rem', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '1rem', backgroundColor: '#fafafa' },
  button: { backgroundColor: '#78C227', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '0.5rem', transition: 'background 0.3s' },
  errorAlert: { backgroundColor: '#fadbd8', color: '#78281f', padding: '0.7rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', border: '1px solid #f5b7b1' },
  linksFooter: { marginTop: '2rem', textAlign: 'center', borderTop: '1px solid #e0e0e0', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  linkText: { margin: 0, fontSize: '0.85rem', color: '#666' },
  link: { color: '#63a31f', cursor: 'pointer', fontWeight: 'bold' },
  linkHighlight: { color: '#78C227', cursor: 'pointer', fontWeight: 'bold' }
};

export default Login;