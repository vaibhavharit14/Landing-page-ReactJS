import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Input({ label, type = 'text', placeholder, value, onChange }) {
  return (
    <div className="input-group">
      <label className="input-label" style={{ color: '#6C25FF' }}>
        {label}
      </label>
      <input
        type={type}
        className="input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const isFormValid = formData.email.trim() !== '' && formData.password.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      navigate('/settings');
    }
  };

  return (
    <div className="page-container">
      <h1 className="heading" style={{ marginBottom: '16px' }}>
        Signin to your<br />PopX account
      </h1>
      <p className="subheading" style={{ marginBottom: '32px', maxWidth: '85%' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Input 
          label="Email Address" 
          type="email"
          placeholder="Enter email address" 
          value={formData.email} 
          onChange={(e) => handleChange(e, 'email')} 
        />
        <Input 
          label="Password" 
          type="password"
          placeholder="Enter password" 
          value={formData.password} 
          onChange={(e) => handleChange(e, 'password')} 
        />
        
        <button 
          type="submit" 
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          disabled={!isFormValid}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
