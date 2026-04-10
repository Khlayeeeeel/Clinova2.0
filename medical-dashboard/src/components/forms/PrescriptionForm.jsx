import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const prescriptionSchema = z.object({
    medicationName: z.string().min(1, 'Medication name is required'),
    dosage: z.string().min(1, 'Dosage is required'),
    frequency: z.string().min(1, 'Frequency is required'),
    duration: z.string().min(1, 'Duration is required'),
    notes: z.string().optional(),
});

function PrescriptionForm({ onSubmit, loading }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(prescriptionSchema),
    });

    const handleFormSubmit = (data) => {
        onSubmit(data);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label>Medication Name</Label>
                <Input placeholder="e.g. Amoxicillin" {...register('medicationName')} />
                {errors.medicationName && <p className="text-xs text-red-500">{errors.medicationName.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Dosage</Label>
                    <Input placeholder="e.g. 500mg" {...register('dosage')} />
                    {errors.dosage && <p className="text-xs text-red-500">{errors.dosage.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label>Frequency</Label>
                    <Input placeholder="e.g. Twice daily" {...register('frequency')} />
                    {errors.frequency && <p className="text-xs text-red-500">{errors.frequency.message}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <Label>Duration (Days)</Label>
                <Input placeholder="e.g. 7" {...register('duration')} />
                {errors.duration && <p className="text-xs text-red-500">{errors.duration.message}</p>}
            </div>

            <div className="space-y-2">
                <Label>Additional Instructions</Label>
                <textarea
                    {...register('notes')}
                    className="flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Take with food..."
                />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Creating...' : 'Issue Prescription'}
            </Button>
        </form>
    );
}

export default PrescriptionForm;
