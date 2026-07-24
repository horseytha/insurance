import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import Card from '../../components/Card';

const AdminTransactions = () => {
    const [filter, setFilter] = useState('all');

    const transactions = [
        { id: 1, transactionId: "TXN-001", user: "John Doe", type: "Premium Payment", amount: "₹5,000", status: "Completed", date: "2025-05-08" },
        { id: 2, transactionId: "TXN-002", user: "Sarah Smith", type: "Claim Payout", amount: "₹75,000", status: "Completed", date: "2025-05-07" },
        { id: 3, transactionId: "TXN-003", user: "Emma Wilson", type: "Premium Payment", amount: "₹6,000", status: "Pending", date: "2025-05-06" },
        { id: 4, transactionId: "TXN-004", user: "Mike Johnson", type: "Refund", amount: "₹3,500", status: "Completed", date: "2025-05-05" },
        { id: 5, transactionId: "TXN-005", user: "David Brown", type: "Premium Payment", amount: "₹10,000", status: "Failed", date: "2025-05-04" },
    ];

    const filteredTransactions = transactions.filter(t => {
        if (filter === 'completed') return t.status === 'Completed';
        if (filter === 'pending') return t.status === 'Pending';
        if (filter === 'failed') return t.status === 'Failed';
        return true;
    });

    const stats = [
        { label: "Total Transactions", value: transactions.length },
        { label: "Completed", value: transactions.filter(t => t.status === 'Completed').length },
        { label: "Pending", value: transactions.filter(t => t.status === 'Pending').length },
    ];

    const getTransactionIcon = (type) => {
        if (type === 'Claim Payout' || type === 'Refund') {
            return <ArrowDownLeft size={16} className="text-red-600" />;
        }
        return <ArrowUpRight size={16} className="text-green-600" />;
    };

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

            {/* Transactions Table */}
            <Card className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-navy-900">Financial Transactions</h3>
                    <button className="bg-navy-600 text-white px-4 py-2 rounded-lg hover:bg-navy-700 transition-colors">
                        Export Report
                    </button>
                </div>

                {/* Filters */}
                <div className="flex space-x-2 mb-6">
                    {['all', 'completed', 'pending', 'failed'].map((f) => (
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
                        placeholder="Search transactions..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-navy-500"
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Transaction ID</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((txn) => (
                                <tr key={txn.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-4 text-sm font-medium text-navy-900">{txn.transactionId}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{txn.user}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600 flex items-center">
                                        {getTransactionIcon(txn.type)}
                                        <span className="ml-2">{txn.type}</span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{txn.amount}</td>
                                    <td className="py-3 px-4 text-sm">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            txn.status === 'Completed' 
                                                ? 'bg-green-100 text-green-700' 
                                                : txn.status === 'Failed'
                                                ? 'bg-red-100 text-red-700'
                                                : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {txn.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{txn.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AdminTransactions;
