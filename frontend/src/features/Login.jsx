import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setToken } from '../store';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      dispatch(setToken(res.data.access_token));
      alert('Connexion réussie');
    } catch (error) {
      alert('Erreur login');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto mt-20 p-8 border rounded shadow-lg bg-white">
      <h2 className="text-2xl mb-6 text-professionalBlue font-bold">Connexion</h2>
      <input
        className="w-full p-2 mb-4 border rounded"
        type="text"
        placeholder="Nom d'utilisateur"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        className="w-full p-2 mb-4 border rounded"
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" className="w-full bg-professionalBlue text-white py-2 rounded hover:bg-blue-700">
        Se connecter
      </button>
    </form>
  );
}
