import axiosInstance from './axios';

export const studentAPI = {
    // Get all students
    getAllStudents: async () => {
        const response = await axiosInstance.get('/students');
        return response.data;
    },

    // Get student by ID
    getStudentById: async (id) => {
        const response = await axiosInstance.get(`/students/${id}`);
        return response.data;
    },

    // Create student
    createStudent: async (data) => {
        const response = await axiosInstance.post('/students', data);
        return response.data;
    },

    // Update student
    updateStudent: async (id, data) => {
        const response = await axiosInstance.patch(`/students/${id}`, data);
        return response.data;
    },

    // Delete student
    deleteStudent: async (id) => {
        const response = await axiosInstance.delete(`/students/${id}`);
        return response.data;
    },

    // Update student status
    updateStudentStatus: async (id, status) => {
        const response = await axiosInstance.patch(`/students/${id}/status`, { status });
        return response.data;
    },

    // Get student payment summary
    getPaymentSummary: async (id) => {
        const response = await axiosInstance.get(`/students/${id}/payment-summary`);
        return response.data;
    },
};
