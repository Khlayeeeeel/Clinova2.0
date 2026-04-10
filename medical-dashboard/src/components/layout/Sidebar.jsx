import { NavLink } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutDashboard,
    Users,
    History,
    Pill,
    FileText,
    PlusCircle,
    ClipboardList,
    Calendar,
    Settings,
    ChevronRight,
    Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

function Sidebar() {
    const { user } = useAuth();

    const navItems = {
        patient: [
            { path: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/patient/history', label: 'Medical History', icon: History },
            { path: '/patient/medications', label: 'Medications', icon: Pill },
            { path: '/patient/reports', label: 'Reports', icon: FileText },
        ],
        nurse: [
            { path: '/nurse/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/nurse/my-patients', label: 'My Patients', icon: Users },
            { path: '/nurse/add-vitals', label: 'Add Vitals', icon: PlusCircle },
            { path: '/nurse/patient-notes', label: 'Patient Notes', icon: ClipboardList },
        ],
        doctor: [
            { path: '/doctor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/doctor/patients', label: 'Patient Directory', icon: Users },
            { path: '/doctor/new-prescription', label: 'New Prescription', icon: Pill },
            { path: '/doctor/schedule', label: 'My Schedule', icon: Calendar },
        ],
        admin: [
            { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/admin/users', label: 'User Management', icon: Users },
            { path: '/admin/patients', label: 'Patient Registry', icon: FileText },
            { path: '/admin/statistics', label: 'Analytics', icon: Activity },
        ]
    };

    const items = navItems[user?.role] || [];

    return (
        <aside className="fixed left-0 top-0 h-full w-72 bg-white border-r border-neutral-200 shadow-[inset_-1px_0_0_0_rgba(0,0,0,0.05)] z-50 flex flex-col">
            <div className="h-20 flex items-center px-8 border-b border-neutral-100 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
                        <Activity className="w-6 h-6" />
                    </div>
                    <span className="text-xl font-black text-neutral-900 tracking-tight">MediDash</span>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                {items.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "group flex items-center justify-between h-12 px-4 rounded-xl transition-all duration-300",
                                isActive
                                    ? "bg-primary-50 text-primary-700 font-semibold"
                                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 hover:translate-x-1"
                            )
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <div className="flex items-center gap-3">
                                    <item.icon className={cn(
                                        "w-5 h-5 transition-colors duration-300",
                                        isActive ? "text-primary-500" : "text-neutral-400 group-hover:text-primary-400"
                                    )} />
                                    <span className="text-sm">{item.label}</span>
                                </div>
                                {isActive && <ChevronRight className="w-4 h-4 text-primary-500" />}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-neutral-100 space-y-2">
                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Clinic Status</p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs font-medium text-neutral-700">All systems operational</span>
                    </div>
                </div>
                <button className="w-full flex items-center gap-3 px-4 h-11 text-neutral-500 hover:text-neutral-900 transition-colors text-sm font-medium">
                    <Settings className="w-5 h-5" />
                    General Settings
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
