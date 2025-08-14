import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAnalyticsData } from './analyticsSlice';
import './DataAnalytics.css';

const DataAnalytics = () => {
  const dispatch = useDispatch();
  const { data, status } = useSelector(state => state.analytics);
  const [timeRange, setTimeRange] = useState('monthly');
  
  useEffect(() => {
    dispatch(fetchAnalyticsData(timeRange));
  }, [dispatch, timeRange]);

  // Données simulées pour les graphiques
  const chartData = {
    monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      emails: [120, 190, 150, 220, 180, 200],
      documents: [85, 120, 95, 150, 110, 130],
      calls: [50, 80, 60, 90, 70, 100]
    },
    quarterly: {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      emails: [560, 600, 580, 620],
      documents: [320, 380, 350, 400],
      calls: [240, 280, 260, 300]
    },
    yearly: {
      labels: ['2020', '2021', '2022', '2023'],
      emails: [2200, 2400, 2600, 2800],
      documents: [1400, 1600, 1700, 1900],
      calls: [1000, 1200, 1300, 1500]
    }
  };

  const currentData = chartData[timeRange] || chartData.monthly;

  // Statistiques principales
  const stats = [
    { 
      title: 'Emails', 
      value: data?.emails?.total || 1245, 
      change: '+12%', 
      icon: 'fas fa-envelope' 
    },
    { 
      title: 'Documents', 
      value: data?.documents?.total || 842, 
      change: '+8%', 
      icon: 'fas fa-file-alt' 
    },
    { 
      title: 'Appels', 
      value: data?.voicemails?.total || 567, 
      change: '+15%', 
      icon: 'fas fa-phone-alt' 
    },
    { 
      title: 'Utilisateurs', 
      value: data?.users?.active || 24, 
      change: '+5%', 
      icon: 'fas fa-users' 
    }
  ];

  return (
    <div className="analytics-dashboard">
      <div className="dashboard-header">
        <h2>DataAnalytics</h2>
        <div className="time-range-selector">
          <button 
            className={timeRange === 'monthly' ? 'active' : ''}
            onClick={() => setTimeRange('monthly')}
          >
            Mensuel
          </button>
          <button 
            className={timeRange === 'quarterly' ? 'active' : ''}
            onClick={() => setTimeRange('quarterly')}
          >
            Trimestriel
          </button>
          <button 
            className={timeRange === 'yearly' ? 'active' : ''}
            onClick={() => setTimeRange('yearly')}
          >
            Annuel
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">
              <i className={stat.icon}></i>
            </div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-change positive">{stat.change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h3>Activité des emails</h3>
          <div className="chart-placeholder">
            <div className="mock-chart">
              {currentData.emails.map((value, i) => (
                <div 
                  key={i} 
                  className="bar" 
                  style={{ height: `${value / 10}px` }}
                ></div>
              ))}
            </div>
            <div className="chart-labels">
              {currentData.labels.map(label => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Utilisation des documents</h3>
          <div className="chart-placeholder">
            <div className="mock-chart pie-chart">
              <div className="slice" style={{ '--value': 40 }}></div>
              <div className="slice" style={{ '--value': 25 }}></div>
              <div className="slice" style={{ '--value': 35 }}></div>
            </div>
            <div className="chart-legend">
              <div><span className="color-doc"></span> Créés</div>
              <div><span className="color-shared"></span> Partagés</div>
              <div><span className="color-edited"></span> Modifiés</div>
            </div>
          </div>
        </div>
      </div>

      <div className="user-activity">
        <h3>Activité récente des utilisateurs</h3>
        <table>
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Activité</th>
              <th>Heure</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div className="user-cell">
                  <div className="user-avatar">BR</div>
                  <div>Badraoui Roua</div>
                </div>
              </td>
              <td>A modifié le document "Rapport trimestriel"</td>
              <td>10:25</td>
            </tr>
            <tr>
              <td>
                <div className="user-cell">
                  <div className="user-avatar">JD</div>
                  <div>Jean Dupont</div>
                </div>
              </td>
              <td>A envoyé un email "Urgent: Rapport trimestriel"</td>
              <td>09:45</td>
            </tr>
            <tr>
              <td>
                <div className="user-cell">
                  <div className="user-avatar">MS</div>
                  <div>Marie Smith</div>
                </div>
              </td>
              <td>A enregistré un nouveau message vocal</td>
              <td>09:30</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataAnalytics;