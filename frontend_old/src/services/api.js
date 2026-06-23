import axios from 'axios';

const API = axios.create({ baseURL: '/api', timeout: 120000 });

export const uploadDocument = (file, onProgress) => {
  const form = new FormData();
  form.append('file', file);
  return API.post('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: onProgress,
  });
};

export const askQuestion = (question, documentName) =>
  API.post('/chat', { question, documentName });

export const listDocuments = () => API.get('/documents');
