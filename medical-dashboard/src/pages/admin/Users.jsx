import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Edit, Search, UserCog } from 'lucide-react';
import DataTable from '@/components/DataTable';
import { Badge } from '@/components/ui/badge';
import Modal from '@/components/Modal';
import UserForm from '@/components/forms/UserForm';
import ConfirmDialog from '@/components/ConfirmDialog';

function AdminUsers() {
    const [users, setUsers] = useState([
        { id: 1, name: 'John Doe', email: 'patient@demo.com', role: 'patient' },
        { id: 2, name: 'Sarah Johnson', email: 'nurse@demo.com', role: 'nurse' },
        { id: 3, name: 'Michael Smith', email: 'doctor@demo.com', role: 'doctor' },
        { id: 4, name: 'Admin User', email: 'admin@demo.com', role: 'admin' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const columns = [
        { header: 'Full Name', accessor: 'name' },
        { header: 'Email Address', accessor: 'email' },
        {
            header: 'Role',
            cell: (row) => (
                <Badge variant={row.role === 'admin' ? 'danger' : row.role === 'doctor' ? 'info' : row.role === 'nurse' ? 'success' : 'default'}>
                    {row.role.toUpperCase()}
                </Badge>
            )
        },
        {
            header: 'Actions',
            cell: (row) => (
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => { setEditingUser(row); setIsModalOpen(true); }}>
                        <Edit className="h-4 w-4 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => { setUserToDelete(row); setIsDeleteOpen(true); }}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                </div>
            )
        }
    ];

    const handleSaveUser = (data) => {
        if (editingUser) {
            setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...data } : u));
        } else {
            setUsers([...users, { id: Date.now(), ...data }]);
        }
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleDeleteUser = () => {
        setUsers(users.filter(u => u.id !== userToDelete.id));
        setIsDeleteOpen(false);
        setUserToDelete(null);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-500 mt-1">Create, update, and manage access for all hospital staff and patients.</p>
                </div>
                <Button onClick={() => { setEditingUser(null); setIsModalOpen(true); }}>
                    <Plus className="w-4 h-4 mr-2" />
                    Register New User
                </Button>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <DataTable
                        columns={columns}
                        data={users}
                        filterKey="name"
                        placeholder="Search by name or email..."
                    />
                </CardContent>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingUser(null); }}
                title={editingUser ? "Edit User Account" : "Register New Account"}
            >
                <UserForm
                    onSubmit={handleSaveUser}
                    initialData={editingUser}
                    loading={false}
                />
            </Modal>

            <ConfirmDialog
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDeleteUser}
                title="Delete User Account"
                description={`Are you sure you want to delete ${userToDelete?.name}'s account? This action cannot be undone and will revoke all access.`}
            />
        </div>
    );
}

export default AdminUsers;
