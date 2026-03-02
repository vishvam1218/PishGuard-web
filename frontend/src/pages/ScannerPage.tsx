import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Info, Loader2 } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

type ScanResult = {
    risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
    risk_score: number;
    reasons: string[];
    advice: string;
};

const ScannerPage = () => {
    const [inputText, setInputText] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [scanStep, setScanStep] = useState(0);
    const [result, setResult] = useState<ScanResult | null>(null);
    const [error, setError] = useState('');

    const scanSteps = [
        "Initializing Engine...",
        "Extracting Entities & URLs...",
        "Querying Threat Databases...",
        "Executing AI Sentiment Analysis...",
        "Finalizing Risk Score..."
    ];

    const handleScan = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputText.trim()) {
            setError('Please enter a message, URL, or email to scan.');
            return;
        }

        setError('');
        setIsScanning(true);
        setScanStep(0);
        setResult(null);

        // Cycle through steps artificially to look cool while waiting for backend
        const stepInterval = setInterval(() => {
            setScanStep(prev => {
                if (prev < scanSteps.length - 1) return prev + 1;
                return prev;
            });
        }, 500); // 500ms per step

        try {
            // API call to FastAPI backend
            const response = await axios.post('http://localhost:8000/analyze', {
                text: inputText
            });
            setResult(response.data);
        } catch (err: any) {
            console.error(err);
            // Fallback or error displaying
            setError('Failed to connect to the analysis engine. Please ensure backend is running.');
        } finally {
            clearInterval(stepInterval);
            setIsScanning(false);
        }
    };

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'HIGH': return 'text-neon-red';
            case 'MEDIUM': return 'text-yellow-400';
            case 'LOW': return 'text-neon-green';
            default: return 'text-slate-400';
        }
    };

    const getRiskBg = (level: string) => {
        switch (level) {
            case 'HIGH': return 'bg-neon-red/10 border-neon-red/50';
            case 'MEDIUM': return 'bg-yellow-400/10 border-yellow-400/50';
            case 'LOW': return 'bg-neon-green/10 border-neon-green/50';
            default: return 'bg-navy-800 border-navy-700';
        }
    };

    const getRiskIcon = (level: string) => {
        switch (level) {
            case 'HIGH': return <AlertTriangle className="h-12 w-12 text-neon-red" />;
            case 'MEDIUM': return <Info className="h-12 w-12 text-yellow-400" />;
            case 'LOW': return <CheckCircle className="h-12 w-12 text-neon-green" />;
            default: return <Shield className="h-12 w-12 text-slate-400" />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-white mb-4">Threat Scanner</h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Paste any suspicious SMS, email content, or URL below. Our engine will instantly analyze the text for indicators of phishing or fraud.
                </p>
            </div>

            <div className="neon-card p-6 md:p-8 mb-8">
                <form onSubmit={handleScan}>
                    <div className="mb-6">
                        <label htmlFor="scan-input" className="block text-sm font-medium text-slate-300 mb-2">
                            Message Content / URL
                        </label>
                        <textarea
                            id="scan-input"
                            rows={6}
                            className="w-full bg-navy-900 border border-navy-700 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-neon-green focus:border-transparent transition-all resize-none"
                            placeholder="e.g. YOUR ACCOUNT HAS BEEN SUSPENDED. Click here to verify your identity: http://secure-update-account.com..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                        />
                        {error && <p className="mt-2 text-sm text-neon-red">{error}</p>}
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={isScanning}
                            className="inline-flex items-center justify-center px-6 py-3 font-bold text-navy-900 bg-neon-green rounded-lg hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-navy-900 focus:ring-neon-green transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isScanning ? (
                                <motion.div
                                    key="scanning"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex items-center space-x-2"
                                >
                                    <Loader2 className="animate-spin h-5 w-5" />
                                    <span className="w-64 text-left">{scanSteps[scanStep]}</span>
                                </motion.div>
                            ) : (
                                <motion.span key="analyze">Analyze Now</motion.span>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`rounded-xl border p-6 md:p-8 shadow-lg ${getRiskBg(result.risk_level)} transition-all duration-300`}
                    >
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                            <div className="flex-shrink-0">
                                {getRiskIcon(result.risk_level)}
                            </div>

                            <div className="flex-grow text-center md:text-left">
                                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                    <motion.h2
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className={`text-3xl font-bold uppercase tracking-wide ${getRiskColor(result.risk_level)}`}
                                    >
                                        {result.risk_level} RISK
                                    </motion.h2>
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="text-xl font-mono mt-2 md:mt-0 shadow-sm"
                                    >
                                        Score: <span className="font-bold text-white">{result.risk_score}</span> / 100
                                    </motion.div>
                                </div>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="mt-6 space-y-6"
                                >
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Detection Reasons</h3>
                                        <ul className="space-y-2">
                                            {result.reasons.map((reason, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.7 + (idx * 0.1) }}
                                                    className="flex items-start text-slate-200"
                                                >
                                                    <span className="text-neon-red mr-2 mt-1">▹</span>
                                                    {reason}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.9 + (result.reasons.length * 0.1) }}
                                        className="bg-navy-900/50 rounded-lg p-4 border border-navy-700/50"
                                    >
                                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                                            <Shield className="h-4 w-4 mr-2" />
                                            Safety Advice
                                        </h3>
                                        <p className="text-slate-200">{result.advice}</p>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ScannerPage;
