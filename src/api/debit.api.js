import axiosInstance from './axios';

export const debitAPI = {
    // Get all debits
    getAllDebits: async (filters = {}) => {
        const response = await axiosInstance.get('/debits', { params: filters });
        return response.data;
    },

    // Get debit by ID
    getDebitById: async (id) => {
        const response = await axiosInstance.get(`/debits/${id}`);
        return response.data;
    },

    // Create debit
    createDebit: async (data) => {
        const response = await axiosInstance.post('/debits', data);
        return response.data;
    },

    // Update debit
    updateDebit: async (id, data) => {
        const response = await axiosInstance.patch(`/debits/${id}`, data);
        return response.data;
    },

    // Delete debit
    deleteDebit: async (id) => {
        const response = await axiosInstance.delete(`/debits/${id}`);
        return response.data;
    },

    // Get debits by month
    getDebitsByMonth: async (month, year) => {
        const response = await axiosInstance.get('/debits/month', {
            params: { month, year },
        });
        return response.data;
    },
};
