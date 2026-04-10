import axios from './axios';

export const appointmentsAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/appointments', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/appointments/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/appointments', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/appointments/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/appointments/${id}`);
        return response.data;
    },
};
