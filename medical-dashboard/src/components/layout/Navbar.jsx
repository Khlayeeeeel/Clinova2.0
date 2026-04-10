import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LogOut, Bell, Search, User, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';

function Navbar() {
    const { user } = useAuth();
    const logout = useAuthStore((state) => state.logout);

    return (
        <header className="sticky top-0 z-40 h-20 w-full bg-white/70 backdrop-blur-md border-b border-neutral-200">
            <div className="h-full px-8 flex items-center justify-between">
                <div className="flex items-center gap-8 flex-1">
                    <h2 className="text-xl font-bold text-neutral-900 hidden lg:block">Overview</h2>

                    <div className="relative max-w-md w-full hidden md:block">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                        <Input
                            placeholder="Search medical records, patients..."
                            className="pl-11 bg-neutral-50 border-transparent focus:bg-white rounded-full transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-neutral-100 text-neutral-500">
                            <Bell className="w-5 h-5" />
                        </Button>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full animate-pulse" />
                    </div>

                    <div className="h-10 w-[1px] bg-neutral-100 mx-2" />

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-neutral-900 leading-none">{user?.name}</p>
                            <div className="flex items-center justify-end gap-1.5 mt-1">
                                <Badge variant="secondary" className="px-1.5 py-0 h-5 text-[10px] uppercase font-black tracking-tighter">
                                    {user?.role}
                                </Badge>
                            </div>
                        </div>

                        <div className="group relative">
                            <button className="flex items-center gap-1 focus:outline-none">
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-100 text-primary-700 flex items-center justify-center font-bold shadow-sm transition-transform active:scale-95 group-hover:shadow-md">
                                    {user?.name?.charAt(0)}
                                </div>
                                <ChevronDown className="w-4 h-4 text-neutral-400 group-hover:text-neutral-600 transition-colors" />
                            </button>

                            {/* Dropdown would go here, omitting for now to focus on static styling */}
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={logout}
                            className="ml-2 border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-red-600 hover:border-red-200 transition-all"
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
