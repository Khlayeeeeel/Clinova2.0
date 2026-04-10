import { useParams, Link } from 'react-router-dom';
import { usePatient } from '@/hooks/usePatients';
import { useVitals, useMedications, useReports } from '@/hooks/useVitals';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ChevronLeft,
    Pill,
    Calendar,
    FileText,
    Activity,
    History,
    Phone,
    Mail,
    MapPin,
    Stethoscope,
    MoreVertical,
    Activity as ActivityIcon
} from 'lucide-react';
import VitalsChart from '@/components/charts/VitalsChart';
import DataTable from '@/components/DataTable';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';

function DoctorPatientDetail() {
    const { id } = useParams();
    const { data: patientData, isLoading: patientLoading } = usePatient(id);
    const { data: vitalsData } = useVitals(id);
    const { data: medicationsData } = useMedications(id);

    const patient = patientData?.patient;

    if (patientLoading) return <div className="p-20 text-center text-neutral-400 font-bold animate-pulse">Synchronizing electronic health records...</div>;
    if (!patient) return <div className="p-20 text-center text-neutral-400 font-bold">Secure record not found.</div>;

    const vitalsColumns = [
        {
            header: 'Timestamp',
            cell: (row) => (
                <div className="text-[11px] font-black text-neutral-400 uppercase tracking-tighter">
                    {format(parseISO(row.date), 'MMM dd, HH:mm')}
                </div>
            )
        },
        {
            header: 'BP',
            cell: (row) => (
                <span className={cn(
                    "font-black text-sm",
                    row.systolic > 140 ? "text-red-500" : "text-neutral-800"
                )}>
                    {row.systolic}/{row.diastolic}
                </span>
            )
        },
        { header: 'Temp', accessor: 'temperature' },
        { header: 'SpO2', accessor: 'spo2' },
        { header: 'BPM', accessor: 'heartRate' },
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl border-neutral-200" asChild>
                    <Link to="/doctor/patients"><ChevronLeft className="h-6 w-6" /></Link>
                </Button>
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 font-black text-2xl shadow-sm border-2 border-white">
                        {patient.name.charAt(0)}
                    </div>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-black text-neutral-900 tracking-tight">{patient.name}</h1>
                            <Badge variant="success" className="font-bold h-6 uppercase text-[9px]">ACTIVE CASE</Badge>
                        </div>
                        <p className="text-neutral-400 font-bold text-sm tracking-wide mt-1">
                            {patient.medicalId} • {patient.gender} • {patient.birthDate}
                        </p>
                    </div>
                </div>
                <div className="ml-auto flex gap-3">
                    <Button variant="outline" className="h-11 border-neutral-200 font-bold" asChild>
                        <Link to="/doctor/schedule">Schedule Consultation</Link>
                    </Button>
                    <Button asChild className="h-11 shadow-lg shadow-primary-500/30">
                        <Link to="/doctor/new-prescription">Sign Prescription</Link>
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Info */}
                <div className="space-y-6">
                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="p-6 border-b border-neutral-50 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-black uppercase tracking-widest text-neutral-400">Identity Details</CardTitle>
                            <MoreVertical className="w-4 h-4 text-neutral-300" />
                        </CardHeader>
                        <CardContent className="p-6 space-y-5">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-neutral-50 rounded-lg text-neutral-400">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-neutral-400 uppercase leading-none mb-1">Mobile Contact</p>
                                    <p className="text-sm font-bold text-neutral-800">{patient.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-neutral-50 rounded-lg text-neutral-400">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-neutral-400 uppercase leading-none mb-1">Email Address</p>
                                    <p className="text-sm font-bold text-neutral-800">{patient.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-neutral-50 rounded-lg text-neutral-400">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-neutral-400 uppercase leading-none mb-1">Residence</p>
                                    <p className="text-sm font-bold text-neutral-800">{patient.address}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="p-6 border-b border-neutral-50">
                            <CardTitle className="text-sm font-black uppercase tracking-widest text-neutral-400">Clinical Focus</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="bg-primary-50 p-4 rounded-xl border border-primary-100">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary-500 shadow-sm">
                                        <Stethoscope className="w-4 h-4" />
                                    </div>
                                    <p className="text-[10px] font-black text-primary-700 uppercase">Primary Diagnosis</p>
                                </div>
                                <p className="text-sm font-black text-primary-900 leading-tight">{patient.condition}</p>
                            </div>

                            <div className="flex items-center justify-between px-2">
                                <span className="text-xs font-bold text-neutral-400">Blood Group</span>
                                <Badge variant="info" className="font-black h-7 px-3">{patient.bloodType}</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <VitalsChart data={vitalsData?.vitals.slice(0, 10)} title="Hemodynamic Trends" />

                        <Card className="border-none shadow-sm overflow-hidden">
                            <CardHeader className="p-6 border-b border-neutral-50 flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="text-base font-black text-neutral-800">Sequential Vitals</CardTitle>
                                    <CardDescription className="text-xs">Latest chronological measurements.</CardDescription>
                                </div>
                                <ActivityIcon className="w-5 h-5 text-neutral-200" />
                            </CardHeader>
                            <CardContent className="p-0">
                                <DataTable
                                    columns={vitalsColumns}
                                    data={vitalsData?.vitals.slice(0, 5) || []}
                                    className="border-none shadow-none rounded-none"
                                />
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="border-none shadow-sm overflow-hidden">
                        <CardHeader className="p-6 border-b border-neutral-50 flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base font-black text-neutral-800">Therapeutic Inventory</CardTitle>
                                <CardDescription className="text-xs">Active pharmacological prescriptions.</CardDescription>
                            </div>
                            <Pill className="w-5 h-5 text-neutral-200" />
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {medicationsData?.medications.map((med) => (
                                    <div key={med.id} className="p-5 border border-neutral-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-9 h-9 bg-neutral-50 rounded-xl flex items-center justify-center mb-4">
                                            <Pill className="w-4 h-4 text-neutral-400" />
                                        </div>
                                        <h4 className="font-black text-neutral-800 text-sm leading-none mb-1">{med.name}</h4>
                                        <p className="text-xs text-neutral-400 font-bold uppercase tracking-tighter mb-4">{med.dosage}</p>
                                        <div className="pt-4 border-t border-neutral-50 flex items-center justify-between">
                                            <span className="text-[10px] font-black text-neutral-300 uppercase leading-none">Frequency</span>
                                            <span className="text-[10px] font-black text-neutral-900 uppercase tracking-tighter">{med.frequency}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default DoctorPatientDetail;
