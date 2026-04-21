import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authAPI } from '@/api/auth';
import { useAuthStore } from '@/stores/authStore';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

const loginSchema = z.object({
    medical_id: z.string().min(8, 'Medical ID must be at least 8 characters'),
    password: z.string().min(1, 'Password is required'),
});

function LoginForm({ onSuccess }) {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const login = useAuthStore((state) => state.login);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.login(data);
            
            // Backend returns a flat object, frontend expects a user object
            const user = {
                role: response.role,
                medical_id: response.medical_id,
                name: response.name,
                ...response.user // Fallback for MSW mocks
            };
            
            login(user, response.access_token || response.token);
            onSuccess?.();
        } catch (err) {
            setError(err.response?.data?.detail || err.response?.data?.error || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="medical_id">Medical ID</Label>
                    <Input
                        id="medical_id"
                        type="text"
                        placeholder="Enter your Medical ID"
                        {...register('medical_id')}
                    />
                    {errors.medical_id && (
                        <p className="text-sm text-red-600">{errors.medical_id.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        {...register('password')}
                    />
                    {errors.password && (
                        <p className="text-sm text-red-600">{errors.password.message}</p>
                    )}
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                        {error}
                    </div>
                )}

                <button type="submit" className="uiverse-btn w-full mt-2" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
            </form>
        </div>
    );
}
export default LoginForm;
