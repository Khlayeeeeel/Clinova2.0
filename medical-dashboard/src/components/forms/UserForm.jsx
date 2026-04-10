import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const userSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    role: z.enum(['patient', 'nurse', 'doctor', 'admin']),
    password: z.string().min(6, 'Password must be at least 6 characters').optional().or(z.literal('')),
});

function UserForm({ onSubmit, initialData, loading }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(userSchema),
        defaultValues: initialData || {
            role: 'patient',
        },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="John Doe" {...register('name')} />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
                <Label>Email Address</Label>
                <Input type="email" placeholder="john@example.com" {...register('email')} />
                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
                <Label>Role</Label>
                <select
                    {...register('role')}
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    <option value="patient">Patient</option>
                    <option value="nurse">Nurse</option>
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>
                </select>
                {errors.role && <p className="text-xs text-red-500">{errors.role.message}</p>}
            </div>

            {!initialData && (
                <div className="space-y-2">
                    <Label>Password</Label>
                    <Input type="password" placeholder="******" {...register('password')} />
                    {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Saving...' : initialData ? 'Update User' : 'Create User'}
            </Button>
        </form>
    );
}

export default UserForm;
