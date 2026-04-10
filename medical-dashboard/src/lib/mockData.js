// Generate realistic mock data for the medical dashboard

// Helper function to generate random date within last N days
const randomDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * days));
    return date.toISOString();
};

// Helper function to generate random value within range
const randomValue = (min, max) => Math.random() * (max - min) + min;

// Mock users for authentication
export const MOCK_USERS = [
    {
        id: 1,
        email: 'patient@demo.com',
        password: 'password',
        name: 'John Doe',
        role: 'patient',
        patientId: 1,
    },
    {
        id: 2,
        email: 'nurse@demo.com',
        password: 'password',
        name: 'Sarah Johnson',
        role: 'nurse',
    },
    {
        id: 3,
        email: 'doctor@demo.com',
        password: 'password',
        name: 'Dr. Michael Smith',
        role: 'doctor',
    },
    {
        id: 4,
        email: 'admin@demo.com',
        password: 'password',
        name: 'Admin User',
        role: 'admin',
    },
];

// Mock patients
export const MOCK_PATIENTS = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    medicalId: `MID-${String(i + 1).padStart(5, '0')}`,
    name: [
        'John Doe', 'Jane Smith', 'Robert Johnson', 'Maria Garcia',
        'James Williams', 'Patricia Brown', 'Michael Jones', 'Linda Davis',
        'David Miller', 'Barbara Wilson', 'Richard Moore', 'Elizabeth Taylor',
        'Joseph Anderson', 'Susan Thomas', 'Thomas Jackson', 'Jessica White',
        'Charles Harris', 'Sarah Martin', 'Christopher Lee', 'Nancy Thompson'
    ][i],
    birthDate: `19${60 + Math.floor(i / 2)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-15`,
    gender: i % 2 === 0 ? 'Male' : 'Female',
    bloodType: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'][i % 8],
    phone: `+1-555-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
    email: [
        'john.doe@email.com', 'jane.smith@email.com', 'robert.j@email.com', 'maria.g@email.com',
        'james.w@email.com', 'patricia.b@email.com', 'michael.j@email.com', 'linda.d@email.com',
        'david.m@email.com', 'barbara.w@email.com', 'richard.m@email.com', 'elizabeth.t@email.com',
        'joseph.a@email.com', 'susan.t@email.com', 'thomas.j@email.com', 'jessica.w@email.com',
        'charles.h@email.com', 'sarah.m@email.com', 'christopher.l@email.com', 'nancy.t@email.com'
    ][i],
    address: `${1000 + i * 50} Medical Ave, Healthcare City, HC ${10000 + i}`,
    condition: ['Hypertension', 'Diabetes Type 2', 'Asthma', 'Healthy', 'Arthritis'][i % 5],
    status: i % 3 === 0 ? 'critical' : i % 3 === 1 ? 'stable' : 'recovering',
    assignedNurse: 'Sarah Johnson',
    assignedDoctor: 'Dr. Michael Smith',
}));

// Generate vitals history for each patient (30 days)
export const generateVitalsHistory = (patientId) => {
    return Array.from({ length: 30 }, (_, i) => ({
        id: `${patientId}-${i}`,
        patientId,
        date: randomDate(30 - i),
        temperature: randomValue(36.5, 37.5).toFixed(1),
        systolic: Math.floor(randomValue(110, 140)),
        diastolic: Math.floor(randomValue(70, 90)),
        spo2: Math.floor(randomValue(95, 100)),
        heartRate: Math.floor(randomValue(60, 90)),
        notes: i % 5 === 0 ? 'Patient reported feeling well' : '',
        recordedBy: 'Sarah Johnson',
    }));
};

// Mock medications
export const generateMedications = (patientId) => {
    const allMeds = [
        { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', purpose: 'Blood pressure control' },
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', purpose: 'Diabetes management' },
        { name: 'Albuterol', dosage: '90mcg', frequency: 'As needed', purpose: 'Asthma relief' },
        { name: 'Aspirin', dosage: '81mg', frequency: 'Once daily', purpose: 'Heart health' },
        { name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', purpose: 'Cholesterol management' },
    ];

    return allMeds.slice(0, 3 + (patientId % 3)).map((med, i) => ({
        id: `${patientId}-med-${i}`,
        patientId,
        ...med,
        startDate: randomDate(180),
        prescribedBy: 'Dr. Michael Smith',
    }));
};

// Mock appointments
export const MOCK_APPOINTMENTS = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    patientId: (i % 20) + 1,
    patientName: MOCK_PATIENTS[i % 20].name,
    doctorName: 'Dr. Michael Smith',
    date: randomDate(i < 3 ? 7 : 30),
    time: `${9 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'}`,
    type: ['Checkup', 'Follow-up', 'Consultation', 'Lab Results'][i % 4],
    status: i < 3 ? 'upcoming' : 'completed',
    notes: '',
}));

// Mock reports
export const generateReports = (patientId) => [
    {
        id: `${patientId}-report-1`,
        patientId,
        name: 'Blood Test Results',
        date: randomDate(30),
        type: 'Lab Report',
        fileUrl: '/mock/blood-test.pdf',
    },
    {
        id: `${patientId}-report-2`,
        patientId,
        name: 'X-Ray Chest',
        date: randomDate(60),
        type: 'Imaging',
        fileUrl: '/mock/xray.pdf',
    },
    {
        id: `${patientId}-report-3`,
        patientId,
        name: 'Annual Physical',
        date: randomDate(365),
        type: 'Checkup',
        fileUrl: '/mock/physical.pdf',
    },
];

// Cache for generated data
let vitalsCache = {};
let medicationsCache = {};
let reportsCache = {};

export const getPatientVitals = (patientId) => {
    if (!vitalsCache[patientId]) {
        vitalsCache[patientId] = generateVitalsHistory(patientId);
    }
    return vitalsCache[patientId];
};

export const getPatientMedications = (patientId) => {
    if (!medicationsCache[patientId]) {
        medicationsCache[patientId] = generateMedications(patientId);
    }
    return medicationsCache[patientId];
};

export const getPatientReports = (patientId) => {
    if (!reportsCache[patientId]) {
        reportsCache[patientId] = generateReports(patientId);
    }
    return reportsCache[patientId];
};

export const addVitalSign = (vitalData) => {
    const patientId = vitalData.patientId;
    if (!vitalsCache[patientId]) {
        vitalsCache[patientId] = generateVitalsHistory(patientId);
    }
    const newVital = {
        id: `${patientId}-${Date.now()}`,
        ...vitalData,
        date: new Date().toISOString(),
    };
    vitalsCache[patientId].unshift(newVital);
    return newVital;
};
