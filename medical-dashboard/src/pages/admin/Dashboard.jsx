import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, UserCog, Activity, TrendingUp, Plus, UserPlus, Server, ShieldCheck } from 'lucide-react';
import DataTable from '@/components/DataTable';
import { Badge } from '@/components/ui/badge';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Legend,
    Tooltip
} from 'recharts';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const roleData = [
    { name: 'Patients', value: 120, color: '#0ea5e9' },
    { name: 'Doctors', value: 15, color: '#0369a1' },
    { name: 'Nurses', value: 25, color: '#38bdf8' },
    { name: 'Support', value: 5, color: '#bae6fd' },
];

function AdminDashboard() {
    const recentUsers = [
        { name: 'Sarah Johnson', email: 'sarah.j@demo.com', role: 'nurse', joined: '2 hours ago' },
        { name: 'Michael Smith', email: 'michael@demo.com', role: 'doctor', joined: '5 hours ago' },
        { name: 'Emma Wilson', email: 'emma@demo.com', role: 'patient', joined: '1 day ago' },
    ];

    const columns = [
        {
            header: 'Access Request', accessor: 'name', cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center font-black text-[10px] text-neutral-400">
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-neutral-800 leading-none mb-1">{row.name}</div>
                        <div className="text-[10px] font-bold text-neutral-400 lowercase">{row.email}</div>
                    </div>
                </div>
            )
        },
        {
            header: 'Assigned Role', accessor: 'role', cell: (row) => {
                const variants = { admin: 'destructive', doctor: 'info', nurse: 'success' };
                return (
                    <Badge variant={variants[row.role] || 'default'} className="h-6 font-bold uppercase text-[9px] px-2">
                        {row.role}
                    </Badge>
                );
            }
        },
        {
            header: 'Timestamp', accessor: 'joined', cell: (row) => (
                <span className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">{row.joined}</span>
            )
        },
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Infrastructure Control</h1>
                    <p className="text-neutral-500 mt-1 font-medium">Provisioning user access and platform health analytics.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" asChild className="h-11 border-neutral-200">
                        <Link to="/admin/users">Manage Access</Link>
                    </Button>
                    <Button asChild className="h-11 shadow-lg shadow-primary-500/30">
                        <Link to="/admin/patients">New Registry</Link>
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Platform Users" value="165" icon={UserCog} trend="up" trendValue="+12%" className="border-none shadow-sm" />
                <StatCard label="Node Operations" value="1,240" icon={Server} trend="up" trendValue="+5%" className="border-none shadow-sm" />
                <StatCard label="Service Uptime" value="99.9%" icon={TrendingUp} className="border-none shadow-sm" />
                <StatCard label="Live Connections" value="42" icon={Users} className="border-none shadow-sm" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-none shadow-sm">
                    <CardHeader className="p-6 border-b border-neutral-50">
                        <CardTitle className="text-base font-black text-neutral-800">User Distribution</CardTitle>
                        <CardDescription className="text-xs">Platform utilization across clinician and patient segments.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="h-[320px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={roleData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={90}
                                        paddingAngle={8}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {roleData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                                    />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={40}
                                        iconType="circle"
                                        wrapperStyle={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="p-6 border-b border-neutral-50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-base font-black text-neutral-800">Provisioning Audits</CardTitle>
                            <CardDescription className="text-xs">Latest administrative identity registrations.</CardDescription>
                        </div>
                        <ShieldCheck className="w-5 h-5 text-neutral-200" />
                    </CardHeader>
                    <CardContent className="p-0">
                        <DataTable columns={columns} data={recentUsers} className="border-none shadow-none rounded-none" />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default AdminDashboard;
