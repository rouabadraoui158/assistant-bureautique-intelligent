import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchDocuments, 
  createDocument, 
  updateDocument, 
  deleteDocument,
  selectDocument
} from './documentSlice';
import './DocumentEditor.css';

const DocumentEditor = () => {
  const dispatch = useDispatch();
  const { documents, selectedDocument, status, error } = useSelector(state => state.document);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [lastModified, setLastModified] = useState('');

  useEffect(() => {
    dispatch(fetchDocuments());
  }, [dispatch]);

  useEffect(() => {
    if (selectedDocument) {
      setTitle(selectedDocument.title);
      setContent(selectedDocument.content);
      setLastModified(new Date(selectedDocument.last_modified).toLocaleString());
    } else {
      setTitle('');
      setContent('');
      setLastModified('');
    }
  }, [selectedDocument]);

  const handleCreate = () => {
    if (title.trim() === '') return;
    dispatch(createDocument({ title, content }));
  };

  const handleUpdate = () => {
    if (!selectedDocument) return;
    dispatch(updateDocument({ 
      id: selectedDocument.id, 
      title, 
      content 
    }));
  };

  const handleDelete = () => {
    if (!selectedDocument) return;
    dispatch(deleteDocument(selectedDocument.id));
  };

  return (
    <div className="document-editor">
      <div className="document-header">
        <h2>Éditeur de documents</h2>
        <button 
          className="btn-new"
          onClick={() => dispatch(selectDocument(null))}
        >
          <i className="fas fa-file"></i> Nouveau document
        </button>
      </div>

      <div className="document-container">
        <div className="document-list">
          <h3>Mes documents ({documents.length})</h3>
          <ul>
            {documents.map(doc => (
              <li 
                key={doc.id}
                className={selectedDocument?.id === doc.id ? 'active' : ''}
                onClick={() => dispatch(selectDocument(doc))}
              >
                <i className="fas fa-file-alt"></i>
                <div className="doc-info">
                  <div className="doc-title">{doc.title}</div>
                  <div className="doc-date">
                    Modifié le {new Date(doc.last_modified).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="document-editor-content">
          <input
            type="text"
            placeholder="Titre du document"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="document-title-input"
          />
          
          {lastModified && (
            <div className="last-modified">
              Dernière modification: {lastModified}
            </div>
          )}
          
          <textarea
            placeholder="Commencez à écrire votre document ici..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="document-textarea"
          ></textarea>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="document-actions">
            {selectedDocument ? (
              <>
                <button 
                  className="btn-save"
                  onClick={handleUpdate}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Enregistrement...' : 'Enregistrer'}
                </button>
                <button 
                  className="btn-delete"
                  onClick={handleDelete}
                  disabled={status === 'loading'}
                >
                  Supprimer
                </button>
              </>
            ) : (
              <button 
                className="btn-create"
                onClick={handleCreate}
                disabled={status === 'loading' || title.trim() === ''}
              >
                {status === 'loading' ? 'Création...' : 'Créer le document'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentEditor;