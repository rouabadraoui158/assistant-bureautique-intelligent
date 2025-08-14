import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchVoicemails, 
  addVoicemail, 
  deleteVoicemail,
  selectVoicemail
} from './voicemail/voiceMailSlice';
import './VoiceMail.css';

const VoiceMail = () => {
  const dispatch = useDispatch();
  const { voicemails, selectedVoicemail } = useSelector(state => state.voicemail);
  const [recording, setRecording] = useState(false);
  const [caller, setCaller] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    dispatch(fetchVoicemails());
  }, [dispatch]);

  const handleStartRecording = () => {
    setRecording(true);
    // Simulation d'enregistrement
  };

  const handleStopRecording = () => {
    setRecording(false);
    if (caller.trim() !== '') {
      const newVoicemail = {
        id: Date.now(),
        caller,
        date: new Date().toLocaleDateString('fr-FR', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        duration: Math.floor(Math.random() * 60) + 10, // Durée aléatoire entre 10 et 70s
        transcript: "Ceci est une transcription simulée du message vocal. Le système de reconnaissance vocale a converti le message audio en texte.",
      };
      dispatch(addVoicemail(newVoicemail));
      setCaller('');
    }
  };

  const handleDeleteVoicemail = (id) => {
    dispatch(deleteVoicemail(id));
    if (selectedVoicemail?.id === id) {
      dispatch(selectVoicemail(null));
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    // Simulation de lecture
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 1;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setIsPlaying(false);
      }
    }, (selectedVoicemail?.duration || 30) * 10);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div className="voicemail">
      <div className="voicemail-header">
        <h2>Messagerie vocale</h2>
      </div>

      <div className="voicemail-container">
        <div className="voicemail-list">
          <h3>Messages vocaux ({voicemails.length})</h3>
          <ul>
            {voicemails.map(vm => (
              <li 
                key={vm.id} 
                className={selectedVoicemail?.id === vm.id ? 'active' : ''}
                onClick={() => {
                  dispatch(selectVoicemail(vm));
                  setProgress(0);
                  setIsPlaying(false);
                }}
              >
                <i className="fas fa-microphone-alt"></i>
                <div className="vm-info">
                  <div className="vm-caller">{vm.caller}</div>
                  <div className="vm-date">{vm.date} • {vm.duration}s</div>
                </div>
                <button 
                  className="btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteVoicemail(vm.id);
                  }}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="voicemail-player">
          {selectedVoicemail ? (
            <div className="voicemail-detail">
              <div className="vm-header">
                <h3>{selectedVoicemail.caller}</h3>
                <div className="vm-meta">
                  <div className="vm-date">{selectedVoicemail.date}</div>
                  <div className="vm-duration">{selectedVoicemail.duration} secondes</div>
                </div>
              </div>
              <div className="audio-player">
                <div className="progress-bar">
                  <div 
                    className="progress" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="player-controls">
                  {!isPlaying ? (
                    <button className="btn-play" onClick={handlePlay}>
                      <i className="fas fa-play"></i>
                    </button>
                  ) : (
                    <button className="btn-pause" onClick={handlePause}>
                      <i className="fas fa-pause"></i>
                    </button>
                  )}
                  <button className="btn-stop" onClick={handleStop}>
                    <i className="fas fa-stop"></i>
                  </button>
                </div>
              </div>
              <div className="transcription">
                <h4>Transcription:</h4>
                <p>{selectedVoicemail.transcript}</p>
              </div>
            </div>
          ) : (
            <div className="no-voicemail-selected">
              <i className="fas fa-microphone-alt"></i>
              <p>Sélectionnez un message vocal pour l'écouter</p>
            </div>
          )}
        </div>
      </div>

      <div className="voicemail-recorder">
        <h3>Enregistrer un nouveau message</h3>
        <div className="recorder-controls">
          <input
            type="text"
            placeholder="Nom de l'appelant"
            value={caller}
            onChange={(e) => setCaller(e.target.value)}
            disabled={recording}
          />
          {recording ? (
            <button className="btn-stop-recording" onClick={handleStopRecording}>
              <i className="fas fa-stop"></i> Arrêter l'enregistrement
            </button>
          ) : (
            <button 
              className="btn-start-recording" 
              onClick={handleStartRecording} 
              disabled={caller.trim() === ''}
            >
              <i className="fas fa-record-vinyl"></i> Commencer l'enregistrement
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceMail;