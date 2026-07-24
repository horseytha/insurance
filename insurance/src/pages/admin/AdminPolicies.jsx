import React, { useState } from 'react';
import { Search, Eye, Edit2, Trash2 } from 'lucide-react';
import Card from '../../components/Card';

const AdminPolicies = () => {
    const [filter, setFilter] = useState('all');

    const policies = [
        { id: 1, policyNumber: "POL-001", user: "John Doe", type: "Health", premium: "₹5,000", status: "Active", issueDate: "2025-01-15" },
        { id: 2, policyNumber: "POL-002", user: "Sarah Smith", type: "Life", premium: "₹8,000", status: "Active", issueDate: "2025-02-20" },
        { id: 3, policyNumber: "POL-003", user: "Mike Johnson", type: "Auto", premium: "₹3,500", status: "Expired", issueDate: "2024-03-10" },
        { id: 4, policyNumber: "POL-004", user: "Emma Wilson", type: "Health", premium: "₹6,000", status: "Active", issueDate: "2025-04-05" },
        { id: 5, policyNumber: "POL-005", user: "David Brown", type: "Life", premium: "₹10,000", status: "Pending", issueDate: "2025-05-01" },
    ];

    const filteredPolicies = policies.filter(p => {
        if (filter === 'active') return p.status === 'Active';
        if (filter === 'expired') return p.status === 'Expired';
        if (filter === 'pending') return p.status === 'Pending';
        return true;
    });

    const stats = [
        { label: "Total Policies", value: policies.length },
        { label: "Active", value: policies.filter(p => p.status === 'Active').length },
        { label: "Expired", value: policies.filter(p => p.status === 'Expired').length },
    ];

    return (
        <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-4">
                        <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                        <p className="text-2xl font-bold text-navy-900 mt-2">{stat.value}</p>
                    </Card>
                ))}
            </div>

            {/* Policies Table */}
            <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-navy-900">All Policies</h3>
                    <button className="bg-navy-600 text-white px-4 py-2 rounded-lg hover:bg-navy-700 transition-colors">
                        Create Policy
                    </button>
                </div>

                {/* Filters */}
                <div className="flex space-x-2 mb-6">
                    {['all', 'active', 'expired', 'pending'].map((f) => (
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
                        placeholder="Search policies..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-navy-500"
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Policy Number</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Premium</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Issue Date</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPolicies.map((policy) => (
                                <tr key={policy.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-sm font-medium text-navy-900">{policy.policyNumber}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{policy.user}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{policy.type}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{policy.premium}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            policy.status === 'Active' 
                                                ? 'bg-green-100 text-green-700' 
                                                : policy.status === 'Expired'
                                                ? 'bg-red-100 text-red-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {policy.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{policy.issueDate}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <div className="flex space-x-2">
                                            <button className="text-blue-600 hover:text-blue-900 transition-colors">
                                                <Eye size={16} />
                                            </button>
                                            <button className="text-gray-600 hover:text-gray-900 transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                        </div>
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

export default AdminPolicies;
