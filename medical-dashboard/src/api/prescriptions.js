import axios from './axios';

export const prescriptionsAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/prescriptions', { params });
        return response.data;
    },

    getByPatientId: async (patientId) => {
        const response = await axios.get('/prescriptions', { params: { patient_id: patientId } });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/prescriptions/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/prescriptions', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/prescriptions/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/prescriptions/${id}`);
        return response.data;
    },
};
