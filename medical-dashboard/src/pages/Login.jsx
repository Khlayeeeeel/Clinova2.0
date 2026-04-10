import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Activity } from 'lucide-react';
import LoginForm from '@/components/forms/LoginForm';

function Login() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
            {/* Background abstract elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary-50/50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl -z-10" />

            <div className="w-full max-w-md animate-fade-in-up">
                <div className="text-center mb-10">
                    <div className="mx-auto w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-primary-500/40 transition-transform hover:scale-110 active:scale-95 cursor-pointer">
                        <Activity className="w-8 h-8 text-white stroke-[3px]" />
                    </div>
                    <h1 className="text-4xl font-black text-neutral-900 tracking-tighter mb-2">CLINOVA</h1>
                    <p className="text-neutral-400 font-bold text-sm tracking-wide">CLINIC+INTELLIGENCE</p>
                </div>

                <Card className="border-none shadow-xl shadow-primary-900/5 bg-white/80 backdrop-blur-xl rounded-[24px] overflow-hidden">
                    <CardHeader className="pb-4 pt-8">
                        <CardTitle className="text-xl font-black text-neutral-800 text-center">Identity Access</CardTitle>
                        <CardDescription className="text-center font-medium text-neutral-400">Select your role to bypass security for evaluation.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-4">
                        <LoginForm onSuccess={() => navigate('/')} />
                    </CardContent>
                </Card>

                <footer className="mt-12 flex items-center justify-center gap-6">
                    <a href="#" className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-primary-500 transition-colors">Privacy Policy</a>
                    <div className="w-1 h-1 rounded-full bg-neutral-200" />
                    <a href="#" className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-primary-500 transition-colors">Security Standards</a>
                    <div className="w-1 h-1 rounded-full bg-neutral-200" />
                    <a href="#" className="text-[10px] font-black text-neutral-400 uppercase tracking-widest hover:text-primary-500 transition-colors">Support</a>
                </footer>
            </div>
        </div>
    );
}

export default Login;
