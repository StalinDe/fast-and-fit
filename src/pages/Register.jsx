import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !email || !password || !confirmPassword) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setError('');
    alert(`¡Registro exitoso para ${name}!\nAhora puedes iniciar sesión.`);
    navigate('/login');
  };

  return (
    <main style={styles.container}>
      <div style={styles.loginBox}>
        <header style={styles.header}>
          <h1 style={styles.title}>Fast & Fit <span style={styles.badge}>PRO</span></h1>
          <p style={styles.subtitle}>Crea tu cuenta</p>
        </header>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>
          {error && <div style={styles.errorAlert}>{error}</div>}

          <div style={styles.formGroup}>
            <label style={styles.label}>Nombre Completo:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} required placeholder="Ej. Carlos Mendoza"/>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Correo Electrónico:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required placeholder="correo@ejemplo.com"/>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Contraseña:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required placeholder="••••••••"/>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Confirmar Contraseña:</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={styles.input} required placeholder="••••••••"/>
          </div>

          <button type="submit" style={styles.button}>Registrarse</button>
        </form>

        <footer style={styles.linksFooter}>
          <p style={styles.linkText}>
            ¿Ya tienes una cuenta? <span onClick={() => navigate('/login')} style={styles.linkHighlight}>Inicia sesión aquí</span>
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
  badge: { backgroundColor: '#78C227', color: 'white', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '4px', verticalAlign: 'middle' },
  subtitle: { margin: '0.3rem 0 0 0', color: '#666666', fontSize: '0.95rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '0.3rem' },
  label: { fontSize: '0.85rem', fontWeight: 'bold', color: '#333' },
  input: { padding: '0.7rem', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '1rem', backgroundColor: '#fafafa' },
  button: { backgroundColor: '#78C227', color: 'white', border: 'none', padding: '0.9rem', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', marginTop: '0.5rem', transition: 'background 0.3s' },
  errorAlert: { backgroundColor: '#fadbd8', color: '#78281f', padding: '0.7rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold', border: '1px solid #f5b7b1' },
  linksFooter: { marginTop: '1.5rem', textAlign: 'center', borderTop: '1px solid #e0e0e0', paddingTop: '1rem' },
  linkText: { margin: 0, fontSize: '0.85rem', color: '#666' },
  linkHighlight: { color: '#78C227', cursor: 'pointer', fontWeight: 'bold' }
};

export default Register;