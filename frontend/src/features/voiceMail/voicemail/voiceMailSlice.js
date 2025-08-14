import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  voicemails: [],
  selectedVoicemail: null,
  status: 'idle',
};

const voicemailSlice = createSlice({
  name: 'voicemail',
  initialState,
  reducers: {
    fetchVoicemails: (state) => {
      // En production, on ferait une requête API ici
      state.status = 'succeeded';
    },
    addVoicemail: (state, action) => {
      state.voicemails.unshift(action.payload);
    },
    deleteVoicemail: (state, action) => {
      state.voicemails = state.voicemails.filter(vm => vm.id !== action.payload);
    },
    selectVoicemail: (state, action) => {
      state.selectedVoicemail = action.payload;
    },
  },
});

export const { 
  fetchVoicemails, 
  addVoicemail, 
  deleteVoicemail,
  selectVoicemail
} = voicemailSlice.actions;

export default voicemailSlice.reducer;