import React from 'react';
import { FileText, AlertCircle, CheckCircle, Clock, Search, Filter } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { claimsData } from '../../data/mockData';

const ClaimsTracker = () => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Approved': return 'bg-green-100 text-green-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            case 'Under Review': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved': return <CheckCircle size={16} className="mr-1" />;
            case 'Rejected': return <AlertCircle size={16} className="mr-1" />;
            case 'Under Review': return <Clock size={16} className="mr-1" />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Actions Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1 w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by Claim ID or Policy"
                        className="pl-9 pr-4 py-2 w-full border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
                    />
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" className="flex items-center text-sm py-2 px-3">
                        <Filter size={16} className="mr-2" /> Filter
                    </Button>
                    <Button variant="primary" className="flex items-center text-sm py-2 px-4 shadow-md bg-navy-900 hover:bg-navy-800">
                        <FileText size={16} className="mr-2" /> New Claim
                    </Button>
                </div>
            </div>

            {/* Claims List */}
            <div className="bg-white rounded-xl shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Claim Details</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {claimsData.map((claim) => (
                                <tr key={claim.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="bg-navy-50 p-2 rounded-lg mr-3 text-navy-600 hidden sm:block">
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-navy-900">{claim.policy}</p>
                                                <p className="text-xs text-gray-500">ID: {claim.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {claim.date}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-navy-900">
                                        ₹{claim.amount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                                            {getStatusIcon(claim.status)}
                                            {claim.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-navy-600 hover:text-navy-900 text-sm font-medium hover:underline">
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {claimsData.length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                        No claims found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClaimsTracker;
