import React, { useState } from 'react';
import {
    Users,
    TrendingUp,
    AlertCircle,
    CheckCircle,
    Activity,
    BarChart3,
    Clock,
    DollarSign,
    MoreHorizontal
} from 'lucide-react';
import Card from '../../components/Card';

const AdminDashboardHome = () => {
    // Admin stats
    const adminStats = [
        {
            title: "Total Users",
            value: "2,543",
            icon: Users,
            color: "bg-blue-100 text-blue-700",
            trend: "+12% this month"
        },
        {
            title: "Active Policies",
            value: "5,281",
            icon: CheckCircle,
            color: "bg-green-100 text-green-700",
            trend: "+8% this month"
        },
        {
            title: "Pending Claims",
            value: "342",
            icon: Clock,
            color: "bg-yellow-100 text-yellow-700",
            trend: "-5% from last month"
        },
        {
            title: "Total Revenue",
            value: "₹45.2M",
            icon: DollarSign,
            color: "bg-purple-100 text-purple-700",
            trend: "+18% vs last month"
        },
    ];

    const recentUsers = [
        { id: 1, name: "John Doe", email: "john@example.com", joinDate: "2025-05-08", status: "Active" },
        { id: 2, name: "Sarah Smith", email: "sarah@example.com", joinDate: "2025-05-07", status: "Active" },
        { id: 3, name: "Mike Johnson", email: "mike@example.com", joinDate: "2025-05-06", status: "Pending" },
        { id: 4, name: "Emma Wilson", email: "emma@example.com", joinDate: "2025-05-05", status: "Active" },
    ];

    const systemAlerts = [
        { id: 1, type: "warning", message: "High claim processing time detected", time: "2 hours ago" },
        { id: 2, type: "error", message: "Database backup failed", time: "4 hours ago" },
        { id: 3, type: "info", message: "System maintenance scheduled for tonight", time: "1 day ago" },
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Welcome Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-navy-900">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-2">Monitor and manage your insurance platform.</p>
                </div>
                <button className="bg-navy-50 text-navy-700 px-4 py-2 rounded-lg font-medium hover:bg-navy-100 transition-colors hidden sm:block">
                    Generate Report
                </button>
            </div>

            {/* Admin Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {adminStats.map((stat, index) => (
                    <Card key={index} className="p-6 border-l-4 border-transparent hover:border-navy-500 transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <button className="text-gray-400 hover:text-navy-900">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">{stat.title}</h3>
                        <div className="mt-2 flex items-baseline">
                            <span className="text-2xl font-bold text-navy-900">{stat.value}</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-2 flex items-center">
                            <TrendingUp size={14} className="mr-1 text-green-500" />
                            <span className="text-green-600 font-medium">{stat.trend}</span>
                        </p>
                    </Card>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Users */}
                <div className="lg:col-span-2">
                    <Card className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-navy-900">Recent User Registrations</h3>
                            <button className="text-navy-600 hover:text-navy-900 text-sm font-medium">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Join Date</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentUsers.map((user) => (
                                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                            <td className="py-3 px-4 text-sm text-navy-900 font-medium">{user.name}</td>
                                            <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                                            <td className="py-3 px-4 text-sm text-gray-600">{user.joinDate}</td>
                                            <td className="py-3 px-4 text-sm">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                    user.status === 'Active' 
                                                        ? 'bg-green-100 text-green-700' 
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* System Alerts & Status */}
                <div>
                    <Card className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-navy-900">System Alerts</h3>
                        </div>
                        <div className="space-y-4">
                            {systemAlerts.map((alert) => (
                                <div key={alert.id} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-b-0 last:pb-0">
                                    <div className={`p-2 rounded-lg flex-shrink-0 ${
                                        alert.type === 'warning' ? 'bg-yellow-100' :
                                        alert.type === 'error' ? 'bg-red-100' :
                                        'bg-blue-100'
                                    }`}>
                                        <AlertCircle className={`w-4 h-4 ${
                                            alert.type === 'warning' ? 'text-yellow-600' :
                                            alert.type === 'error' ? 'text-red-600' :
                                            'text-blue-600'
                                        }`} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-navy-900">{alert.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6">
                    <h3 className="text-lg font-bold text-navy-900 mb-6">Claims Overview</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Total Claims</span>
                            <span className="text-2xl font-bold text-navy-900">1,234</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Approved</span>
                            <span className="text-xl font-semibold text-green-600">842</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Pending</span>
                            <span className="text-xl font-semibold text-yellow-600">342</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Rejected</span>
                            <span className="text-xl font-semibold text-red-600">50</span>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-bold text-navy-900 mb-6">Policy Distribution</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Health Insurance</span>
                            <span className="text-2xl font-bold text-blue-600">2,142</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Life Insurance</span>
                            <span className="text-2xl font-bold text-purple-600">1,823</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto Insurance</span>
                            <span className="text-2xl font-bold text-orange-600">1,316</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboardHome;
