import { usePatients, useDeletePatient } from '@/hooks/usePatients';
import DataTable from '@/components/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';
import Modal from '@/components/Modal';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Card, CardContent } from '@/components/ui/card';

function AdminPatients() {
    const { data, isLoading } = usePatients();
    const deletePatient = useDeletePatient();

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [patientToDelete, setPatientToDelete] = useState(null);

    const columns = [
        { header: 'Medical ID', accessor: 'medicalId' },
        { header: 'Full Name', accessor: 'name' },
        { header: 'Birth Date', accessor: 'birthDate' },
        { header: 'Condition', accessor: 'condition' },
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
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setPatientToDelete(row); setIsDeleteOpen(true); }}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                </div>
            )
        }
    ];

    const handleDelete = () => {
        deletePatient.mutate(patientToDelete.id, {
            onSuccess: () => {
                setIsDeleteOpen(false);
                setPatientToDelete(null);
            }
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Patient Management</h1>
                    <p className="text-gray-500 mt-1">Registry of all patients admitted or registered in the facility.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Register New Patient
                </Button>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <DataTable
                        columns={columns}
                        data={data?.patients || []}
                        filterKey="name"
                    />
                </CardContent>
            </Card>

            <ConfirmDialog
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                title="Delete Patient Record"
                description={`Are you sure you want to permanently delete the medical record for ${patientToDelete?.name}?`}
            />
        </div>
    );
}

export default AdminPatients;
