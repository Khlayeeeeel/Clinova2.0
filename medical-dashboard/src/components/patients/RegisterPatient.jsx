import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Modal from '@/components/Modal';
import PatientForm from '@/components/forms/PatientForm';
import { UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * RegisterPatient Component
 * 
 * A standalone component that encapsulates the "Register New Patient" button and modal logic.
 * 
 * @param {string} className - Optional className for the button.
 * @param {string} variant - Button variant (default: "outline").
 * @param {function} onSuccess - Callback function to be called after successful registration.
 * @param {React.ReactNode} children - Optional custom button content.
 */
function RegisterPatient({ className, variant = "outline", onSuccess, children }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSuccess = () => {
        setIsOpen(false);
        if (onSuccess) onSuccess();
    };

    return (
        <>
            <Button
                variant={variant}
                onClick={() => setIsOpen(true)}
                className={cn("h-12 px-6 rounded-xl font-bold", className)}
            >
                {children || (
                    <>
                        <UserPlus className="w-5 h-5 mr-2" />
                        Register New Patient
                    </>
                )}
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Register New Patient"
                className="max-w-3xl rounded-3xl"
            >
                <div className="text-neutral-400 text-xs font-medium mb-6 px-1">
                    Please provide accurate clinical and personal data to create a synchronized health record.
                </div>
                <PatientForm onSuccess={handleSuccess} />
            </Modal>
        </>
    );
}

export default RegisterPatient;
