import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  // Fonction pour formater la date relative
  const formatRelativeTime = (minutesAgo) => {
    if (minutesAgo < 1) return "À l'instant";
    if (minutesAgo < 60) return `Il y a ${minutesAgo} minute${minutesAgo > 1 ? 's' : ''}`;
    
    const hours = Math.floor(minutesAgo / 60);
    if (hours < 24) return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    
    const days = Math.floor(hours / 24);
    return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
  };

  return (
    <div className="dashboard">
      <h2>Tableau de bord</h2>
      
      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-envelope"></i>
          </div>
          <div className="stat-info">
            <h3>Emails</h3>
            <div className="stat-value">24</div>
            <div className="stat-change positive">+5%</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-file-alt"></i>
          </div>
          <div className="stat-info">
            <h3>Documents</h3>
            <div className="stat-value">12</div>
            <div className="stat-change positive">+3%</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-microphone-alt"></i>
          </div>
          <div className="stat-info">
            <h3>Messages vocaux</h3>
            <div className="stat-value">5</div>
            <div className="stat-change positive">+2%</div>
          </div>
        </div>
      </div>
      
      <div className="recent-activity">
        <h3>Activité récente</h3>
        <ul>
          <li>
            <div className="activity-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="activity-details">
              <div className="activity-title">Nouvel email reçu de Jean Dupont</div>
              <div className="activity-time">{formatRelativeTime(15)}</div>
            </div>
          </li>
          <li>
            <div className="activity-icon">
              <i className="fas fa-file-alt"></i>
            </div>
            <div className="activity-details">
              <div className="activity-title">Rapport trimestriel modifié</div>
              <div className="activity-time">{formatRelativeTime(120)}</div>
            </div>
          </li>
          <li>
            <div className="activity-icon">
              <i className="fas fa-microphone-alt"></i>
            </div>
            <div className="activity-details">
              <div className="activity-title">Nouveau message vocal de Marie Smith</div>
              <div className="activity-time">{formatRelativeTime(240)}</div>
            </div>
          </li>
          <li>
            <div className="activity-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <div className="activity-details">
              <div className="activity-title">Rapport analytique généré</div>
              <div className="activity-time">{formatRelativeTime(360)}</div>
            </div>
          </li>
          <li>
            <div className="activity-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <div className="activity-details">
              <div className="activity-title">Nouvel utilisateur inscrit</div>
              <div className="activity-time">{formatRelativeTime(720)}</div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;