import React from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './auth-forms.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const UserRegister = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!fullName || !email || !password) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/api/auth/user/register`, {
        fullName,
        email,
        password,
      }, {
        withCredentials: true,
      });

      console.log(response.data);
      navigate('/home');
    } catch (err) {
      console.error('Registration failed', err);
      const message = err?.response?.data?.message
        || (err?.code === 'ERR_NETWORK'
          ? 'Cannot reach the server. Make sure the backend is running on port 3000.'
          : 'Registration failed');
      alert(message);
    }
  };
  return (
    <div className="auth-root bg-2">
      <div className="auth-card" role="region" aria-label="User registration">
        <div className="left-visual">
          <div className="visual-icon" aria-hidden>🥗</div>
          <div className="logo">DishDrop</div>
          <p>Create an account to order delicious food.</p>
        </div>

        <div className="auth-form">
          <div className="auth-header">
            <h2>User Register</h2>
          </div>
          <p className="auth-sub">Create an account to order delicious food.</p>
          <form onSubmit={handleSubmit}>
            <div>
              <label>Name</label>
              <input type="text" name="fullName" placeholder="Your full name" required />
            </div>
            <div>
              <label>Email</label>
              <input type="email" name="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label>Password</label>
              <input type="password" name="password" placeholder="Choose a password" minLength={8} required />
            </div>
            <div className="actions">
              <button type="submit" className="primary">Register</button>
              <Link to="/" className="ghost">Back</Link>
            </div>
          </form>
          <div className="footer-note">By continuing you agree to our terms.</div>
        </div>
      </div>
    </div>
  );
}

export default UserRegister;