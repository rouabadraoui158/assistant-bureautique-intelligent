import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunks
export const fetchEmails = createAsyncThunk(
  'email/fetchEmails',
  async (_, { getState }) => {
    const { auth } = getState();
    const response = await axios.get('/api/email', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    return response.data;
  }
);

const emailSlice = createSlice({
  name: 'email',
  initialState: {
    emails: [],
    selectedEmail: null,
    status: 'idle',
    error: null
  },
  reducers: {
    // Ajoutez ces reducers manquants
    selectEmail: (state, action) => {
      state.selectedEmail = action.payload;
    },
    deleteEmail: (state, action) => {
      state.emails = state.emails.filter(email => email.id !== action.payload);
    },
    markAsRead: (state, action) => {
      const email = state.emails.find(e => e.id === action.payload);
      if (email) {
        email.read = true;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmails.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchEmails.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.emails = action.payload;
      })
      .addCase(fetchEmails.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

// Exportez explicitement les actions
export const { selectEmail, deleteEmail, markAsRead } = emailSlice.actions;

export default emailSlice.reducer;