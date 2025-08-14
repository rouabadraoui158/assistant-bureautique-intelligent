import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunks pour les opérations asynchrones
export const fetchDocuments = createAsyncThunk(
  'document/fetchDocuments',
  async (_, { getState }) => {
    const { auth } = getState();
    const response = await axios.get('/api/document', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    return response.data;
  }
);

export const createDocument = createAsyncThunk(
  'document/createDocument',
  async (document, { getState }) => {
    const { auth } = getState();
    const response = await axios.post('/api/document', document, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    return response.data;
  }
);

export const updateDocument = createAsyncThunk(
  'document/updateDocument',
  async (document, { getState }) => {
    const { auth } = getState();
    const response = await axios.put(`/api/document/${document.id}`, document, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    return response.data;
  }
);

export const deleteDocument = createAsyncThunk(
  'document/deleteDocument',
  async (id, { getState }) => {
    const { auth } = getState();
    await axios.delete(`/api/document/${id}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    return id;
  }
);

const documentSlice = createSlice({
  name: 'document',
  initialState: {
    documents: [],
    selectedDocument: null,
    status: 'idle',
    error: null
  },
  reducers: {
    selectDocument: (state, action) => {
      state.selectedDocument = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchDocuments
      .addCase(fetchDocuments.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.documents = action.payload;
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // createDocument
      .addCase(createDocument.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createDocument.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.documents.push(action.payload);
        state.selectedDocument = action.payload;
      })
      .addCase(createDocument.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // updateDocument
      .addCase(updateDocument.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updateDocument.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const index = state.documents.findIndex(doc => doc.id === action.payload.id);
        if (index !== -1) {
          state.documents[index] = action.payload;
        }
        state.selectedDocument = action.payload;
      })
      .addCase(updateDocument.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // deleteDocument
      .addCase(deleteDocument.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.documents = state.documents.filter(doc => doc.id !== action.payload);
        state.selectedDocument = null;
      })
      .addCase(deleteDocument.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { selectDocument } = documentSlice.actions;

export default documentSlice.reducer;