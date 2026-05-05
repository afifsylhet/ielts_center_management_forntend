import axiosInstance from './axios';

export const invoiceAPI = {
    // Get all invoices
    getAllInvoices: async () => {
        const response = await axiosInstance.get('/invoices');
        return response.data;
    },

    // Get invoice by ID
    getInvoiceById: async (id) => {
        const response = await axiosInstance.get(`/invoices/${id}`);
        return response.data;
    },

    // Create invoice
    createInvoice: async (data) => {
        const response = await axiosInstance.post('/invoices', data);
        return response.data;
    },

    // Update invoice
    updateInvoice: async (id, data) => {
        const response = await axiosInstance.patch(`/invoices/${id}`, data);
        return response.data;
    },

    // Delete invoice
    deleteInvoice: async (id) => {
        const response = await axiosInstance.delete(`/invoices/${id}`);
        return response.data;
    },

    // Get invoices by student
    getInvoicesByStudent: async (studentId) => {
        const response = await axiosInstance.get(`/invoices/student/${studentId}`);
        return response.data;
    },
};
