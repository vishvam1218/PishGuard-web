import { Shield } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-navy-900 border-t border-navy-700 mt-auto">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center space-x-2 mb-4 md:mb-0">
                        <Shield className="h-6 w-6 text-neon-green opacity-80" />
                        <span className="text-lg font-semibold text-slate-300">PhishGuard</span>
                    </div>

                    <div className="text-slate-400 text-sm text-center md:text-left">
                        <p>&copy; {new Date().getFullYear()} PhishGuard. Real-Time Scam & Phishing Protection.</p>
                    </div>

                    <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-slate-400">
                        <a href="#" className="hover:text-neon-green transition-colors">Privacy</a>
                        <a href="#" className="hover:text-neon-green transition-colors">Terms</a>
                        <a href="#" className="hover:text-neon-green transition-colors">API API</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
