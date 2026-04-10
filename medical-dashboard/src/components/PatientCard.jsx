import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { User, Calendar, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

function PatientCard({ patient, className }) {
    const statusColors = {
        stable: 'success',
        critical: 'danger',
        recovering: 'info',
    };

    return (
        <Card className={cn("hover:shadow-md transition-shadow", className)}>
            <CardContent className="p-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                            <User className="w-6 h-6 text-primary-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
                            <p className="text-sm text-gray-500">{patient.medicalId}</p>
                        </div>
                    </div>
                    <Badge variant={statusColors[patient.status] || 'default'}>
                        {patient.status.toUpperCase()}
                    </Badge>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{patient.birthDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Badge variant="outline">{patient.bloodType}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{patient.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{patient.phone}</span>
                    </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-sm">
                        <span className="font-semibold text-gray-700">Diagnosis: </span>
                        <span className="text-gray-600">{patient.condition}</span>
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}

export default PatientCard;
