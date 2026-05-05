import api from './axios';

/**
 * Reports API
 * Handles all report generation API calls
 */

export const reportsAPI = {
    // Generate Student Admission Report
    getStudentAdmissionReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/student-admission', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Course-wise Student Report
    getCourseWiseStudentReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/course-wise-students', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Staff and Teacher List Report
    getStaffTeacherListReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/staff-teacher-list', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Financial Report
    getFinancialReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/financial', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Profit and Loss Report
    getProfitLossReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/profit-loss', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Student Status Report
    getStudentStatusReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/student-status', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Active Students Report
    getActiveStudentsReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/active-students', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    },

    // Generate Dropout Students Report
    getDropoutStudentsReport: async (filters = {}) => {
        try {
            const response = await api.post('/reports/dropout-students', filters);
            return response.data;
        } catch (error) {
            throw error.response?.data || error;
        }
    }
};
