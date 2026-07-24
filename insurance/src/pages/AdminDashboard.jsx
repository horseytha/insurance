import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import AdminDashboardHome from './admin/AdminDashboardHome';
import AdminUsers from './admin/AdminUsers';
import AdminPolicies from './admin/AdminPolicies';
import AdminClaims from './admin/AdminClaims';
import AdminTransactions from './admin/AdminTransactions';
import AdminSettings from './admin/AdminSettings';
import { Bell, Search } from 'lucide-react';

const AdminDashboard = () => {
    const location = useLocation();
    const { user, role } = useAuth();

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/admin-dashboard' || path === '/admin-dashboard/') return 'Overview';
        if (path.includes('users')) return 'User Management';
        if (path.includes('policies')) return 'Policies';
        if (path.includes('claims')) return 'Claims';
        if (path.includes('transactions')) return 'Transactions';
        if (path.includes('settings')) return 'Settings';
        return 'Admin Dashboard';
    };

    const displayName = user?.username || user?.email || 'Admin';
    const isAdminRole = ['SuperAdmin', 'Admin', 'Manager'].includes(role);

    return (
        <>
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar isAdmin={isAdminRole} />

            <div className="flex-1 ml-64">
                <header className="bg-white shadow-sm h-20 flex items-center justify-between px-8 sticky top-0 z-30">
                    <h2 className="text-2xl font-bold text-navy-900">{getPageTitle()}</h2>

                    <div className="flex items-center space-x-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent text-sm w-64 transition-all duration-300"
                            />
                        </div>

                        <button className="relative p-2 text-gray-500 hover:text-navy-900 transition-colors">
                            <Bell className="w-6 h-6" />
                            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                        </button>

                        <div className="flex items-center space-x-3 pl-6 border-l border-gray-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-navy-900">{displayName}</p>
                                <p className="text-xs text-gray-500">{role || 'Administrator'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border-2 border-white shadow-md bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white font-bold">
                                {displayName.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-8 animate-fade-in-up">
                    <Routes>
                        <Route path="/" element={<AdminDashboardHome />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route path="policies" element={<AdminPolicies />} />
                        <Route path="claims" element={<AdminClaims />} />
                        <Route path="transactions" element={<AdminTransactions />} />
                        <Route path="settings" element={<AdminSettings />} />
                        <Route path="*" element={<Navigate to="/admin-dashboard" replace />} />
                    </Routes>
                </main>
            </div>
        </div>
        </>
    );
};

export default AdminDashboard;
