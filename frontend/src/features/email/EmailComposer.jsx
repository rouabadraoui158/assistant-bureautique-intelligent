import React, { useState } from 'react';

const EmailComposer = ({ onClose }) => {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [attachments, setAttachments] = useState([]);

  const handleSend = () => {
    // Logique d'envoi d'email
    alert('Email envoyé avec succès!');
    onClose();
  };

  const handleAttachment = (e) => {
    const files = Array.from(e.target.files);
    setAttachments([...attachments, ...files]);
  };

  return (
    <div className="composer-modal">
      <div className="composer-content">
        <div className="composer-header">
          <h3>Nouveau message</h3>
          <div className="composer-actions">
            <button className="btn-minimize">
              <i className="fas fa-minus"></i>
            </button>
            <button className="btn-close" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
        
        <div className="composer-body">
          <div className="form-group">
            <input
              type="text"
              placeholder="À"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <input
              type="text"
              placeholder="Objet"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Écrivez votre message ici..."
            ></textarea>
          </div>
          
          {attachments.length > 0 && (
            <div className="attachments">
              <h4>Pièces jointes:</h4>
              <ul>
                {attachments.map((file, index) => (
                  <li key={index}>
                    <i className="fas fa-paperclip"></i> {file.name}
                    <button 
                      className="remove-attachment"
                      onClick={() => setAttachments(attachments.filter((_, i) => i !== index))}
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="composer-footer">
          <div className="composer-options">
            <label className="btn-attachment">
              <i className="fas fa-paperclip"></i>
              <input 
                type="file" 
                multiple 
                onChange={handleAttachment}
                style={{ display: 'none' }} 
              />
            </label>
            <button className="btn-option">
              <i className="fas fa-link"></i>
            </button>
          </div>
          
          <div className="composer-buttons">
            <button className="btn-discard" onClick={onClose}>
              Annuler
            </button>
            <button className="btn-send" onClick={handleSend}>
              Envoyer <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailComposer;