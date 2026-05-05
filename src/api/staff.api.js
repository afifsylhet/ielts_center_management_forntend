import api from './axios';

/**
 * Staff API
 * Handles all staff-related API calls
 */

export const staffAPI = {
    // Create a new staff member
    createStaff: async (staffData) => {
        try {
            const response = await api.post('/staff', staffData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get all staff with optional filters
    getAllStaff: async (params = {}) => {
        try {
            const response = await api.get('/staff', { params });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get a single staff member by ID
    getStaffById: async (id) => {
        try {
            const response = await api.get(`/staff/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Update staff information
    updateStaff: async (id, updateData) => {
        try {
            const response = await api.patch(`/staff/${id}`, updateData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Delete a staff member
    deleteStaff: async (id) => {
        try {
            const response = await api.delete(`/staff/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }
};
