import React from 'react';
import { PieChart, DollarSign, Target, ArrowUpRight } from 'lucide-react';
import Card from '../../components/Card';
import { budgetBreakdown, mockUser } from '../../data/mockData';

const BudgetProfile = () => {
    // Calculate total including insurance
    const totalExpenses = mockUser.monthlyExpenses + mockUser.insuranceBudget;
    const savingsRate = ((mockUser.monthlyIncome - totalExpenses) / mockUser.monthlyIncome) * 100;

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Budget Overview Card */}
                <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                    <div>
                        <h2 className="text-xl font-bold mb-1 opacity-90">Financial Health Score</h2>
                        <p className="text-navy-200 text-sm mb-6">Based on your income, expenses & insurance coverage</p>

                        <div className="flex items-end mb-2">
                            <span className="text-6xl font-bold">85</span>
                            <span className="text-2xl text-navy-300 mb-2 ml-1">/100</span>
                        </div>

                        <div className="inline-flex items-center px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">
                            <ArrowUpRight size={14} className="mr-1" /> Excellent
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-navy-700/50">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-navy-200">Savings Rate</span>
                            <span className="font-bold">{savingsRate.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-navy-950/50 rounded-full h-2 mt-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${savingsRate}%` }}></div>
                        </div>
                    </div>
                </Card>

                {/* Breakdown Card */}
                <Card>
                    <h3 className="text-lg font-bold text-navy-900 mb-6 flex items-center">
                        <PieChart className="mr-2 text-navy-500" size={20} />
                        Monthly Allocation
                    </h3>

                    <div className="space-y-4">
                        {budgetBreakdown.map((item, index) => (
                            <div key={index} className="group">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-gray-700">{item.category}</span>
                                    <span className="font-bold text-navy-900">₹{item.amount.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                    <div className={`h-2.5 rounded-full ${item.color} w-[${(item.amount / mockUser.monthlyIncome * 100)}%] transition-all duration-500 transform origin-left scale-x-0 group-hover:scale-x-100 animate-slide-in`} style={{ width: `${(item.amount / mockUser.monthlyIncome * 100)}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Recommendations */}
            <div>
                <h3 className="text-xl font-bold text-navy-900 mb-4">Budget Recommendations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-green-50 border border-green-100">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                            <Target className="text-green-600" size={20} />
                        </div>
                        <h4 className="font-bold text-navy-900 mb-2">Increase Term Coverage</h4>
                        <p className="text-sm text-gray-600">Your current coverage is 5x annual income. Recommended is 10x-12x for optimal security.</p>
                    </Card>

                    <Card className="bg-blue-50 border border-blue-100">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                            <Shield className="text-blue-600" size={20} />
                        </div>
                        <h4 className="font-bold text-navy-900 mb-2">Health Policy Top-up</h4>
                        <p className="text-sm text-gray-600">Consider a super top-up plan to cover rising medical costs beyond your base policy.</p>
                    </Card>

                    <Card className="bg-orange-50 border border-orange-100">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                            <DollarSign className="text-orange-600" size={20} />
                        </div>
                        <h4 className="font-bold text-navy-900 mb-2">Tax Efficiency</h4>
                        <p className="text-sm text-gray-600">You can save up to ₹15,000 more in taxes by maximizing Section 80D deductions.</p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default BudgetProfile;
