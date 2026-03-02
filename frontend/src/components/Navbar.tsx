import { Link, useLocation } from 'react-router-dom';
import { Shield, Search, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Scanner', path: '/scanner', icon: Search },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ];

    return (
        <nav className="border-b border-navy-700 bg-navy-800/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <Shield className="h-8 w-8 text-neon-green" />
                        <span className="text-xl font-bold tracking-tight text-white shadow-neon">
                            PhishGuard
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={clsx(
                                        "flex items-center space-x-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                                        isActive
                                            ? "text-neon-green bg-navy-700/50"
                                            : "text-slate-300 hover:text-white hover:bg-navy-700/30"
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    <span>{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-slate-300 hover:text-white p-2"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-navy-800 border-b border-navy-700">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={clsx(
                                        "flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium",
                                        isActive
                                            ? "text-neon-green bg-navy-700"
                                            : "text-slate-300 hover:text-white hover:bg-navy-700"
                                    )}
                                >
                                    <Icon className="h-5 w-5" />
                                    <span>{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
