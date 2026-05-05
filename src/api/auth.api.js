import axiosInstance from './axios';

export const authAPI = {
    // Center registration
    register: async (data) => {
        const response = await axiosInstance.post('/auth/register-center', data);
        return response.data;
    },

    // Login
    login: async (credentials) => {
        const response = await axiosInstance.post('/auth/login', credentials);
        return response.data;
    },

    // Get current user
    getCurrentUser: async () => {
        const response = await axiosInstance.get('/auth/me');
        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};
