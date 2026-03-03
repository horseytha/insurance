import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardHome from './dashboard/DashboardHome';
import CompareInsurance from './dashboard/CompareInsurance';
import MyPolicies from './dashboard/MyPolicies';
import BudgetProfile from './dashboard/BudgetProfile';
import ClaimsTracker from './dashboard/ClaimsTracker';
import Settings from './dashboard/Settings';
import { mockUser } from '../data/mockData';
import { Bell, Search } from 'lucide-react';

const Dashboard = () => {
    const location = useLocation();

    // Get current page title based on path
    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/dashboard' || path === '/dashboard/') return 'Overview';
        if (path.includes('compare')) return 'Compare Insurance';
        if (path.includes('policies')) return 'My Policies';
        if (path.includes('budget')) return 'Budget Profile';
        if (path.includes('claims')) return 'Claims Tracker';
        if (path.includes('settings')) return 'Settings';
        return 'Dashboard';
    };

    return (
        <div className="flex bg-gray-50 min-h-screen font-sans">
            <Sidebar />

            <div className="flex-1 ml-64">
                {/* Top Header */}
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
                                <p className="text-sm font-semibold text-navy-900">{mockUser.name}</p>
                                <p className="text-xs text-gray-500">Premium Member</p>
                            </div>
                            <img
                                src={mockUser.avatar}
                                alt="Profile"
                                className="w-10 h-10 rounded-full border-2 border-white shadow-md object-cover hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="p-8 animate-fade-in-up">
                    <Routes>
                        <Route path="/" element={<DashboardHome />} />
                        <Route path="compare" element={<CompareInsurance />} />
                        <Route path="policies" element={<MyPolicies />} />
                        <Route path="budget" element={<BudgetProfile />} />
                        <Route path="claims" element={<ClaimsTracker />} />
                        <Route path="settings" element={<Settings />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
