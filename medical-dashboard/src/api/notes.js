import axios from './axios';

export const notesAPI = {
    getAll: async (params = {}) => {
        const response = await axios.get('/notes', { params });
        return response.data;
    },

    getByPatientId: async (patientId) => {
        const response = await axios.get('/notes', { params: { patient_id: patientId } });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/notes/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/notes', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/notes/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/notes/${id}`);
        return response.data;
    },
};
