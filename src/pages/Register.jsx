import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Input({ label, required, placeholder, type = 'text', value, onChange }) {
  return (
    <div className="input-group">
      <label className="input-label">
        {label} {required && <span className="asterisk">*</span>}
      </label>
      <input
        type={type}
        className="input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phone: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    company: 'Marry Doe',
    agency: 'Yes'
  });

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/settings');
  };

  return (
    <div className="page-container">
      <h1 className="heading" style={{ marginBottom: '32px' }}>
        Create your<br />PopX account
      </h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Input 
          label="Full Name" 
          required 
          placeholder="Marry Doe" 
          value={formData.fullName} 
          onChange={(e) => handleChange(e, 'fullName')} 
        />
        <Input 
          label="Phone number" 
          required 
          placeholder="Marry Doe" 
          value={formData.phone} 
          onChange={(e) => handleChange(e, 'phone')} 
        />
        <Input 
          label="Email address" 
          required 
          placeholder="Marry Doe" 
          type="email"
          value={formData.email} 
          onChange={(e) => handleChange(e, 'email')} 
        />
        <Input 
          label="Password" 
          required 
          placeholder="Marry Doe" 
          type="password"
          value={formData.password} 
          onChange={(e) => handleChange(e, 'password')} 
        />
        <Input 
          label="Company name" 
          placeholder="Marry Doe" 
          value={formData.company} 
          onChange={(e) => handleChange(e, 'company')} 
        />
        
        <div className="radio-group" style={{ marginTop: '8px' }}>
          <span className="radio-label">Are you an Agency?<span className="asterisk">*</span></span>
          <div className="radio-options">
            <label className="radio-option">
              <input 
                type="radio" 
                name="agency" 
                className="radio-input" 
                checked={formData.agency === 'Yes'}
                onChange={() => setFormData({ ...formData, agency: 'Yes' })}
              />
              Yes
            </label>
            <label className="radio-option">
              <input 
                type="radio" 
                name="agency" 
                className="radio-input" 
                checked={formData.agency === 'No'}
                onChange={() => setFormData({ ...formData, agency: 'No' })}
              />
              No
            </label>
          </div>
        </div>
        
        <div className="spacer"></div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Create Account
        </button>
      </form>
    </div>
  );
}

export default Register;
