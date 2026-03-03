import React, { useState } from 'react';
import { IndianRupee, PieChart, Shield, CheckCircle } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { insurancePlans } from '../../data/mockData';

const CompareInsurance = () => {
    const [income, setIncome] = useState(75000);
    const [expenses, setExpenses] = useState(45000);
    const [risk, setRisk] = useState('Medium');
    const [showResults, setShowResults] = useState(false);

    const handleCompare = (e) => {
        e.preventDefault();
        setShowResults(true);
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Comparison Form */}
                <div className="lg:col-span-1">
                    <Card className="sticky top-24 border-t-4 border-navy-600">
                        <h3 className="text-xl font-bold text-navy-900 mb-6">Your Preferences</h3>
                        <form onSubmit={handleCompare} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Monthly Income: ₹{income.toLocaleString()}
                                </label>
                                <input
                                    type="range"
                                    min="20000"
                                    max="500000"
                                    step="5000"
                                    value={income}
                                    onChange={(e) => setIncome(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-navy-600"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Monthly Expenses: ₹{expenses.toLocaleString()}
                                </label>
                                <input
                                    type="range"
                                    min="10000"
                                    max="300000"
                                    step="5000"
                                    value={expenses}
                                    onChange={(e) => setExpenses(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">Risk Appetite</label>
                                <div className="flex bg-gray-100 p-1 rounded-lg">
                                    {['Low', 'Medium', 'High'].map((level) => (
                                        <button
                                            key={level}
                                            type="button"
                                            onClick={() => setRisk(level)}
                                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${risk === level
                                                    ? 'bg-white text-navy-900 shadow-sm'
                                                    : 'text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button type="submit" fullWidth variant="primary" className="mt-4">
                                Find Best Plans
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* Results Section */}
                <div className="lg:col-span-2 space-y-6">
                    {!showResults ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-xl border-2 border-dashed border-gray-200">
                            <div className="w-16 h-16 bg-navy-50 rounded-full flex items-center justify-center mb-4">
                                <Shield className="text-navy-300 w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-500">Ready to Compare</h3>
                            <p className="text-gray-400 max-w-xs mt-2">Adjust your preferences on the left to see personalized insurance recommendations.</p>
                        </div>
                    ) : (
                        insurancePlans.map((plan) => (
                            <Card key={plan.id} className="relative overflow-hidden group hover:border-navy-200 border border-transparent transition-all">
                                {plan.recommended && (
                                    <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg shadow-sm z-10">
                                        Best Match
                                    </div>
                                )}

                                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <h3 className="text-xl font-bold text-navy-900">{plan.name}</h3>
                                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full font-medium border border-gray-200">{plan.type}</span>
                                        </div>
                                        <p className="text-gray-500 text-sm mb-4">{plan.agency}</p>

                                        <div className="flex flex-wrap gap-2">
                                            {plan.features.map((feature, i) => (
                                                <span key={i} className="flex items-center text-xs text-navy-700 bg-navy-50 px-2 py-1 rounded-md">
                                                    <CheckCircle size={12} className="mr-1 text-green-500" />
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 md:w-48">
                                        <div className="text-left md:text-right mb-0 md:mb-3">
                                            <p className="text-xs text-gray-400">Premium</p>
                                            <p className="text-2xl font-bold text-navy-900">₹{plan.premium}<span className="text-sm font-normal text-gray-400">/mo</span></p>
                                        </div>
                                        <Button variant={plan.recommended ? "primary" : "secondary"} className="w-full md:w-auto text-sm py-2">
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompareInsurance;
