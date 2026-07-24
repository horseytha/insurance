import React, { useState } from 'react';
import {
    DollarSign,
    TrendingUp,
    Shield,
    CreditCard,
    ArrowUpRight,
    MoreHorizontal
} from 'lucide-react';
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';
import { mockUser, userPolicies } from '../../data/mockData';

const DashboardHome = () => {
    const { user } = useAuth();
    
    // Generate greetings based on time
    const hour = new Date().getHours();
    const greetings = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
    
    // Get user's first name from username or email
    const firstName = (user?.username || user?.email || 'User').split(/[._@]/)[0];

    const stats = [
        {
            title: "Monthly Income",
            value: `₹${mockUser.monthlyIncome.toLocaleString()}`,
            icon: DollarSign,
            color: "bg-green-100 text-green-700",
            trend: "+5% vs last month"
        },
        {
            title: "Monthly Expenses",
            value: `₹${mockUser.monthlyExpenses.toLocaleString()}`,
            icon: CreditCard,
            color: "bg-red-100 text-red-700",
            trend: "-2% vs last month"
        },
        {
            title: "Insurance Budget",
            value: `₹${mockUser.insuranceBudget.toLocaleString()}`,
            icon: TrendingUp,
            color: "bg-blue-100 text-blue-700",
            trend: "Adjusted for inflation"
        },
        {
            title: "Active Policies",
            value: userPolicies.filter(p => p.status === 'Active').length,
            icon: Shield,
            color: "bg-purple-100 text-purple-700",
            trend: "Fully covered"
        },
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Welcome Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-navy-900">{greetings}, {firstName}!</h1>
                    <p className="text-gray-500 mt-2">Here's what's happening with your insurance portfolio today.</p>
                </div>
                <button className="bg-navy-50 text-navy-700 px-4 py-2 rounded-lg font-medium hover:bg-navy-100 transition-colors hidden sm:block">
                    Download Report
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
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
                            <ArrowUpRight size={14} className="mr-1 text-green-500" />
                            <span className="text-green-600 font-medium">{stat.trend}</span>
                        </p>
                    </Card>
                ))}
            </div>

            {/* Recent Activity / Recommendations Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <Card className="h-64 flex flex-col justify-center items-center bg-gradient-to-br from-white to-gray-50 border border-dashed border-gray-300">
                        <p className="text-gray-400 font-medium mb-2">Coverage Analysis</p>
                        <div className="text-xs text-gray-400 px-4 py-1 bg-gray-100 rounded-full">Coming Soon</div>
                    </Card>
                </div>

                <div>
                    <div className="space-y-4">
                        <Card className="bg-white p-4 hover:shadow-md cursor-pointer group border border-transparent hover:border-navy-100 transition-all">
                            <div className="flex items-center">
                                <div className="bg-navy-50 p-3 rounded-lg mr-4 group-hover:bg-navy-100 transition-colors">
                                    <DollarSign className="text-navy-700 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-navy-900">File a Claim</p>
                                    <p className="text-xs text-gray-500">Submit new documents</p>
                                </div>
                            </div>
                        </Card>

                        <Card className="bg-white p-4 hover:shadow-md cursor-pointer group border border-transparent hover:border-green-100 transition-all">
                            <div className="flex items-center">
                                <div className="bg-green-50 p-3 rounded-lg mr-4 group-hover:bg-green-100 transition-colors">
                                    <TrendingUp className="text-green-700 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-navy-900">Review Policies</p>
                                    <p className="text-xs text-gray-500">Check coverage details</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
