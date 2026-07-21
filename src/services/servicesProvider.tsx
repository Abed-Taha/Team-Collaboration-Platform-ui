import axios from 'axios';



const api = axios.create({
    baseURL: `http://${import.meta.env.VITE_API_URL}:${import.meta.env.VITE_API_PORT}/api`,
    withCredentials: true,
});

export const getCSRFToken = () => api.get('/csrf-cookie');


export default api;