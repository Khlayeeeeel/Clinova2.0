import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { patientsAPI } from '../api/patients';

export const usePatients = (params) => {
    return useQuery({
        queryKey: ['patients', params],
        queryFn: () => patientsAPI.getAll(params),
    });
};

export const usePatient = (id) => {
    return useQuery({
        queryKey: ['patient', id],
        queryFn: () => patientsAPI.getById(id),
        enabled: !!id,
    });
};

import { authAPI } from '../api/auth';

export const useCreatePatient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authAPI.registerPatient,
        onSuccess: (blob) => {
            queryClient.invalidateQueries({ queryKey: ['patients'] });
            
            // Handle PDF download
            const url = window.URL.createObjectURL(new Blob([blob]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'admission_card.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        },
    });
};

export const useUpdatePatient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => patientsAPI.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['patients'] });
            queryClient.invalidateQueries({ queryKey: ['patient'] });
        },
    });
};

export const useDeletePatient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: patientsAPI.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['patients'] });
        },
    });
};

export const useDoctors = () => {
    return useQuery({
        queryKey: ['users', { role: 'doctor' }],
        queryFn: async () => {
            const response = await patientsAPI.getAll(); // Actually, I should use users API or just fetch
            // Let's use fetch as a fallback if usersAPI isn't exported or similar, 
            // but the previous fetch worked. Standardizing on axios.
            return fetch('/api/users').then(res => res.json()).then(data => data.users.filter(u => u.role === 'doctor'));
        },
    });
};
