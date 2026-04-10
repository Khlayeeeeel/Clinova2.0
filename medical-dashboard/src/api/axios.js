import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests if available
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth-storage');
    if (token) {
        try {
            const authData = JSON.parse(token);
            if (authData.state?.token) {
                // Ensure proper Bearer token format for FastAPI
                const tokenStr = authData.state.token;
                config.headers.Authorization = tokenStr.startsWith('Bearer ') 
                    ? tokenStr 
                    : `Bearer ${tokenStr}`;
            }
        } catch (e) {
            console.error('Failed to parse auth token', e);
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Add response interceptor for unified error handling
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle common global errors like 401 Unauthorized
        if (error.response) {
            if (error.response.status === 401) {
                // Implement your unauthorized logic here (e.g. redirecting to login, logging out)
                console.warn('Unauthorized access, redirecting to login...');
                // localStorage.removeItem('auth-storage');
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
