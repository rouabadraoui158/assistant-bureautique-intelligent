import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './Topbar.css';

const Topbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const user = useSelector(state => state.auth.user);
  
  return (
    <div className="topbar">
      <div className="logo-container">
        <div className="logo">Ontelligent Office</div>
      </div>
      
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Rechercher dans l'assistant..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="search-button">
          <i className="fas fa-search"></i>
        </button>
      </div>
      
      <div className="user-info">
        {user ? (
          <>
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
            <div className="user-details">
              <div className="user-name">{user.name}</div>
              <div className="user-role">{user.role}</div>
            </div>
          </>
        ) : (
          <div>Non connecté</div>
        )}
      </div>
    </div>
  );
};

export default Topbar;