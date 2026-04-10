import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import VitalSignForm from '@/components/forms/VitalSignForm';
import { Activity, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function NurseAddVitals() {
    const navigate = useNavigate();

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Add Vital Signs</h1>
                <p className="text-gray-500 mt-1">Record new clinical observations for a specific patient.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="p-3 bg-primary-100 rounded-xl text-primary-600">
                                <Activity className="w-6 h-6" />
                            </div>
                            <div>
                                <CardTitle>Vital Signs Form</CardTitle>
                                <CardDescription>All fields are required for accurate medical tracking.</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <VitalSignForm onSuccess={() => navigate('/nurse/dashboard')} />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="bg-amber-50 border-amber-200 shadow-none">
                        <CardContent className="p-6 space-y-4">
                            <div className="flex items-center gap-2 text-amber-800 font-bold">
                                <ShieldAlert className="w-5 h-5" />
                                <span>Guidelines</span>
                            </div>
                            <ul className="text-sm text-amber-700 space-y-2 list-disc pl-4">
                                <li>Ensure the patient is in a relaxed state.</li>
                                <li>Verify the patient's identity before recording.</li>
                                <li>BP should be measured on the left arm level with the heart.</li>
                                <li>Contact the attending physician immediately if SpO2 drops below 92%.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default NurseAddVitals;
