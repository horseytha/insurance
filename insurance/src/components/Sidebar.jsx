import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Scale,
    FileText,
    Wallet,
    ShieldAlert,
    Settings,
    LogOut,
    ShieldCheck
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/' },
        { name: 'Compare Insurance', icon: Scale, path: '/dashboard/compare' },
        { name: 'My Policies', icon: FileText, path: '/dashboard/policies' },
        { name: 'Budget Profile', icon: Wallet, path: '/dashboard/budget' },
        { name: 'Claims Tracker', icon: ShieldAlert, path: '/dashboard/claims' },
        { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
    ];

    return (
        <div className="bg-navy-900 text-white w-64 min-h-screen flex flex-col shadow-xl fixed left-0 top-0 z-40">
            <div className="h-20 flex items-center px-6 border-b border-navy-800">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3 shadow-lg">
                    <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-wide">InsureWise</span>
            </div>

            <div className="flex-1 py-6 px-3 overflow-y-auto">
                <div className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${isActive
                                    ? 'bg-navy-800 text-green-400 shadow-inner'
                                    : 'text-gray-300 hover:bg-navy-800 hover:text-white'
                                }`
                            }
                            end={item.path === '/dashboard'}
                        >
                            <item.icon className="mr-3 h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                            {item.name}
                        </NavLink>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t border-navy-800">
                <NavLink
                    to="/"
                    className="flex items-center px-4 py-3 text-sm font-medium text-gray-400 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors group"
                >
                    <LogOut className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
                    Logout
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
