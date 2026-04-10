import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vitalsAPI } from '../api/vitals';
import { medicationsAPI } from '../api/medications';
import { reportsAPI } from '../api/reports';

export const useVitals = (patientId) => {
    return useQuery({
        queryKey: ['vitals', patientId],
        queryFn: () => vitalsAPI.getByPatientId(patientId),
        enabled: !!patientId,
    });
};

export const useCreateVital = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: vitalsAPI.create,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['vitals', data.vital.patientId] });
        },
    });
};

export const useMedications = (patientId) => {
    return useQuery({
        queryKey: ['medications', patientId],
        queryFn: () => medicationsAPI.getByPatientId(patientId),
        enabled: !!patientId,
    });
};

export const useReports = (patientId) => {
    return useQuery({
        queryKey: ['reports', patientId],
        queryFn: () => reportsAPI.getByPatientId(patientId),
        enabled: !!patientId,
    });
};
