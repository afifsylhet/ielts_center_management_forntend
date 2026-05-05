import axiosInstance from './axios';

export const courseAPI = {
    // Get all courses
    getAllCourses: async (params = {}) => {
        const response = await axiosInstance.get('/courses', { params });
        return response.data;
    },

    // Get active courses (for dropdowns)
    getActiveCourses: async () => {
        const response = await axiosInstance.get('/courses/active');
        return response.data;
    },

    // Get course by ID
    getCourseById: async (id) => {
        const response = await axiosInstance.get(`/courses/${id}`);
        return response.data;
    },

    // Create course
    createCourse: async (data) => {
        const response = await axiosInstance.post('/courses', data);
        return response.data;
    },

    // Update course
    updateCourse: async (id, data) => {
        const response = await axiosInstance.put(`/courses/${id}`, data);
        return response.data;
    },

    // Delete course
    deleteCourse: async (id) => {
        const response = await axiosInstance.delete(`/courses/${id}`);
        return response.data;
    }
};
