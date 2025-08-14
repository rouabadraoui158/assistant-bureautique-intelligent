import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser, clearError } from '../../components/auth/authSlice';
import './Auth.css';

const Auth = () => {
  const dispatch = useDispatch();
  const { status, error } = useSelector(state => state.auth);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    dispatch(clearError());
    setFormErrors({});
  }, [isLogin, dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.username) errors.username = "Username is required";
    if (!formData.password) errors.password = "Password is required";
    
    if (!isLogin) {
      if (!formData.email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Invalid email format";
      }
      
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (isLogin) {
      dispatch(loginUser({
        username: formData.username,
        password: formData.password
      }));
    } else {
      dispatch(registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password
      }));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? 'Connexion' : 'Inscription'}</h2>
        
        {error && <div className="error-message">{error.message || "An error occurred"}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom d'utilisateur</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className={formErrors.username ? 'error' : ''}
            />
            {formErrors.username && <div className="field-error">{formErrors.username}</div>}
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={formErrors.email ? 'error' : ''}
              />
              {formErrors.email && <div className="field-error">{formErrors.email}</div>}
            </div>
          )}
          
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
              className={formErrors.password ? 'error' : ''}
            />
            {formErrors.password && <div className="field-error">{formErrors.password}</div>}
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <label>Confirmer le mot de passe</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength="6"
                className={formErrors.confirmPassword ? 'error' : ''}
              />
              {formErrors.confirmPassword && (
                <div className="field-error">{formErrors.confirmPassword}</div>
              )}
            </div>
          )}
          
          <button 
            type="submit" 
            className="auth-button"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Chargement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
          </button>
        </form>
        
        <div className="auth-switch">
          <p>
            {isLogin 
              ? "Vous n'avez pas de compte ? " 
              : "Vous avez déjà un compte ? "}
            <button 
              type="button" 
              onClick={() => {
                setIsLogin(!isLogin);
                dispatch(clearError());
                setFormData({
                  username: '',
                  email: '',
                  password: '',
                  confirmPassword: ''
                });
                setFormErrors({});
              }}
              className="switch-button"
            >
              {isLogin ? 'Créer un compte' : 'Se connecter'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;