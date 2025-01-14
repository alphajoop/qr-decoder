import axios from 'axios';

const api = axios.create({
  baseURL: `${process.env.API_BASE_URL}`,
});

export const decodeQR = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/decode-qr/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response.data;
};
