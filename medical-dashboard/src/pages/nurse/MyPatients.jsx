import { usePatients } from '@/hooks/usePatients';
import PatientCard from '@/components/PatientCard';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';

function NurseMyPatients() {
    const { data, isLoading } = usePatients({ role: 'nurse' });
    const [searchTerm, setSearchTerm] = useState("");

    const filteredPatients = data?.patients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.medicalId.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">My Patients</h1>
                    <p className="text-gray-500 mt-1">Detailed view of all patients assigned to your care team.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search patients..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPatients.map((patient) => (
                    <PatientCard key={patient.id} patient={patient} />
                ))}
                {isLoading && (
                    <div className="col-span-full h-64 flex items-center justify-center text-gray-400 italic">
                        Loading patient records...
                    </div>
                )}
                {!isLoading && filteredPatients.length === 0 && (
                    <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900">No patients found</h3>
                        <p className="text-gray-500">Try adjusting your search terms or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default NurseMyPatients;
