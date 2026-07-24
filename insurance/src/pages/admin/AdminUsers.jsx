import React, { useState } from 'react';
import { Search, Edit2, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import Card from '../../components/Card';

const AdminUsers = () => {
    const [filter, setFilter] = useState('all');

    const users = [
        { id: 1, name: "John Doe", email: "john@example.com", phone: "9876543210", joinDate: "2025-01-15", status: "Active", policies: 3 },
        { id: 2, name: "Sarah Smith", email: "sarah@example.com", phone: "9876543211", joinDate: "2025-02-20", status: "Active", policies: 2 },
        { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "9876543212", joinDate: "2025-03-10", status: "Inactive", policies: 1 },
        { id: 4, name: "Emma Wilson", email: "emma@example.com", phone: "9876543213", joinDate: "2025-04-05", status: "Active", policies: 4 },
        { id: 5, name: "David Brown", email: "david@example.com", phone: "9876543214", joinDate: "2025-04-25", status: "Pending", policies: 0 },
        { id: 6, name: "Lisa Anderson", email: "lisa@example.com", phone: "9876543215", joinDate: "2025-05-01", status: "Active", policies: 2 },
    ];

    const filteredUsers = users.filter(user => {
        if (filter === 'active') return user.status === 'Active';
        if (filter === 'inactive') return user.status === 'Inactive';
        if (filter === 'pending') return user.status === 'Pending';
        return true;
    });

    const stats = [
        { label: "Total Users", value: users.length },
        { label: "Active Users", value: users.filter(u => u.status === 'Active').length },
        { label: "Inactive Users", value: users.filter(u => u.status === 'Inactive').length },
        { label: "Pending Approvals", value: users.filter(u => u.status === 'Pending').length },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-4">
                        <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                        <p className="text-2xl font-bold text-navy-900 mt-2">{stat.value}</p>
                    </Card>
                ))}
            </div>

            {/* Users Table */}
            <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-navy-900">User Management</h3>
                    <button className="bg-navy-600 text-white px-4 py-2 rounded-lg hover:bg-navy-700 transition-colors">
                        Add User
                    </button>
                </div>

                {/* Filters */}
                <div className="flex space-x-2 mb-6">
                    {['all', 'active', 'inactive', 'pending'].map((f) => (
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
                        placeholder="Search users..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-navy-500"
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Phone</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Join Date</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Policies</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-sm text-navy-900 font-medium">{user.name}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{user.phone}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{user.joinDate}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{user.policies}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center w-fit ${
                                            user.status === 'Active' 
                                                ? 'bg-green-100 text-green-700' 
                                                : user.status === 'Inactive'
                                                ? 'bg-gray-100 text-gray-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {user.status === 'Active' && <CheckCircle size={14} className="mr-1" />}
                                            {user.status === 'Pending' && <AlertCircle size={14} className="mr-1" />}
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm">
                                        <div className="flex space-x-2">
                                            <button className="text-blue-600 hover:text-blue-900 transition-colors">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="text-red-600 hover:text-red-900 transition-colors">
                                                <Trash2 size={16} />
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

export default AdminUsers;
