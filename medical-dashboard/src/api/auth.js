import axios from './axios';

export const authAPI = {
    login: async (credentials) => {
        const response = await axios.post('/auth/login', credentials);
        return response.data;
    },

    logout: async () => {
        const response = await axios.post('/auth/logout');
        return response.data;
    },

    registerPatient: async (data) => {
        const response = await axios.post('/auth/register-patient', data, {
            headers: {
                'X-Device-Token': 'nurse-station-approved'
            },
            responseType: 'blob' // Important for PDF download
        });
        return response.data;
    },
};
