import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend,
    AreaChart,
    Area
} from 'recharts';
import StatCard from '@/components/StatCard';
import { Users, Calendar, Activity, TrendingUp } from 'lucide-react';

const visitData = [
    { month: 'Jan', visits: 400, appointments: 240 },
    { month: 'Feb', visits: 300, appointments: 139 },
    { month: 'Mar', visits: 200, appointments: 980 },
    { month: 'Apr', visits: 278, appointments: 390 },
    { month: 'May', visits: 189, appointments: 480 },
    { month: 'Jun', visits: 239, appointments: 380 },
];

const revenueData = [
    { day: 'Mon', amount: 4000 },
    { day: 'Tue', amount: 3000 },
    { day: 'Wed', amount: 2000 },
    { day: 'Thu', amount: 2780 },
    { day: 'Fri', amount: 1890 },
    { day: 'Sat', amount: 2390 },
    { day: 'Sun', amount: 3490 },
];

function AdminStatistics() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Hospital Statistics</h1>
                <p className="text-gray-500 mt-1">Detailed performance analytics and operational metrics.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Monthly Visits" value="2.4k" icon={Users} trend="up" trendValue="+8%" />
                <StatCard label="Avg. Waiting Time" value="14 min" icon={Calendar} trend="down" trendValue="-2 min" />
                <StatCard label="Resource Load" value="78%" icon={Activity} />
                <StatCard label="Patient Growth" value="+15.2%" icon={TrendingUp} trend="up" trendValue="+2.1%" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Attendance & Appointments</CardTitle>
                        <CardDescription>Comparison between scheduled and actual facility visits.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={visitData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Bar dataKey="visits" fill="#0ea5e9" name="Actual Visits" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="appointments" fill="#ec4899" name="Scheduled" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Operational Efficiency</CardTitle>
                        <CardDescription>Daily patient throughput metrics across the week.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Area type="monotone" dataKey="amount" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorAmount)" name="Patients Handled" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default AdminStatistics;
