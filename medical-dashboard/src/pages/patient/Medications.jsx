import { useAuth } from '@/hooks/useAuth';
import { useMedications } from '@/hooks/useVitals';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Pill, Calendar, User, Info } from 'lucide-react';
import { format, parseISO } from 'date-fns';

function PatientMedications() {
    const { user } = useAuth();
    const { data, isLoading } = useMedications(user?.patientId);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">My Medications</h1>
                <p className="text-gray-500 mt-1">Manage and track your active prescriptions and dosages.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data?.medications?.map((med) => (
                    <Card key={med.id} className="overflow-hidden">
                        <CardHeader className="bg-primary-50 border-b border-primary-100 flex flex-row items-center gap-4">
                            <div className="p-3 bg-white rounded-xl text-primary-600 shadow-sm">
                                <Pill className="w-6 h-6" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{med.name}</CardTitle>
                                <CardDescription className="text-primary-700 font-medium">
                                    {med.dosage} • {med.frequency}
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Start Date</p>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        {format(parseISO(med.startDate), 'MMM dd, yyyy')}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Prescribed By</p>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <User className="w-4 h-4 text-gray-400" />
                                        {med.prescribedBy}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">Purpose</p>
                                <div className="flex items-start gap-2 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                                    <Info className="w-4 h-4 text-primary-500 mt-0.5" />
                                    <p className="text-sm text-gray-700">{med.purpose}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {isLoading && (
                    <div className="col-span-full h-40 flex items-center justify-center text-gray-400 italic">
                        Loading medications...
                    </div>
                )}
                {!isLoading && !data?.medications?.length && (
                    <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <Pill className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">No active medications</h3>
                        <p className="text-gray-500">You don't have any prescribed medications at this time.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PatientMedications;
