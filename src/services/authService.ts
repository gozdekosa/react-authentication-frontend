import axios from "axios";

const API_URL = 'http://127.0.0.1:8000/api';

export const register = (data: any) => axios.post(`${API_URL}/register`, data);
export const login = (data: any) => axios.post(`${API_URL}/login`, data);
export const profile = (data: any, token: string) => axios.post(`${API_URL}/profile`, data, {
    headers: {
        'Authorization': `Bearer ${token}`
    }
});