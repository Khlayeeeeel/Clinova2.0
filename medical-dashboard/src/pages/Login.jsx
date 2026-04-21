import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Activity } from 'lucide-react';
import LoginForm from '@/components/forms/LoginForm';
import LightPillar from '@/components/ui/LightPillar';

function Login() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden text-white/90">
            {/* Animated LightPillar Background Effect */}
            <LightPillar
                topColor="#4416ff"
                bottomColor="#0b1dff"
                intensity={1}
                rotationSpeed={0.3}
                glowAmount={0.002}
                pillarWidth={3}
                pillarHeight={0.4}
                noiseIntensity={0.5}
                pillarRotation={25}
                interactive={false}
                mixBlendMode="screen"
                quality="high"
                className="z-0 opacity-80"
            />

            <div className="w-full max-w-md animate-fade-in-up relative z-10">
                <div className="text-center mb-10">
                    <div className="mx-auto w-16 h-16 bg-primary-500/90 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-primary-500/40 transition-transform hover:scale-110 active:scale-95 cursor-pointer border border-white/10">
                        <Activity className="w-8 h-8 text-white stroke-[3px]" />
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 drop-shadow-md">CLINOVA</h1>
                    <p className="text-primary-200 font-bold text-sm tracking-wide drop-shadow-md">CLINIC+INTELLIGENCE</p>
                </div>

                <Card className="border border-white/10 shadow-2xl shadow-black/50 bg-white/10 backdrop-blur-2xl rounded-[24px] overflow-hidden">
                    <CardHeader className="pb-4 pt-8">
                        <CardTitle className="text-xl font-black text-white text-center">Identity Access</CardTitle>
                        <CardDescription className="text-center font-medium text-white/70">Secure Access Portal</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-4">
                        <LoginForm onSuccess={() => navigate('/')} />
                    </CardContent>
                </Card>
                
                <footer className="mt-12 flex items-center justify-center gap-6">
                    <a href="#" className="text-[10px] font-black text-white/40 uppercase tracking-widest hover:text-white transition-colors">Privacy Policy</a>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <a href="#" className="text-[10px] font-black text-white/40 uppercase tracking-widest hover:text-white transition-colors">Security Standards</a>
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <a href="#" className="text-[10px] font-black text-white/40 uppercase tracking-widest hover:text-white transition-colors">Support</a>
                </footer>
            </div>
        </div>
    );
}

export default Login;
