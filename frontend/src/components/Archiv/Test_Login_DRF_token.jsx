import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://10.33.7.91:8000/api-token-auth/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) throw new Error('Login fehlgeschlagen');
      const data = await response.json();
      localStorage.setItem('authToken', data.token); // Token speichern
      onLogin && onLogin(data.token);
    } catch (err) {
      setError('Login fehlgeschlagen');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
      <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
      <button type="submit" className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
        Login
        </button>
      {error && <div>{error}</div>}
    </form>
  );
}

export default Login;