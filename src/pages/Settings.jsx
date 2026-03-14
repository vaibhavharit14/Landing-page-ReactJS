import React from 'react';
import { Camera, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Settings() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Basic navigation to simulate logout
    navigate('/');
  };

  return (
    <div className="page-container" style={{ padding: 0, backgroundColor: 'var(--secondary-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="settings-header">
        Account Settings
      </div>
      
      <div className="settings-content" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="profile-section">
          <div className="profile-image-container">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
              alt="Profile" 
              className="profile-img" 
            />
            <div className="camera-icon">
              <Camera size={14} />
            </div>
          </div>
          <div className="profile-info">
            <div className="profile-name">Marry Doe</div>
            <div className="profile-email">Marry@Gmail.Com</div>
          </div>
        </div>

        <div className="settings-text" style={{ paddingBottom: '32px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
        </div>

        <div style={{ padding: '0 20px', marginTop: '32px' }}>
          <button 
            className="btn logout-btn" 
            onClick={handleLogout}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '8px',
              backgroundColor: '#fff',
              color: '#FF3B30',
              border: '1px solid #FF3B30'
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
