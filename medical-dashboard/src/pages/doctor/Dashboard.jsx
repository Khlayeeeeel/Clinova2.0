import { usePatients } from '@/hooks/usePatients';
import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Calendar, Pill, Search, ArrowRight, AlertCircle, TrendingUp } from 'lucide-react';
import DataTable from '@/components/DataTable';
import RegisterPatient from '@/components/patients/RegisterPatient';
import { Badge } from '@/components/ui/badge';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import ErrorBoundary from '@/components/ErrorBoundary';

const ageData = [
    { name: '18-30', count: 5, color: '#0ea5e9' },
    { name: '31-45', count: 12, color: '#38bdf8' },
    { name: '46-60', count: 18, color: '#7dd3fc' },
    { name: '61-75', count: 15, color: '#bae6fd' },
    { name: '75+', count: 8, color: '#e0f2fe' },
];

function DoctorDashboard() {
    const { data: patientsData } = usePatients();

    const columns = [
        {
            header: 'Patient Profile',
            cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-primary-700 text-xs font-black ring-2 ring-white">
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-neutral-800 leading-none mb-1">{row.name}</div>
                        <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{row.medicalId}</div>
                    </div>
                </div>
            )
        },
        {
            header: 'Clinical Status',
            cell: (row) => {
                const variants = { critical: 'destructive', stable: 'success', recovering: 'info' };
                return (
                    <div className="flex items-center gap-2">
                        <Badge variant={variants[row.status]} className="h-6 font-bold uppercase text-[9px]">
                            {row.status}
                        </Badge>
                        {row.status === 'critical' && <div className="w-2 h-2 rounded-full bg-red-500 animate-subtle-shake shadow-[0_0_8px_rgba(239,68,68,0.5)]" />}
                    </div>
                );
            }
        },
        {
            header: 'Condition',
            cell: (row) => <span className="text-xs font-bold text-neutral-600 truncate max-w-[120px] inline-block">{row.condition}</span>
        },
        {
            header: 'Actions',
            cell: (row) => (
                <Button variant="ghost" size="sm" className="h-8 font-bold text-xs text-primary-500 hover:text-primary-600" asChild>
                    <Link to={`/doctor/patient/${row.id}`}>
                        VIEW RECORD
                    </Link>
                </Button>
            )
        }
    ];

    return (
        <ErrorBoundary>
            <div className="space-y-8 animate-fade-in-up">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Clinical Overview</h1>
                        <p className="text-neutral-500 mt-1 font-medium">Physician control center for patient rounds and diagnostics.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" asChild className="h-11 border-neutral-200">
                            <Link to="/doctor/schedule">My Schedule</Link>
                        </Button>
                        <RegisterPatient
                            variant="default"
                            className="h-11 shadow-lg shadow-primary-500/30"
                        />
                        <Button asChild className="h-11 shadow-lg shadow-primary-500/30">
                            <Link to="/doctor/new-prescription">New Prescription</Link>
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard label="Active Patients" value="156" icon={Users} trend="up" trendValue="+12" className="border-none shadow-sm" />
                    <StatCard label="Appts Completed" value="8/14" icon={Calendar} className="border-none shadow-sm" />
                    <StatCard label="Prescriptions" value="48" icon={Pill} className="border-none shadow-sm" />
                    <StatCard label="Critical Alerts" value="3" icon={AlertCircle} className="border-none shadow-sm ring-2 ring-red-50" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <Card className="border-none shadow-sm overflow-hidden">
                            <CardHeader className="p-6 border-b border-neutral-50 flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="text-base font-black text-neutral-800">Priority Ward Rounds</CardTitle>
                                    <CardDescription className="text-xs">Immediate attention required for critical status flags.</CardDescription>
                                </div>
                                <Button variant="link" size="sm" className="text-[11px] font-black text-primary-500" asChild>
                                    <Link to="/doctor/patients">DIRECTORY →</Link>
                                </Button>
                            </CardHeader>
                            <CardContent className="p-0">
                                <DataTable
                                    columns={columns}
                                    data={patientsData?.patients?.slice(0, 5) || []}
                                    className="border-none shadow-none rounded-none"
                                />
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="border-none shadow-sm">
                        <CardHeader className="p-6 border-b border-neutral-50">
                            <CardTitle className="text-base font-black text-neutral-800">Age Distribution</CardTitle>
                            <CardDescription className="text-xs">Demographics across your assigned practice.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="h-[300px] w-full mt-4 min-w-0 min-h-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={ageData}>
                                        <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(14, 165, 233, 0.05)' }}
                                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                        />
                                        <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={32}>
                                            {ageData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="mt-6 p-4 bg-primary-50 rounded-xl flex items-center gap-3">
                                <TrendingUp className="w-5 h-5 text-primary-500" />
                                <p className="text-[11px] font-bold text-primary-700">Practice capacity increased by 5.2% this quarter.</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </ErrorBoundary>
    );
}

export default DoctorDashboard;
