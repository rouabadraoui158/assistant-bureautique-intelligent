import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchEmails, 
  selectEmail, 
  deleteEmail, 
  markAsRead 
} from './emailHubSlice'; 
import EmailList from './EmailList';
import EmailComposer from './EmailComposer';
import './EmailHub.css';

const EmailHub = () => {
  const dispatch = useDispatch();
  const { emails, selectedEmail } = useSelector(state => state.email);
  const [composeOpen, setComposeOpen] = useState(false);
  
  useEffect(() => {
    dispatch(fetchEmails());
  }, [dispatch]);

  const handleSelectEmail = (email) => {
    dispatch(selectEmail(email));
    if (!email.read) {
      dispatch(markAsRead(email.id));
    }
  };

  const handleDeleteEmail = (emailId) => {
    dispatch(deleteEmail(emailId));
  };

  const folders = [
    { id: 'inbox', name: 'Boîte de réception', count: emails.filter(e => e.folder === 'inbox').length },
    { id: 'sent', name: 'Envoyés', count: emails.filter(e => e.folder === 'sent').length },
    { id: 'drafts', name: 'Brouillons', count: emails.filter(e => e.folder === 'drafts').length },
    { id: 'trash', name: 'Corbeille', count: emails.filter(e => e.folder === 'trash').length },
  ];

  const [activeFolder, setActiveFolder] = useState('inbox');

  const filteredEmails = emails.filter(email => email.folder === activeFolder);

  return (
    <div className="email-hub">
      <div className="email-header">
        <h2>EmailHub</h2>
        <button 
          className="compose-button"
          onClick={() => setComposeOpen(true)}
        >
          <i className="fas fa-plus"></i> Nouvel email
        </button>
      </div>

      <div className="email-container">
        <div className="email-folders">
          {folders.map(folder => (
            <div 
              key={folder.id}
              className={`folder-item ${activeFolder === folder.id ? 'active' : ''}`}
              onClick={() => setActiveFolder(folder.id)}
            >
              <span className="folder-name">{folder.name}</span>
              {folder.count > 0 && (
                <span className="folder-count">{folder.count}</span>
              )}
            </div>
          ))}
        </div>

        <div className="email-list-container">
          <EmailList 
            emails={filteredEmails} 
            onSelect={handleSelectEmail}
            onDelete={handleDeleteEmail}
            selectedId={selectedEmail?.id}
          />
        </div>

        <div className="email-preview">
          {selectedEmail ? (
            <div className="email-detail">
              <div className="email-header">
                <h3>{selectedEmail.subject}</h3>
                <div className="email-meta">
                  <div className="sender">De: {selectedEmail.sender}</div>
                  <div className="date">{selectedEmail.date}</div>
                </div>
              </div>
              <div className="email-body">
                <p>{selectedEmail.body}</p>
              </div>
              <div className="email-actions">
                <button className="btn-reply">
                  <i className="fas fa-reply"></i> Répondre
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => handleDeleteEmail(selectedEmail.id)}
                >
                  <i className="fas fa-trash"></i> Supprimer
                </button>
              </div>
            </div>
          ) : (
            <div className="no-email-selected">
              <i className="fas fa-envelope-open-text"></i>
              <p>Sélectionnez un email pour le lire</p>
            </div>
          )}
        </div>
      </div>

      {composeOpen && (
        <EmailComposer onClose={() => setComposeOpen(false)} />
      )}
    </div>
  );
};

export default EmailHub;