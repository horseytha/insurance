import React from 'react';
import { Calendar, AlertTriangle, Download, FileText } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { userPolicies } from '../../data/mockData';

const MyPolicies = () => {
    return (
        <div className="space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-navy-800">Your Active Portfolio</h2>
                <Button variant="outline" className="text-sm py-2">Add Existing Policy</Button>
            </div>

            <div className="grid gap-6">
                {userPolicies.map((policy) => (
                    <Card key={policy.id} className="border-l-4 border-l-navy-500 group">
                        <div className="flex flex-col md:flex-row justify-between gap-6">

                            <div className="flex-1">
                                <div className="flex items-center justify-between md:justify-start mb-2">
                                    <h3 className="text-lg font-bold text-navy-900 md:mr-4">{policy.name}</h3>
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${policy.status === 'Active' ? 'bg-green-100 text-green-700' :
                                            policy.status === 'Expiring Soon' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {policy.status}
                                    </span>
                                </div>
                                <p className="text-gray-500 text-sm mb-4">{policy.agency} • {policy.type}</p>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                                    <div>
                                        <p className="text-gray-400 text-xs">Policy No.</p>
                                        <p className="font-medium text-navy-800">{policy.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Coverage</p>
                                        <p className="font-medium text-navy-800">₹{policy.coverage.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Renewal Date</p>
                                        <div className="flex items-center font-medium text-navy-800">
                                            <Calendar size={14} className="mr-1 text-navy-400" />
                                            {policy.renewalDate}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Premium</p>
                                        <p className="font-medium text-navy-800">₹{policy.premium}/mo</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 gap-3">
                                <Button variant="ghost" className="text-sm px-3 py-2 text-navy-600 hover:bg-navy-50 w-full md:w-auto flex items-center justify-center">
                                    <Download size={16} className="mr-2" /> Document
                                </Button>
                                {policy.status === 'Expiring Soon' || policy.status === 'Expired' ? (
                                    <Button variant="primary" className="text-sm py-2 w-full md:w-auto bg-red-600 hover:bg-red-700 border-red-600">
                                        Renew Now
                                    </Button>
                                ) : (
                                    <Button variant="secondary" className="text-sm py-2 w-full md:w-auto">
                                        View Details
                                    </Button>
                                )}
                            </div>

                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default MyPolicies;
