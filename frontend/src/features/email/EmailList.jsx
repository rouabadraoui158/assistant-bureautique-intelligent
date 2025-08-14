import React from 'react';

const EmailList = ({ emails, onSelect, onDelete, selectedId }) => {
  return (
    <div className="email-list">
      <div className="email-list-header">
        <input 
          type="text" 
          placeholder="Rechercher des emails..." 
          className="search-input" 
        />
        <button className="btn-refresh">
          <i className="fas fa-sync-alt"></i>
        </button>
      </div>
      
      <ul>
        {emails.map(email => (
          <li 
            key={email.id} 
            className={`email-item ${email.read ? '' : 'unread'} ${selectedId === email.id ? 'selected' : ''}`}
            onClick={() => onSelect(email)}
          >
            <div className="email-checkbox">
              <input 
                type="checkbox" 
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <div className="email-sender">
              {email.sender}
            </div>
            <div className="email-content">
              <div className="email-subject">
                {email.subject}
                {!email.read && <span className="unread-dot"></span>}
              </div>
              <div className="email-preview">
                {email.body.substring(0, 100)}...
              </div>
            </div>
            <div className="email-meta">
              <div className="email-date">
                {email.date}
              </div>
              <button 
                className="btn-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(email.id);
                }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmailList;