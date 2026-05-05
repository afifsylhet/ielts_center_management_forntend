import api from './axios';

/**
 * Teacher API
 * Handles all teacher-related API calls
 */

export const teacherAPI = {
    // Create a new teacher
    createTeacher: async (teacherData) => {
        try {
            const response = await api.post('/teachers', teacherData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get all teachers with optional filters
    getAllTeachers: async (params = {}) => {
        try {
            const response = await api.get('/teachers', { params });
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Get a single teacher by ID
    getTeacherById: async (id) => {
        try {
            const response = await api.get(`/teachers/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Update teacher information
    updateTeacher: async (id, updateData) => {
        try {
            const response = await api.patch(`/teachers/${id}`, updateData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Delete a teacher
    deleteTeacher: async (id) => {
        try {
            const response = await api.delete(`/teachers/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }
};
