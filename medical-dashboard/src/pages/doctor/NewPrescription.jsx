import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import PrescriptionForm from '@/components/forms/PrescriptionForm';
import { Pill, ShieldCheck, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePatients } from '@/hooks/usePatients';
import { useState } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Label } from '@/components/ui/label';

function DoctorNewPrescription() {
    const navigate = useNavigate();
    const { data: patientsData } = usePatients();
    const [selectedPatient, setSelectedPatient] = useState("");
    const [loading, setLoading] = useState(false);

    const handlePrescriptionSubmit = (data) => {
        if (!selectedPatient) return alert("Please select a patient");

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            alert("Prescription issued successfully!");
            navigate('/doctor/dashboard');
        }, 1000);
    };

    return (
        <ErrorBoundary>
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">New Prescription</h1>
                    <p className="text-gray-500 mt-1">Issue a digital prescription to be fulfilled by the hospital pharmacy.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Recipient Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <Label>Patient Selection</Label>
                                    <select
                                        value={selectedPatient}
                                        onChange={(e) => setSelectedPatient(e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    >
                                        <option value="">-- Choose Patient --</option>
                                        {patientsData?.patients?.map(p => (
                                            <option key={p.id} value={p.id}>{p.name} ({p.medicalId})</option>
                                        ))}
                                    </select>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="p-3 bg-primary-100 rounded-xl text-primary-600">
                                    <Pill className="w-6 h-6" />
                                </div>
                                <div>
                                    <CardTitle>Medication Details</CardTitle>
                                    <CardDescription>Specify name, dosage, and administration frequency.</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <PrescriptionForm onSubmit={handlePrescriptionSubmit} loading={loading} />
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="bg-blue-50 border-blue-200">
                            <CardHeader>
                                <CardTitle className="text-blue-900 text-sm flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" />
                                    Prescription Policy
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-xs text-blue-800 space-y-3">
                                <p>1. Verify patient allergies before prescribing any NSAIDs or antibiotics.</p>
                                <p>2. Maximum duration for narcotics is 5 days without secondary review.</p>
                                <p>3. Dosage must follow WHO clinical guidelines for pediatric patients.</p>
                                <p>4. All digital signatures are logged for audit purposes.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </ErrorBoundary>
    );
}

export default DoctorNewPrescription;
