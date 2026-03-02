import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react';

const mockChartData = [
    { name: 'Mon', high: 400, medium: 240, low: 1000 },
    { name: 'Tue', high: 300, medium: 200, low: 1100 },
    { name: 'Wed', high: 550, medium: 280, low: 900 },
    { name: 'Thu', high: 450, medium: 190, low: 1200 },
    { name: 'Fri', high: 380, medium: 210, low: 1050 },
    { name: 'Sat', high: 200, medium: 150, low: 1400 },
    { name: 'Sun', high: 250, medium: 180, low: 1300 },
];

const mockRecentScans = [
    { id: 'SCN-1092', type: 'SMS', target: 'Unpaid Toll Fee...', risk: 'HIGH', score: 98, time: '2 mins ago' },
    { id: 'SCN-1091', type: 'Email', target: 'Security Alert: Login...', risk: 'MEDIUM', score: 65, time: '15 mins ago' },
    { id: 'SCN-1090', type: 'URL', target: 'https://netflix-update.io...', risk: 'HIGH', score: 95, time: '1 hour ago' },
    { id: 'SCN-1089', type: 'SMS', target: 'Hi Mom, I dropped my...', risk: 'HIGH', score: 88, time: '2 hours ago' },
    { id: 'SCN-1088', type: 'Email', target: 'Team Meeting Agenda...', risk: 'LOW', score: 5, time: '2.5 hours ago' },
];

const DashboardPage = () => {
    const [stats, setStats] = useState({
        total: 12482,
        high: 2530,
        medium: 1450,
        safe: 8502
    });

    const [recentScans, setRecentScans] = useState(mockRecentScans);

    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly simulate a new scan coming in
            const type = Math.random();
            setStats(prev => {
                const newStats = { ...prev, total: prev.total + 1 };
                if (type > 0.8) newStats.high += 1;
                else if (type > 0.6) newStats.medium += 1;
                else newStats.safe += 1;
                return newStats;
            });

            // Randomly update recent scans list
            if (Math.random() > 0.7) {
                const newScan = {
                    id: `SCN-${Math.floor(Math.random() * 9000) + 1000}`,
                    type: Math.random() > 0.5 ? 'SMS' : 'Email',
                    target: 'Encrypted payload...',
                    risk: Math.random() > 0.8 ? 'HIGH' : (Math.random() > 0.5 ? 'MEDIUM' : 'LOW'),
                    score: Math.floor(Math.random() * 100),
                    time: 'Just now'
                };
                setRecentScans(prev => [newScan, ...prev.slice(0, 4)]);
            }
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Security Operation Center</h1>
                    <p className="text-slate-400 mt-1">Real-time threat detection overview</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center px-4 py-2 bg-navy-800 rounded-full border border-navy-700">
                    <div className="h-2 w-2 rounded-full bg-neon-green animate-pulse mr-2"></div>
                    <span className="text-sm text-slate-300 font-medium">System Active</span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="neon-card p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all"></div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Total Scans</p>
                            <h3 className="text-3xl font-bold text-white">{stats.total.toLocaleString()}</h3>
                        </div>
                        <div className="p-3 bg-navy-900 rounded-lg">
                            <Activity className="h-6 w-6 text-blue-400" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-neon-green flex items-center">↑ 14%</span>
                        <span className="text-slate-500 ml-2">vs last week</span>
                    </div>
                </div>

                <div className="neon-card p-6 border-l-2 border-l-neon-red relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-neon-red/10 rounded-full blur-xl group-hover:bg-neon-red/20 transition-all"></div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">High Risk</p>
                            <h3 className="text-3xl font-bold text-white">{stats.high.toLocaleString()}</h3>
                        </div>
                        <div className="p-3 bg-navy-900 rounded-lg">
                            <ShieldAlert className="h-6 w-6 text-neon-red" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-neon-red flex items-center">↑ 5%</span>
                        <span className="text-slate-500 ml-2">vs last week</span>
                    </div>
                </div>

                <div className="neon-card p-6 border-l-2 border-l-yellow-400 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-yellow-400/10 rounded-full blur-xl group-hover:bg-yellow-400/20 transition-all"></div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Medium Risk</p>
                            <h3 className="text-3xl font-bold text-white">{stats.medium.toLocaleString()}</h3>
                        </div>
                        <div className="p-3 bg-navy-900 rounded-lg">
                            <AlertTriangle className="h-6 w-6 text-yellow-400" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-slate-400 flex items-center">- 0%</span>
                        <span className="text-slate-500 ml-2">vs last week</span>
                    </div>
                </div>

                <div className="neon-card p-6 border-l-2 border-l-neon-green relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-neon-green/10 rounded-full blur-xl group-hover:bg-neon-green/20 transition-all"></div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Safe</p>
                            <h3 className="text-3xl font-bold text-white">{stats.safe.toLocaleString()}</h3>
                        </div>
                        <div className="p-3 bg-navy-900 rounded-lg">
                            <CheckCircle className="h-6 w-6 text-neon-green" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-neon-green flex items-center">↑ 22%</span>
                        <span className="text-slate-500 ml-2">vs last week</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Chart */}
                <div className="lg:col-span-2 neon-card p-6">
                    <h2 className="text-lg font-bold text-white mb-6">Threat Volume Trends</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#1e293b' }}
                                    contentStyle={{ backgroundColor: '#070b19', borderColor: '#1e293b', color: '#f8fafc' }}
                                />
                                <Bar dataKey="low" stackId="a" fill="#1e293b" name="Safe" />
                                <Bar dataKey="medium" stackId="a" fill="#facc15" name="Medium Risk" />
                                <Bar dataKey="high" stackId="a" fill="#ff073a" name="High Risk" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="neon-card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-white">Recent Detections</h2>
                        <button className="text-sm font-medium text-neon-green hover:underline">View All</button>
                    </div>

                    <div className="space-y-4">
                        {recentScans.map((scan) => (
                            <div key={scan.id} className="flex flex-col p-3 rounded-lg bg-navy-900 border border-navy-700/50 hover:border-navy-600 transition-colors">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center">
                                        <span className="text-xs font-mono font-bold text-slate-500 mr-2">{scan.type}</span>
                                        <span className="text-sm text-slate-300 truncate max-w-[150px]">{scan.target}</span>
                                    </div>
                                    <span className="text-xs text-slate-500">{scan.time}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className={`px-2 py-0.5 rounded text-xs font-bold ${scan.risk === 'HIGH' ? 'bg-neon-red/20 text-neon-red' :
                                        scan.risk === 'MEDIUM' ? 'bg-yellow-400/20 text-yellow-400' :
                                            'bg-neon-green/20 text-neon-green'
                                        }`}>
                                        {scan.risk}
                                    </div>
                                    <span className="text-xs font-mono text-slate-400">Score: {scan.score}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
