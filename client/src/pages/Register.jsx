import React, { useState } from 'react';
import axios from '../utils/axiosInstance';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'client',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async () => {
    try {
      await axios.post('auth/register', formData);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Try again.');
      toast.error('Registration failed!');
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-heading">Register</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <input name="name" type="text" placeholder="Name" className="input-field" value={formData.name} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" className="input-field" value={formData.email} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" className="input-field" value={formData.password} onChange={handleChange} />
        <select name="role" className="input-field" value={formData.role} onChange={handleChange}>
          <option value="client">Client</option>
          <option value="freelancer">Freelancer</option>
        </select>
        <button className="submit-button" onClick={handleRegister}>Register</button>
        <p className="form-link">Already have an account? <Link to="/login" className="text-blue-500">Login</Link></p>
      </div>
    </div>
  );
};

export default Register;
