import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Scale,
    FileText,
    Wallet,
    ShieldAlert,
    Settings,
    LogOut,
    ShieldCheck,
    Users,
    BarChart3,
    CreditCard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isAdmin = false }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const userNavItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/' },
        { name: 'Compare Insurance', icon: Scale, path: '/dashboard/compare' },
        { name: 'My Policies', icon: FileText, path: '/dashboard/policies' },
        { name: 'Budget Profile', icon: Wallet, path: '/dashboard/budget' },
        { name: 'Claims Tracker', icon: ShieldAlert, path: '/dashboard/claims' },
        { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
    ];

    const adminNavItems = [
        { name: 'Overview', icon: LayoutDashboard, path: '/admin-dashboard/' },
        { name: 'User Management', icon: Users, path: '/admin-dashboard/users' },
        { name: 'Policies', icon: FileText, path: '/admin-dashboard/policies' },
        { name: 'Claims', icon: ShieldAlert, path: '/admin-dashboard/claims' },
        { name: 'Transactions', icon: CreditCard, path: '/admin-dashboard/transactions' },
        { name: 'Settings', icon: Settings, path: '/admin-dashboard/settings' },
    ];

    const navItems = isAdmin ? adminNavItems : userNavItems;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="bg-navy-900 text-white w-64 min-h-screen flex flex-col shadow-xl fixed left-0 top-0 z-40">
            <div className="h-20 flex items-center px-6 border-b border-navy-800">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 shadow-lg ${isAdmin ? 'bg-red-500' : 'bg-green-500'}`}>
                    <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-bold tracking-wide">InsureWise</span>
                    {isAdmin && <span className="text-xs text-red-400 font-semibold">Admin</span>}
                </div>
            </div>

            <div className="flex-1 py-6 px-3 overflow-y-auto">
                <div className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${isActive
                                    ? isAdmin 
                                        ? 'bg-red-900 text-red-300 shadow-inner'
                                        : 'bg-navy-800 text-green-400 shadow-inner'
                                    : 'text-gray-300 hover:bg-navy-800 hover:text-white'
                                }`
                            }
                            end={item.path === '/dashboard' || item.path === '/admin-dashboard/'}
                        >
                            <item.icon className="mr-3 h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                            {item.name}
                        </NavLink>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t border-navy-800">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center px-4 py-3 text-sm font-medium text-gray-400 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors group"
                >
                    <LogOut className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
