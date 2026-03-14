import React from 'react';
import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ paddingBottom: '32px' }}>
      <div className="spacer"></div>
      
      <h1 className="heading" style={{ marginBottom: '12px' }}>Welcome to PopX</h1>
      <p className="subheading" style={{ width: '80%' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <div className="btn-container">
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/register')}
        >
          Create Account
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;
