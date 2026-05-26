// src/components/AuthModal.jsx
import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X } from 'lucide-react';
import api from '../services/api';

const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setToken } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const newToken = response.data.token;
      
      // Lưu token vào localStorage và Context
      localStorage.setItem('token', newToken);
      setToken(newToken);
      
      alert('Đăng nhập thành công!');
      setIsAuthModalOpen(false);
    } catch (error) {
      alert('Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md relative">
        <button onClick={() => setIsAuthModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-accent-red">
          <X size={24} />
        </button>
        
        <h2 className="text-2xl font-bold text-primary-green mb-6 text-center">Login to Nearfood</h2>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input 
            type="email" placeholder="Email" required
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary-green"
          />
          <input 
            type="password" placeholder="Password" required
            value={password} onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-primary-green"
          />
          <button 
            type="submit" disabled={loading}
            className="bg-primary-green text-white font-bold rounded-lg py-3 mt-2 hover:bg-opacity-90 disabled:bg-gray-400"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;