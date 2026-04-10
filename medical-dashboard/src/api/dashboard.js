import axios from './axios';

export const dashboardAPI = {
    getStatistics: async (params = {}) => {
        const response = await axios.get('/dashboard/statistics', { params });
        return response.data;
    },
};
