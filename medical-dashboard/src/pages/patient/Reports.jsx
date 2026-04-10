import { useAuth } from '@/hooks/useAuth';
import { useReports } from '@/hooks/useVitals';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, FileType, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';

function PatientReports() {
    const { user } = useAuth();
    const { data, isLoading } = useReports(user?.patientId);

    const handleDownload = (report) => {
        // Mock download behavior
        alert(`Downloading ${report.name}...`);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Medical Reports</h1>
                <p className="text-gray-500 mt-1">Access and download your laboratory results and imaging reports.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {data?.reports?.map((report) => (
                    <Card key={report.id} className="hover:border-primary-200 transition-colors">
                        <CardContent className="p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-gray-100 rounded-xl text-gray-600">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{report.name}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                <Calendar className="w-3 h-3" />
                                                {format(parseISO(report.date), 'MMM dd, yyyy')}
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                <FileType className="w-3 h-3" />
                                                {report.type}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" onClick={() => handleDownload(report)}>
                                    <Download className="w-4 h-4 mr-2" />
                                    Download PDF
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {isLoading && (
                    <div className="text-center py-20 text-gray-500 italic">
                        Loading reports...
                    </div>
                )}
                {!isLoading && !data?.reports?.length && (
                    <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">No reports found</h3>
                        <p className="text-gray-500">There are no diagnostic reports available for your account yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PatientReports;
