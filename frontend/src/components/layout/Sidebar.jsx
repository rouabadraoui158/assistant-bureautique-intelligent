import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { path: '/', icon: 'fas fa-home', label: 'Dashboard' },
    { path: '/email', icon: 'fas fa-envelope', label: 'EmailHub' },
    { path: '/documents', icon: 'fas fa-file-alt', label: 'DocumentEditor' },
    { path: '/voicemail', icon: 'fas fa-microphone-alt', label: 'VoiceMail' },
    { path: '/analytics', icon: 'fas fa-chart-line', label: 'DataAnalytics' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Bureautique</h3>
      </div>
      
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink 
            to={item.path} 
            key={item.path}
            className={({ isActive }) => 
              `menu-item ${isActive ? 'active' : ''}`
            }
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-status">
          <div className="status-indicator online"></div>
          <span>En ligne</span>
        </div>
        <button className="settings-button">
          <i className="fas fa-cog"></i>
          Paramètres
        </button>
      </div>
    </div>
  );
};

export default Sidebar;