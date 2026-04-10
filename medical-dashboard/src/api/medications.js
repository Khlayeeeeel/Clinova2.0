import axios from './axios';

export const medicationsAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/medications', { params });
        return response.data;
    },

    getByPatientId: async (patientId) => {
        const response = await axios.get('/medications', { params: { patient_id: patientId } });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/medications/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/medications', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/medications/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/medications/${id}`);
        return response.data;
    },
};
