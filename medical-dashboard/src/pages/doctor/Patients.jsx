import { usePatients } from '@/hooks/usePatients';
import DataTable from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, ArrowRight, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

function DoctorPatients() {
    const { data, isLoading } = usePatients();
    const [searchTerm, setSearchTerm] = useState("");

    const columns = [
        {
            header: 'Patient Info',
            cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-900">{row.name}</div>
                        <div className="text-xs text-gray-500">{row.medicalId}</div>
                    </div>
                </div>
            )
        },
        { header: 'Birth Date', accessor: 'birthDate' },
        { header: 'Gender', accessor: 'gender' },
        {
            header: 'Diagnosis',
            cell: (row) => <Badge variant="secondary">{row.condition}</Badge>
        },
        {
            header: 'Status',
            cell: (row) => {
                const variants = { critical: 'danger', stable: 'success', recovering: 'info' };
                return <Badge variant={variants[row.status]}>{row.status.toUpperCase()}</Badge>;
            }
        },
        {
            header: 'Actions',
            cell: (row) => (
                <Button variant="outline" size="sm" asChild>
                    <Link to={`/doctor/patient/${row.id}`}>
                        View Record
                    </Link>
                </Button>
            )
        }
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Patient Directory</h1>
                    <p className="text-gray-500 mt-1">Search and manage clinical records for all clinic patients.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
                <DataTable
                    columns={columns}
                    data={data?.patients || []}
                    filterKey="name"
                    placeholder="Search by name..."
                />
            </div>
        </div>
    );
}

export default DoctorPatients;
