// src/pages/Login.jsx
import React, { useState } from 'react';
import axios from '../utils/axiosInstance';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault(); // 👈 IMPORTANT: prevent default form submission

    try {
      const response = await axios.post('auth/login', formData);
      const { token, user } = response.data;

      if (token && user) {
        toast.success('Login successful');
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        console.log('User role:', user.role);

        // Redirect based on role
        if (user.role === 'client') {
          navigate('/client', { replace: true });
        } else if (user.role === 'freelancer') {
          navigate('/freelancer', { replace: true });
        } else {
          navigate('/', { replace: true });
        }

      } else {
        setError('Invalid credentials');
        toast.error('Login failed');
      }
    } catch (err) {
      const msg = err.response?.data?.msg || 'Login failed!';
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-heading">Login</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* ✅ Wrap inputs in a form */}
        <form onSubmit={handleLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="input-field"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="input-field"
            value={formData.password}
            onChange={handleChange}
          />
          <button type="submit" className="submit-button">
            Login
          </button>
        </form>

        <p className="form-link">
          Don’t have an account?{' '}
          <Link to="/register" className="text-blue-500">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
