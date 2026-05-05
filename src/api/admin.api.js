import axiosInstance from './axios';

export const adminAPI = {
    // Get all centers (Super Admin only)
    getAllCenters: async () => {
        const response = await axiosInstance.get('/admin/centers');
        return response.data;
    },

    // Approve center
    approveCenter: async (centerId) => {
        const response = await axiosInstance.patch(`/admin/centers/${centerId}/approve`);
        return response.data;
    },

    // Reject center
    rejectCenter: async (centerId) => {
        const response = await axiosInstance.patch(`/admin/centers/${centerId}/reject`);
        return response.data;
    },

    // Deactivate center
    deactivateCenter: async (centerId) => {
        const response = await axiosInstance.patch(`/admin/centers/${centerId}/deactivate`);
        return response.data;
    },

    // Activate center
    activateCenter: async (centerId) => {
        const response = await axiosInstance.patch(`/admin/centers/${centerId}/activate`);
        return response.data;
    },

    // Get center details
    getCenterDetails: async (centerId) => {
        const response = await axiosInstance.get(`/admin/centers/${centerId}`);
        return response.data;
    },
};
