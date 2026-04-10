import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function RootLayout() {
    return (
        <div className="min-h-screen bg-neutral-50 flex font-sans">
            <Sidebar />
            <div className="flex-1 lg:ml-72 flex flex-col min-h-screen transition-all duration-300">
                <Navbar />
                <main className="flex-1 p-8 lg:p-12 overflow-x-hidden relative">
                    {/* Subtle noise texture or background pattern could go here */}
                    <div className="mx-auto max-w-7xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}

export default RootLayout;
