import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

function Modal({ isOpen, onClose, title, children, className }) {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Content */}
            <div className={cn(
                "relative w-full max-w-lg bg-white rounded-[24px] shadow-2xl border border-neutral-100 overflow-hidden animate-fade-in-up scale-[1.02] transform duration-300 ease-out",
                className
            )}>
                <div className="flex items-center justify-between p-6 border-b border-neutral-50">
                    <div>
                        <h2 className="text-xl font-black text-neutral-900 tracking-tight">{title}</h2>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="rounded-xl hover:bg-neutral-100 text-neutral-400 hover:text-neutral-900 transition-all active:scale-95"
                    >
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <div className="p-8 overflow-y-auto max-h-[85vh]">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;
