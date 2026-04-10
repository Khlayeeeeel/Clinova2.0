import { useAuth } from '@/hooks/useAuth';
import { usePatients } from '@/hooks/usePatients';
import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, ClipboardList, Clock, Plus, ArrowRight, UserPlus } from 'lucide-react';
import DataTable from '@/components/DataTable';
import Modal from '@/components/Modal';
import VitalSignForm from '@/components/forms/VitalSignForm';
import RegisterPatient from '@/components/patients/RegisterPatient';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

function NurseDashboard() {
    const { user } = useAuth();
    const { data: patientsData } = usePatients({ role: 'nurse' });
    const [isVitalsModalOpen, setIsVitalsModalOpen] = useState(false);

    const columns = [
        {
            header: 'Patient Info',
            accessor: 'name',
            cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-neutral-900 leading-none mb-1">{row.name}</div>
                        <div className="text-[11px] font-medium text-neutral-400">{row.medicalId}</div>
                    </div>
                </div>
            )
        },
        {
            header: 'Vital Status',
            cell: (row) => {
                const variants = { critical: 'destructive', stable: 'success', recovering: 'info' };
                return (
                    <Badge variant={variants[row.status]} className="h-6 font-bold uppercase text-[9px]">
                        {row.status}
                    </Badge>
                );
            }
        },
        {
            header: 'Last Update',
            cell: (row) => (
                <span className="text-xs font-medium text-neutral-500">2h ago (Room {100 + row.id})</span>
            )
        },
        {
            header: 'Action',
            cell: (row) => (
                <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-primary-500 hover:text-primary-600 px-2 transition-transform active:scale-95">
                    ADD VITALS <ArrowRight className="ml-1.5 h-3 w-3" />
                </Button>
            )
        }
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Care Unit Dashboard</h1>
                    <p className="text-neutral-500 mt-1 font-medium">Monitoring active ward patients and clinical observations.</p>
                </div>
                <div className="flex gap-4">
                    <RegisterPatient
                        className="border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                    />
                    <Button
                        onClick={() => setIsVitalsModalOpen(true)}
                        className="h-12 px-8 rounded-xl shadow-lg shadow-primary-500/30"
                    >
                        <Plus className="w-5 h-5 mr-2 stroke-[3px]" />
                        Record Vital Signs
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard label="Ward Capacity" value="24/30" icon={Users} className="border-none shadow-sm" />
                <StatCard label="Vitals Logged Today" value="48" icon={ClipboardList} className="border-none shadow-sm" />
                <StatCard label="Next Nursing Round" value="0:45" icon={Clock} className="border-none shadow-sm" trend="down" trendValue="MINS" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="p-6 border-b border-neutral-50 bg-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-base font-bold text-neutral-800">Assigned Ward Patients</CardTitle>
                                    <CardDescription className="text-xs">Prioritize monitoring based on vital status badges.</CardDescription>
                                </div>
                                <div className="flex gap-2">
                                    <div className="h-2 w-2 rounded-full bg-green-500" />
                                    <span className="text-[10px] uppercase font-bold text-neutral-400">Stable</span>
                                    <div className="h-2 w-2 rounded-full bg-red-500 ml-2" />
                                    <span className="text-[10px] uppercase font-bold text-neutral-400">Alert</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <DataTable columns={columns} data={patientsData?.patients || []} className="border-none shadow-none rounded-none" />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="p-6 border-b border-neutral-50">
                            <CardTitle className="text-base font-bold text-neutral-900">Ward Events</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-neutral-50">
                                {[
                                    { user: 'Patient #1204', effect: 'Recorded critical BP', time: '10 min ago', critical: true },
                                    { user: 'Nurse Sarah', effect: 'Started shift change', time: '1 hour ago', critical: false },
                                    { user: 'Dr. Michael', effect: 'Requested blood work', time: '2 hours ago', critical: false },
                                ].map((item, i) => (
                                    <div key={i} className="p-5 flex items-start gap-4 hover:bg-neutral-50/50 transition-colors">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full mt-2 shrink-0",
                                            item.critical ? "bg-red-500 animate-pulse" : "bg-primary-500"
                                        )} />
                                        <div>
                                            <p className="text-sm font-bold text-neutral-800 leading-none mb-1">{item.user}</p>
                                            <p className="text-xs text-neutral-500 font-medium">{item.effect}</p>
                                            <p className="text-[10px] text-neutral-400 uppercase font-black tracking-widest mt-2">{item.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary-500 text-white border-none shadow-lg shadow-primary-500/20">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-primary-100 uppercase tracking-widest opacity-80">Sync Status</p>
                                <h4 className="text-lg font-black leading-none">Cloud Persistent</h4>
                            </div>
                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Modal
                isOpen={isVitalsModalOpen}
                onClose={() => setIsVitalsModalOpen(false)}
                title="Quick Record Vitals"
                className="max-w-2xl rounded-2xl"
            >
                <VitalSignForm onSuccess={() => setIsVitalsModalOpen(false)} />
            </Modal>

        </div>
    );
}

export default NurseDashboard;
