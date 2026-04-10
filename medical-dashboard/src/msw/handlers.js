import { http, HttpResponse, delay } from 'msw';
import {
    MOCK_USERS,
    MOCK_PATIENTS,
    MOCK_APPOINTMENTS,
    getPatientVitals,
    getPatientMedications,
    getPatientReports,
    addVitalSign
} from '../lib/mockData';

export const handlers = [
    // Auth endpoints
    http.post('/api/auth/login', async ({ request }) => {
        await delay(500);
        const { email, password } = await request.json();

        const user = MOCK_USERS.find(u => u.email === email && u.password === password);

        if (!user) {
            return HttpResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }

        const { password: _, ...userWithoutPassword } = user;
        return HttpResponse.json({
            user: userWithoutPassword,
            token: `mock-jwt-token-${user.id}`,
        });
    }),

    http.get('/api/auth/me', async ({ request }) => {
        await delay(300);
        const authHeader = request.headers.get('Authorization');

        if (!authHeader) {
            return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const userId = parseInt(authHeader.split('-').pop());
        const user = MOCK_USERS.find(u => u.id === userId);

        if (!user) {
            return HttpResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const { password: _, ...userWithoutPassword } = user;
        return HttpResponse.json({ user: userWithoutPassword });
    }),

    http.post('/api/auth/logout', async () => {
        await delay(200);
        return HttpResponse.json({ success: true });
    }),

    // Patients endpoints
    http.get('/api/patients', async ({ request }) => {
        await delay(400);
        const url = new URL(request.url);
        const role = url.searchParams.get('role');
        const userId = url.searchParams.get('userId');

        let patients = MOCK_PATIENTS;

        // Filter based on role
        if (role === 'patient' && userId) {
            patients = MOCK_PATIENTS.filter(p => p.id === parseInt(userId));
        } else if (role === 'nurse') {
            // Return assigned patients for nurse
            patients = MOCK_PATIENTS.slice(0, 8);
        }

        return HttpResponse.json({ patients });
    }),

    http.get('/api/patients/:id', async ({ params }) => {
        await delay(300);
        const patient = MOCK_PATIENTS.find(p => p.id === parseInt(params.id));

        if (!patient) {
            return HttpResponse.json({ error: 'Patient not found' }, { status: 404 });
        }

        return HttpResponse.json({ patient });
    }),

    http.post('/api/patients', async ({ request }) => {
        await delay(500);
        const data = await request.json();

        const now = new Date();
        const newPatient = {
            id: MOCK_PATIENTS.length + 1,
            medicalId: data.medicalId || `MID-${String(MOCK_PATIENTS.length + 1).padStart(5, '0')}`,
            ...data,
            status: data.status || 'stable',
            creationDate: now.toISOString(),
            creationTime: now.toLocaleTimeString(),
            // In a real app, these would come from the auth token/session
            // For mock purposes, we assume creator is the nurse making the request if not specified
        };

        MOCK_PATIENTS.push(newPatient);
        return HttpResponse.json({ patient: newPatient }, { status: 201 });
    }),

    http.put('/api/patients/:id', async ({ params, request }) => {
        await delay(400);
        const data = await request.json();
        const index = MOCK_PATIENTS.findIndex(p => p.id === parseInt(params.id));

        if (index === -1) {
            return HttpResponse.json({ error: 'Patient not found' }, { status: 404 });
        }

        MOCK_PATIENTS[index] = { ...MOCK_PATIENTS[index], ...data };
        return HttpResponse.json({ patient: MOCK_PATIENTS[index] });
    }),

    http.delete('/api/patients/:id', async ({ params }) => {
        await delay(300);
        const index = MOCK_PATIENTS.findIndex(p => p.id === parseInt(params.id));

        if (index === -1) {
            return HttpResponse.json({ error: 'Patient not found' }, { status: 404 });
        }

        MOCK_PATIENTS.splice(index, 1);
        return HttpResponse.json({ success: true });
    }),

    // Vitals endpoints
    http.get('/api/vitals/:patientId', async ({ params }) => {
        await delay(400);
        const vitals = getPatientVitals(parseInt(params.patientId));
        return HttpResponse.json({ vitals });
    }),

    http.post('/api/vitals', async ({ request }) => {
        await delay(500);
        const data = await request.json();
        const newVital = addVitalSign(data);
        return HttpResponse.json({ vital: newVital }, { status: 201 });
    }),

    // Medications endpoints
    http.get('/api/medications/:patientId', async ({ params }) => {
        await delay(300);
        const medications = getPatientMedications(parseInt(params.patientId));
        return HttpResponse.json({ medications });
    }),

    // Appointments endpoints
    http.get('/api/appointments', async ({ request }) => {
        await delay(400);
        const url = new URL(request.url);
        const patientId = url.searchParams.get('patientId');

        let appointments = MOCK_APPOINTMENTS;
        if (patientId) {
            appointments = MOCK_APPOINTMENTS.filter(a => a.patientId === parseInt(patientId));
        }

        return HttpResponse.json({ appointments });
    }),

    http.post('/api/appointments', async ({ request }) => {
        await delay(500);
        const data = await request.json();

        const newAppointment = {
            id: MOCK_APPOINTMENTS.length + 1,
            ...data,
            status: 'upcoming',
        };

        MOCK_APPOINTMENTS.push(newAppointment);
        return HttpResponse.json({ appointment: newAppointment }, { status: 201 });
    }),

    // Reports endpoints
    http.get('/api/reports/:patientId', async ({ params }) => {
        await delay(300);
        const reports = getPatientReports(parseInt(params.patientId));
        return HttpResponse.json({ reports });
    }),

    // Users endpoints (admin only)
    http.get('/api/users', async () => {
        await delay(400);
        const users = MOCK_USERS.map(({ password, ...user }) => user);
        return HttpResponse.json({ users });
    }),

    http.post('/api/users', async ({ request }) => {
        await delay(500);
        const data = await request.json();

        const newUser = {
            id: MOCK_USERS.length + 1,
            ...data,
        };

        MOCK_USERS.push(newUser);
        const { password, ...userWithoutPassword } = newUser;
        return HttpResponse.json({ user: userWithoutPassword }, { status: 201 });
    }),

    http.delete('/api/users/:id', async ({ params }) => {
        await delay(300);
        const index = MOCK_USERS.findIndex(u => u.id === parseInt(params.id));

        if (index === -1) {
            return HttpResponse.json({ error: 'User not found' }, { status: 404 });
        }

        MOCK_USERS.splice(index, 1);
        return HttpResponse.json({ success: true });
    }),
];
