import { useAuth } from '@/hooks/useAuth';
import { useVitals, useMedications } from '@/hooks/useVitals';
import StatCard from '@/components/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Thermometer,
    Activity,
    Wind,
    Heart,
    Calendar,
    Download,
    ArrowRight,
    Pill,
    Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import VitalsChart from '@/components/charts/VitalsChart';
import { cn } from '@/lib/utils';

function PatientDashboard() {
    const { user } = useAuth();
    const { data: vitalsData, isLoading: vitalsLoading } = useVitals(user?.medical_id || user?.patientId);
    const { data: medsData } = useMedications(user?.medical_id || user?.patientId);

    const latestVitals = vitalsData?.vitals?.[0] || {};
    const recentVitals = vitalsData?.vitals?.slice(0, 7) || [];

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white shadow-xl shadow-primary-500/20">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight">Healthy morning, {user?.name?.split(' ')[0] || 'Patient'}</h1>
                        <p className="text-primary-100 mt-2 text-lg font-medium opacity-90">Your health parameters are looking stable today. Keep it up!</p>
                        <div className="flex gap-3 mt-6">
                            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold border border-white/10">
                                <Calendar className="w-4 h-4" />
                                Next: Tomorrow, 10:30 AM
                            </div>
                            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold border border-white/10">
                                <Clock className="w-4 h-4" />
                                Routine Checkup
                            </div>
                        </div>
                    </div>
                    <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary-600 transition-all font-bold">
                        <Download className="w-4 h-4 mr-2" />
                        Medical Summary
                    </Button>
                </div>

                {/* Abstract background shapes */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
            </div>

            {/* Vitals Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    label="Body Temperature"
                    value={`${latestVitals.temperature || '--'}°C`}
                    icon={Thermometer}
                    trend="up"
                    trendValue="+0.2°C"
                    className={cn("hover:shadow-lg transition-all border-none bg-white", latestVitals.temperature > 37.5 && "ring-2 ring-red-100 animate-pulse-vitals")}
                />
                <StatCard
                    label="Blood Pressure"
                    value={latestVitals.systolic ? `${latestVitals.systolic}/${latestVitals.diastolic}` : '--/--'}
                    icon={Activity}
                    trend="down"
                    trendValue="-5 mmHg"
                    className="hover:shadow-lg transition-all border-none bg-white"
                />
                <StatCard
                    label="SpO2 Levels"
                    value={`${latestVitals.spo2 || '--'}%`}
                    icon={Wind}
                    trend="up"
                    trendValue="+1%"
                    className="hover:shadow-lg transition-all border-none bg-white"
                />
                <StatCard
                    label="Heart Rate"
                    value={`${latestVitals.heartRate || '--'} BPM`}
                    icon={Heart}
                    trend="down"
                    trendValue="-2 BPM"
                    className="hover:shadow-lg transition-all border-none bg-white"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2">
                    <VitalsChart data={recentVitals} title="Continuous Health Trend" />
                </div>

                {/* Medications Sidebar */}
                <div className="space-y-6">
                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="flex flex-row items-center justify-between border-b border-neutral-50 px-6">
                            <CardTitle className="text-base font-bold text-neutral-900">Medications</CardTitle>
                            <Link to="/patient/medications" className="text-xs font-bold text-primary-500 hover:underline flex items-center">
                                ALL LIST <ArrowRight className="ml-1 w-3 h-3" />
                            </Link>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-neutral-50">
                                {medsData?.medications?.slice(0, 3).map((med) => (
                                    <div key={med.id} className="p-5 flex items-start gap-4 hover:bg-neutral-50/50 transition-colors">
                                        <div className="p-3 bg-primary-50 rounded-xl">
                                            <Pill className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-neutral-800 leading-none mb-1">{med.name}</p>
                                            <p className="text-xs text-neutral-400 font-medium">{med.dosage} • {med.frequency}</p>
                                            <Badge variant="secondary" className="mt-2 text-[10px] h-5 bg-green-50 text-green-700 border-none font-bold">TAKEn</Badge>
                                        </div>
                                    </div>
                                ))}
                                {!medsData?.medications?.length && <p className="text-center text-neutral-400 py-10 italic text-sm">No active prescriptions</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-neutral-900 text-white border-none shadow-xl shadow-neutral-900/10">
                        <CardHeader>
                            <CardTitle className="text-neutral-100 text-sm">Health Support</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <p className="text-neutral-400 text-xs">Need assistance with your records? Our medical team is available 24/7.</p>
                            <Button className="w-full bg-white text-neutral-900 hover:bg-neutral-200 font-bold border-none">
                                Contact Care Team
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default PatientDashboard;
