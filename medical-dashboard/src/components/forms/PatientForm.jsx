import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useCreatePatient, useDoctors } from '@/hooks/usePatients';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { useEffect, useMemo } from 'react';

const patientSchema = z.object({
    first_name: z.string().min(2, '2-50 characters').max(50, '2-50 characters'),
    last_name: z.string().min(2, '2-50 characters').max(50, '2-50 characters'),
    dob: z.string().refine((val) => {
        const date = new Date(val);
        return date < new Date() && date.getFullYear() > 1900;
    }, 'Invalid birth date'),
    gender: z.enum(['male', 'female', 'other']),
    phone: z.string().min(10, '10-15 characters').max(15, '10-15 characters'),
    email: z.string().email('Invalid email address'),
    address: z.string().min(10, '10-200 characters').max(200, '10-200 characters'),
    blood_type: z.string().min(1, 'Required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    allergies: z.string().optional(),
    medicalHistory: z.string().max(500, 'Max 500 chars').optional(),
    currentMedications: z.string().max(500, 'Max 500 chars').optional(),
    assignedDoctorId: z.string().min(1, 'Please select a doctor'),
    // initial vitals (optional)
    temperature: z.string().optional(),
    systolic: z.string().optional(),
    diastolic: z.string().optional(),
    spo2: z.string().optional(),
    heartRate: z.string().optional(),
    weight: z.string().optional(),
    height: z.string().optional(),
});

function PatientForm({ onSuccess }) {
    const { user } = useAuth();
    const { data: doctorsData } = useDoctors();
    const createPatient = useCreatePatient();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        control,
        setValue,
    } = useForm({
        resolver: zodResolver(patientSchema),
        defaultValues: {
            gender: 'male',
            bloodType: 'A+',
        },
    });

    const birthDate = useWatch({ control, name: 'birthDate' });

    const age = useMemo(() => {
        if (!birthDate) return null;
        const birth = new Date(birthDate);
        const today = new Date();
        let calculatedAge = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            calculatedAge--;
        }
        return calculatedAge >= 0 ? calculatedAge : null;
    }, [birthDate]);

    const onSubmit = (data) => {
        // Construct name from first and last
        const fullName = `${data.first_name} ${data.last_name}`;

        // Prepare vitals if provided
        const hasVitals = data.temperature || data.systolic || data.diastolic || data.spo2 || data.heartRate;

        const payload = {
            ...data,
            name: fullName,
            age: age,
            status: 'stable',
            createdBy: user?.id || user?.medical_id,
            creatorRole: user?.role,
            assignedNurseId: user?.id || user?.medical_id,
        };

        createPatient.mutate(payload, {
            onSuccess: () => {
                reset();
                onSuccess?.();
            }
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-h-[70vh] overflow-y-auto pr-4 custom-scrollbar">
            {/* Section 1: Personal Information */}
            <div className="space-y-4">
                <h3 className="text-sm font-black text-primary-600 uppercase tracking-widest border-b border-primary-100 pb-2">
                    Section 1: Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Patient ID (8-12 chars)</Label>
                        <Input placeholder="P12345678" {...register('medicalId')} className="h-10 rounded-xl" />
                        {errors.medicalId && <p className="text-[10px] text-red-500 font-bold">{errors.medicalId.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Gender</Label>
                        <select
                            {...register('gender')}
                            className="flex h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        >
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">First Name</Label>
                        <Input placeholder="John" {...register('first_name')} className="h-10 rounded-xl" />
                        {errors.first_name && <p className="text-[10px] text-red-500 font-bold">{errors.first_name.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Last Name</Label>
                        <Input placeholder="Doe" {...register('last_name')} className="h-10 rounded-xl" />
                        {errors.last_name && <p className="text-[10px] text-red-500 font-bold">{errors.last_name.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Birth Date</Label>
                        <Input type="date" {...register('dob')} className="h-10 rounded-xl" />
                        {errors.dob && <p className="text-[10px] text-red-500 font-bold">{errors.dob.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Age</Label>
                        <div className="h-10 bg-neutral-50 border border-neutral-100 rounded-xl flex items-center px-4 text-sm font-bold text-neutral-600">
                            {age !== null ? `${age} years` : '--'}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Phone</Label>
                        <Input placeholder="+1 234 567 890" {...register('phone')} className="h-10 rounded-xl" />
                        {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Email Address</Label>
                        <Input placeholder="john.doe@example.com" {...register('email')} className="h-10 rounded-xl" />
                        {errors.email && <p className="text-[10px] text-red-500 font-bold">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Initial Password</Label>
                        <Input type="password" placeholder="Min 6 characters" {...register('password')} className="h-10 rounded-xl" />
                        {errors.password && <p className="text-[10px] text-red-500 font-bold">{errors.password.message}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-neutral-500">Address</Label>
                    <textarea
                        {...register('address')}
                        className="flex min-h-[80px] w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        placeholder="Complete home address..."
                    />
                    {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address.message}</p>}
                </div>
            </div>

            {/* Section 2: Medical Information */}
            <div className="space-y-4">
                <h3 className="text-sm font-black text-secondary-600 uppercase tracking-widest border-b border-secondary-100 pb-2">
                    Section 2: Medical Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Blood Type</Label>
                        <select
                            {...register('blood_type')}
                            className="flex h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        >
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Primary Physician</Label>
                        <select
                            {...register('assignedDoctorId')}
                            className="flex h-10 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        >
                            <option value="">Select Doctor</option>
                            {doctorsData?.map(doc => (
                                <option key={doc.id} value={doc.id}>{doc.name}</option>
                            ))}
                        </select>
                        {errors.assignedDoctorId && <p className="text-[10px] text-red-500 font-bold">{errors.assignedDoctorId.message}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase text-neutral-500">Allergies (Optional)</Label>
                    <Input placeholder="Enter known allergies..." {...register('allergies')} className="h-10 rounded-xl" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Medical History</Label>
                        <textarea
                            {...register('medicalHistory')}
                            className="flex min-h-[100px] w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="Past conditions, surgeries..."
                        />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Current Medications</Label>
                        <textarea
                            {...register('currentMedications')}
                            className="flex min-h-[100px] w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                            placeholder="Listing current drugs/dosages..."
                        />
                    </div>
                </div>
            </div>

            {/* Section 3: Initial Vital Signs */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-rose-100 pb-2">
                    <h3 className="text-sm font-black text-rose-500 uppercase tracking-widest">
                        Section 3: Initial Vitals
                    </h3>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase">Optional but recommended</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Temp (°C)</Label>
                        <Input placeholder="36.5" {...register('temperature')} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">BP Systolic</Label>
                        <Input placeholder="120" {...register('systolic')} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">BP Diastolic</Label>
                        <Input placeholder="80" {...register('diastolic')} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">SpO2 (%)</Label>
                        <Input placeholder="98" {...register('spo2')} className="h-10 rounded-xl" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Heart Rate</Label>
                        <Input placeholder="72" {...register('heartRate')} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Weight (kg)</Label>
                        <Input placeholder="70" {...register('weight')} className="h-10 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase text-neutral-500">Height (cm)</Label>
                        <Input placeholder="175" {...register('height')} className="h-10 rounded-xl" />
                    </div>
                </div>
            </div>

            <div className="pt-4 sticky bottom-0 bg-white">
                <Button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-black shadow-lg shadow-primary-500/20 transition-all active:scale-[0.98]"
                    disabled={createPatient.isPending}
                >
                    {createPatient.isPending ? 'CREATING RECORD...' : 'REGISTER NEW PATIENT'}
                </Button>
            </div>
        </form>
    );
}

export default PatientForm;
