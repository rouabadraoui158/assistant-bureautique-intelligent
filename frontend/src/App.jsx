import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from "./store/store";
import Topbar from './components/layout/Topbar';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import Dashboard from './features/dashboard/Dashboard';
import EmailHub from './features/email/EmailHub';
import DocumentEditor from './features/documentEditor/DocumentEditor';
import VoiceMail from './features/voicemail/VoiceMail';
import DataAnalytics from './features/dataAnalytics/DataAnalytics';
import Auth from './components/auth/Auth';
import './App.css';

function App() {
  // Vérifier si l'utilisateur est connecté
  const isAuthenticated = Boolean(localStorage.getItem('token'));

  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          {isAuthenticated && <Topbar />}
          <div className="main-container">
            {isAuthenticated && <Sidebar />}
            <MainContent>
              <Routes>
                {/* <Route 
                  path="/login" 
                  element={!isAuthenticated ? <Auth /> : <Navigate to="/" />} 
                /> */}
                <Route 
                  path="/login" 
                  element={ <Auth /> } 
                />
                <Route 
                  path="/dashboard" 
                  element={ <Dashboard />} 
                />
                {/* <Route 
                  path="/email" 
                  element={isAuthenticated ? <EmailHub /> : <Navigate to="/login" />} 
                /> */}
                 <Route 
                  path="/email" 
                  element={ <EmailHub />} 
                />
{/* 
                <Route 
                  path="/documents" 
                  element={isAuthenticated ? <DocumentEditor /> : <Navigate to="/login" />} 
                /> */}
                
                <Route 
                  path="/documents" 
                  element={<DocumentEditor />} 
                />
                {/* <Route 
                  path="/voicemail" 
                  element={isAuthenticated ? <VoiceMail /> : <Navigate to="/login" />} 
                /> */}
                <Route 
                  path="/voicemail" 
                  element={<VoiceMail />}
                />
                {/* <Route 
                  path="/analytics" 
                  element={isAuthenticated ? <DataAnalytics /> : <Navigate to="/login" />} 
                /> */}
                <Route 
                  path="/analytics" 
                  element={<DataAnalytics />}
                />
                {/* <Route 
                  path="*" 
                  element={<Navigate to={isAuthenticated ? "/" : "/login"} />} 
                /> */}
                <Route 
                  path="*" 
                  element={<Navigate to="/dashboard" />}
                />
              </Routes>
            </MainContent>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;