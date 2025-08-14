import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../components/auth/authSlice'; 
import emailReducer from '../features/email/emailHubSlice';
import documentReducer from '../features/documentEditor/documentSlice';
import voicemailReducer from '../features/voiceMail/voicemail/voiceMailSlice';
import analyticsReducer from '../features/dataAnalytics/dataAnalyticsSlice';

export default configureStore({
  reducer: {
    auth: authReducer,
    email: emailReducer,
    document: documentReducer,
    voicemail: voicemailReducer,
    analytics: analyticsReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      // Ignore these field paths in all actions
      ignoredActionPaths: ['payload.config', 'payload.request', 'error', 'meta.arg'],
      // Ignore these paths in the state
      ignoredPaths: ['items.dates'],
    },
  }),
});