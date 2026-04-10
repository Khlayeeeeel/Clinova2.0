import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useCreateVital } from '@/hooks/useVitals';
import { usePatients } from '@/hooks/usePatients';

const vitalSchema = z.object({
    patientId: z.string().min(1, 'Please select a patient'),
    temperature: z.string().regex(/^\d+(\.\d+)?$/, 'Must be a valid number'),
    systolic: z.string().min(1, 'Required'),
    diastolic: z.string().min(1, 'Required'),
    spo2: z.string().min(1, 'Required'),
    heartRate: z.string().min(1, 'Required'),
    notes: z.string().optional(),
});

function VitalSignForm({ onSuccess, defaultPatientId }) {
    const { data: patientsData } = usePatients();
    const createVital = useCreateVital();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(vitalSchema),
        defaultValues: {
            patientId: defaultPatientId?.toString() || '',
        },
    });

    const onSubmit = (data) => {
        createVital.mutate({
            ...data,
            patientId: parseInt(data.patientId),
            temperature: data.temperature,
            systolic: parseInt(data.systolic),
            diastolic: parseInt(data.diastolic),
            spo2: parseInt(data.spo2),
            heartRate: parseInt(data.heartRate),
        }, {
            onSuccess: () => {
                reset();
                onSuccess?.();
            }
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <Label>Patient</Label>
                <select
                    {...register('patientId')}
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    <option value="">Select a patient</option>
                    {patientsData?.patients.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.medicalId})</option>
                    ))}
                </select>
                {errors.patientId && <p className="text-xs text-red-500">{errors.patientId.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Temperature (°C)</Label>
                    <Input placeholder="36.5" {...register('temperature')} />
                    {errors.temperature && <p className="text-xs text-red-500">{errors.temperature.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label>SpO2 (%)</Label>
                    <Input placeholder="98" {...register('spo2')} />
                    {errors.spo2 && <p className="text-xs text-red-500">{errors.spo2.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Systolic BP (mmHg)</Label>
                    <Input placeholder="120" {...register('systolic')} />
                    {errors.systolic && <p className="text-xs text-red-500">{errors.systolic.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label>Diastolic BP (mmHg)</Label>
                    <Input placeholder="80" {...register('diastolic')} />
                    {errors.diastolic && <p className="text-xs text-red-500">{errors.diastolic.message}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <Label>Heart Rate (BPM)</Label>
                <Input placeholder="72" {...register('heartRate')} />
                {errors.heartRate && <p className="text-xs text-red-500">{errors.heartRate.message}</p>}
            </div>

            <div className="space-y-2">
                <Label>Notes</Label>
                <textarea
                    {...register('notes')}
                    className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Any observations..."
                />
            </div>

            <Button type="submit" className="w-full" disabled={createVital.isPending}>
                {createVital.isPending ? 'Saving...' : 'Record Vitals'}
            </Button>
        </form>
    );
}

export default VitalSignForm;
