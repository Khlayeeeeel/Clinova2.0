import axios from './axios';

export const patientsAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/patients', { params });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/patients/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/patients', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/patients/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/patients/${id}`);
        return response.data;
    },
};
