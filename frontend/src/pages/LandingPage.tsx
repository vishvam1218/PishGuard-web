import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Search, Activity, Lock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LandingPage = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    const [activeToast, setActiveToast] = useState<string | null>(null);

    useEffect(() => {
        const locations = ['New York', 'London', 'Tokyo', 'Berlin', 'Sydney', 'Singapore', 'Toronto'];
        const threats = ['Credential Harvester', 'Fake Netflix Login', 'Bank Crypto Scam', 'SMS Delivery Fraud'];

        const triggerToast = () => {
            const loc = locations[Math.floor(Math.random() * locations.length)];
            const threat = threats[Math.floor(Math.random() * threats.length)];
            setActiveToast(`Blocked ${threat} in ${loc}`);

            setTimeout(() => {
                setActiveToast(null);
            }, 3000); // show for 3 seconds
        };

        const interval = setInterval(() => {
            if (Math.random() > 0.4) triggerToast();
        }, 5000); // attempt every 5 seconds

        triggerToast(); // trigger one immediately
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-4 relative overflow-hidden">
            <AnimatePresence>
                {activeToast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-8 right-8 z-50 flex items-center bg-navy-800/90 border border-neon-red/50 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md"
                    >
                        <AlertTriangle className="h-5 w-5 text-neon-red mr-3" />
                        <span className="text-sm font-medium">{activeToast}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background decorations */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-red/5 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                className="max-w-4xl w-full text-center z-10"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="flex justify-center mb-6">
                    <div className="relative">
                        <div className="absolute inset-0 bg-neon-green blur-xl opacity-20 rounded-full" />
                        <ShieldAlert className="h-24 w-24 text-neon-green relative z-10" />
                    </div>
                </motion.div>

                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                    Don't Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-emerald-400">Statistic.</span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto">
                    Real-Time Scam & Phishing Protection. Analyze suspicious SMS, emails, and URLs instantly with our advanced risk scoring engine.
                </motion.p>

                <motion.div variants={itemVariants} className="flex justify-center gap-6">
                    <Link
                        to="/scanner"
                        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-navy-900 bg-neon-green rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
                    >
                        <span className="absolute inset-0 w-full h-full bg-white/20 group-hover:bg-transparent transition-colors"></span>
                        <Search className="mr-2 h-5 w-5" />
                        Scan Message Now
                    </Link>
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center justify-center px-8 py-4 font-bold text-white border border-navy-600 rounded-full hover:bg-navy-800 transition-colors"
                    >
                        <Activity className="mr-2 h-5 w-5" />
                        View Live Intel
                    </Link>
                </motion.div>

                {/* Features Row */}
                <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8 mt-24 text-left">
                    <div className="p-6 rounded-2xl bg-navy-800/50 border border-navy-700/50 backdrop-blur-sm hover:border-neon-green/30 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-navy-700 flex items-center justify-center mb-4 text-neon-green">
                            <Search className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Deep Inspection</h3>
                        <p className="text-slate-400">Analyzes link targets, intent language, and cross-references them against global threat databases.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-navy-800/50 border border-navy-700/50 backdrop-blur-sm hover:border-neon-green/30 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-navy-700 flex items-center justify-center mb-4 text-neon-green">
                            <Activity className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">AI Risk Scoring</h3>
                        <p className="text-slate-400">Calculates an intuitive 0-100 risk score and provides granular reasoning behind the verdict.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-navy-800/50 border border-navy-700/50 backdrop-blur-sm hover:border-neon-red/30 transition-colors">
                        <div className="h-12 w-12 rounded-lg bg-navy-700 flex items-center justify-center mb-4 text-neon-red">
                            <Lock className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Instant Advice</h3>
                        <p className="text-slate-400">Generates actionable safety recommendations depending on the type of threat detected.</p>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default LandingPage;
