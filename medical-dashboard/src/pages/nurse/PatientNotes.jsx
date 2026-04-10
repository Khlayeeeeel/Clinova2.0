import { usePatients } from '@/hooks/usePatients';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ClipboardList, User, Send } from 'lucide-react';
import { useState } from 'react';

function NursePatientNotes() {
    const { data: patientsData } = usePatients();
    const [selectedPatient, setSelectedPatient] = useState("");
    const [note, setNote] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedPatient || !note) return;

        alert(`Note saved for ${patientsData?.patients.find(p => p.id === parseInt(selectedPatient))?.name}`);
        setNote("");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Patient Notes</h1>
                <p className="text-gray-500 mt-1">Add clinical notes and observations to patient records.</p>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-primary-100 rounded-xl text-primary-600">
                        <ClipboardList className="w-6 h-6" />
                    </div>
                    <div>
                        <CardTitle>Continuous Progress Note</CardTitle>
                        <CardDescription>Select a patient and document current observations or nursing interventions.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label>Select Patient</Label>
                            <select
                                value={selectedPatient}
                                onChange={(e) => setSelectedPatient(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                            >
                                <option value="">-- Select Patient --</option>
                                {patientsData?.patients.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} ({p.medicalId})</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label>Clinical Observation</Label>
                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                rows={8}
                                className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                placeholder="Document patient's status, response to treatment, or any psychological/physical changes..."
                            />
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={!selectedPatient || !note}>
                                <Send className="w-4 h-4 mr-2" />
                                Save Note to Electronic Record
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Recent Notes Preview */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">My Recent Session Notes</h3>
                <div className="space-y-4">
                    {[
                        { patient: 'Maria Garcia', date: '2 hours ago', preview: 'Patient stable after medication. BP normal range.' },
                        { patient: 'David Miller', date: '5 hours ago', preview: 'Reported slight headache. Administered prescribed analgesic.' },
                    ].map((item, i) => (
                        <Card key={i}>
                            <CardContent className="p-4 flex items-start gap-4">
                                <div className="p-2 bg-gray-50 rounded-lg">
                                    <User className="w-4 h-4 text-gray-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-sm text-gray-900">{item.patient}</span>
                                        <span className="text-xs text-gray-500">• {item.date}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{item.preview}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default NursePatientNotes;
