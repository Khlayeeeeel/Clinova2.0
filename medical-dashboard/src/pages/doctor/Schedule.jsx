import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Clock, User, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { Badge } from '@/components/ui/badge';

function DoctorSchedule() {
    const [currentDate, setCurrentDate] = useState(new Date());

    const days = eachDayOfInterval({
        start: startOfWeek(currentDate, { weekStartsOn: 1 }),
        end: endOfWeek(currentDate, { weekStartsOn: 1 }),
    });

    const appointments = [
        { time: '09:00', patient: 'John Doe', type: 'Checkup', status: 'confirmed' },
        { time: '10:30', patient: 'Maria Garcia', type: 'Follow-up', status: 'confirmed' },
        { time: '14:00', patient: 'David Miller', type: 'Consultation', status: 'pending' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Clinical Schedule</h1>
                    <p className="text-gray-500 mt-1">Manage your appointments and daily medical rounds.</p>
                </div>
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Appointment
                </Button>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold">{format(currentDate, 'MMMM yyyy')}</h2>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" onClick={() => setCurrentDate(addDays(currentDate, -7))}>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => setCurrentDate(addDays(currentDate, 7))}>
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="ml-2" onClick={() => setCurrentDate(new Date())}>
                                Today
                            </Button>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Badge variant="outline" className="bg-gray-50">Week View</Badge>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {/* Week Row */}
                    <div className="grid grid-cols-7 border-b border-gray-100">
                        {days.map((day) => (
                            <div
                                key={day.toString()}
                                className={`p-4 text-center border-r last:border-0 border-gray-100 ${format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
                                        ? 'bg-primary-50' : ''
                                    }`}
                            >
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{format(day, 'EEE')}</p>
                                <p className={`text-lg font-bold mt-1 ${format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
                                        ? 'text-primary-600' : 'text-gray-900'
                                    }`}>
                                    {format(day, 'd')}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Time Slots */}
                    <div className="divide-y divide-gray-100">
                        {appointments.map((appt, i) => (
                            <div key={i} className="flex hover:bg-gray-50 transition-colors group">
                                <div className="w-24 p-6 border-r border-gray-100 text-sm font-bold text-gray-400 flex items-center justify-center">
                                    {appt.time}
                                </div>
                                <div className="flex-1 p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{appt.patient}</p>
                                            <p className="text-xs text-gray-500">{appt.type}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Badge variant={appt.status === 'confirmed' ? 'success' : 'warning'}>
                                            {appt.status.toUpperCase()}
                                        </Badge>
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default DoctorSchedule;
