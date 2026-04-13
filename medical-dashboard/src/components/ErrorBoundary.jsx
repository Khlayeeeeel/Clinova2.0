import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-white rounded-2xl shadow-sm border border-neutral-100">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
                        <AlertCircle className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-xl font-black text-neutral-900 mb-2">Something went wrong</h2>
                    <p className="text-neutral-500 mb-8 max-w-md">
                        An unexpected error occurred in this section of the dashboard. 
                        Our team has been notified.
                    </p>
                    <div className="flex gap-4">
                        <Button 
                            variant="outline" 
                            onClick={() => window.location.reload()}
                            className="bg-white"
                        >
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Reload Page
                        </Button>
                        <Button 
                            onClick={() => this.setState({ hasError: false })}
                            className="shadow-lg shadow-primary-500/30"
                        >
                            Try Again
                        </Button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
