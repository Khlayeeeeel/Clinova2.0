import { useAuth } from '@/hooks/useAuth';
import { useVitals } from '@/hooks/useVitals';
import VitalsChart from '@/components/charts/VitalsChart';
import DataTable from '@/components/DataTable';
import { format, parseISO } from 'date-fns';
import { Badge } from '@/components/ui/badge';

function PatientHistory() {
    const { user } = useAuth();
    const { data, isLoading } = useVitals(user?.patientId);

    const columns = [
        {
            header: 'Date',
            accessor: 'date',
            cell: (row) => format(parseISO(row.date), 'MMM dd, yyyy HH:mm'),
        },
        { header: 'Temp (°C)', accessor: 'temperature' },
        {
            header: 'BP (mmHg)',
            cell: (row) => `${row.systolic}/${row.diastolic}`
        },
        { header: 'Heart Rate', accessor: 'heartRate' },
        { header: 'SpO2 (%)', accessor: 'spo2' },
        {
            header: 'Notes',
            cell: (row) => row.notes || <span className="text-gray-400 italic">No notes</span>
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Medical History</h1>
                <p className="text-gray-500 mt-1">Detailed history of your vital signs and clinical records.</p>
            </div>

            <VitalsChart data={data?.vitals} title="Complete Vitals History (Last 30 Days)" />

            <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900">Clinical Record Table</h2>
                <DataTable
                    columns={columns}
                    data={data?.vitals || []}
                />
            </div>
        </div>
    );
}

export default PatientHistory;
