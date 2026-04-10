import axios from './axios';

export const vitalsAPI = {
    getByPatientId: async (patientId) => {
        // Change from /vitals/{patientId} to query params for FastAPI REST standards
        const response = await axios.get('/vitals', { params: { patient_id: patientId } });
        return response.data;
    },

    getById: async (id) => {
        const response = await axios.get(`/vitals/${id}`);
        return response.data;
    },

    create: async (data) => {
        const response = await axios.post('/vitals', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await axios.put(`/vitals/${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await axios.delete(`/vitals/${id}`);
        return response.data;
    },
};
