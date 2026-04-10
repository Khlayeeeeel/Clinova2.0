import axios from './axios';

export const reportsAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/reports', { params });
        return response.data;
    },

    getByPatientId: async (patientId) => {
        const response = await axios.get('/reports', { params: { patient_id: patientId } });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/reports/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/reports', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/reports/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/reports/${id}`);
        return response.data;
    },
};
