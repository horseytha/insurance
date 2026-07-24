import React, { useState } from 'react';
import { Search, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import Card from '../../components/Card';

const AdminClaims = () => {
    const [filter, setFilter] = useState('all');

    const claims = [
        { id: 1, claimNumber: "CLM-001", policy: "POL-001", user: "John Doe", amount: "₹50,000", status: "Approved", date: "2025-04-15" },
        { id: 2, claimNumber: "CLM-002", policy: "POL-002", user: "Sarah Smith", amount: "₹75,000", status: "Pending", date: "2025-05-01" },
        { id: 3, claimNumber: "CLM-003", policy: "POL-004", user: "Emma Wilson", amount: "₹30,000", status: "Approved", date: "2025-04-20" },
        { id: 4, claimNumber: "CLM-004", policy: "POL-003", user: "Mike Johnson", amount: "₹45,000", status: "Rejected", date: "2025-03-10" },
        { id: 5, claimNumber: "CLM-005", policy: "POL-001", user: "John Doe", amount: "₹25,000", status: "Pending", date: "2025-05-05" },
    ];

    const filteredClaims = claims.filter(c => {
        if (filter === 'approved') return c.status === 'Approved';
        if (filter === 'pending') return c.status === 'Pending';
        if (filter === 'rejected') return c.status === 'Rejected';
        return true;
    });

    const stats = [
        { label: "Total Claims", value: claims.length },
        { label: "Approved", value: claims.filter(c => c.status === 'Approved').length },
        { label: "Pending", value: claims.filter(c => c.status === 'Pending').length },
        { label: "Rejected", value: claims.filter(c => c.status === 'Rejected').length },
    ];

    const getStatusIcon = (status) => {
        if (status === 'Approved') return <CheckCircle size={16} className="text-green-600" />;
        if (status === 'Rejected') return <XCircle size={16} className="text-red-600" />;
        return <Clock size={16} className="text-yellow-600" />;
    };

    return (
        <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-4">
                        <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                        <p className="text-2xl font-bold text-navy-900 mt-2">{stat.value}</p>
                    </Card>
                ))}
            </div>

            {/* Claims Table */}
            <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-navy-900">Claims Management</h3>
                </div>

                {/* Filters */}
                <div className="flex space-x-2 mb-6">
                    {['all', 'approved', 'pending', 'rejected'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors ${
                                filter === f
                                    ? 'bg-navy-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative mb-6">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search claims..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-navy-500"
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Claim Number</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Policy</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredClaims.map((claim) => (
                                <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-sm font-medium text-navy-900">{claim.claimNumber}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{claim.policy}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{claim.user}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{claim.amount}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center w-fit ${
                                            claim.status === 'Approved' 
                                                ? 'bg-green-100 text-green-700' 
                                                : claim.status === 'Rejected'
                                                ? 'bg-red-100 text-red-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {getStatusIcon(claim.status)}
                                            <span className="ml-1">{claim.status}</span>
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{claim.date}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <button className="text-blue-600 hover:text-blue-900 transition-colors">
                                            <Eye size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AdminClaims;
