import React from 'react';
import { ShieldCheck, ArrowRight, Activity, PieChart, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Button from '../components/Button';
import Card from '../components/Card';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-offwhite text-gray-800 font-sans selection:bg-navy-200">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-navy-50/50 to-transparent transform skew-x-12 translate-x-20"></div>
                    <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-r from-green-50/50 to-transparent rounded-tr-full"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-navy-50 rounded-full mb-8 animate-fade-in-up">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                        <span className="text-sm font-medium text-navy-800 tracking-wide">AI-Powered Insurance Comparison</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-navy-900 mb-6 leading-tight">
                        Choose insurance that fits <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy-600 to-green-600">your life, not just your fears.</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-gray-600 mb-10 leading-relaxed font-light">
                        Compare plans across top agencies based on your real income, expenses, and lifestyle. No spam, just smart choices.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/login">
                            <Button variant="primary" className="px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center group">
                                Sign In
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/register">
                            <Button variant="ghost" className="px-8 py-4 text-lg text-gray-600 hover:text-navy-900 border-2 border-gray-300 hover:border-navy-900">
                                Create Account
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Why Trust InsureWise?</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">We simplify the complex world of insurance with data-driven insights tailored just for you.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="hover:border-navy-100 border border-transparent transition-all duration-300">
                            <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Activity className="text-navy-700 w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">Smart Comparison</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Algorithmically compare 50+ insurance providers to find the best coverage-to-cost ratio for your specific needs.
                            </p>
                        </Card>

                        <Card className="hover:border-green-100 border border-transparent transition-all duration-300">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <PieChart className="text-green-700 w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">Budget-Based</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We analyze your monthly income and expenses to recommend premiums that won't strain your finances.
                            </p>
                        </Card>

                        <Card className="hover:border-blue-100 border border-transparent transition-all duration-300">
                            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <ShieldCheck className="text-blue-700 w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-navy-900 mb-3">Policy Tracking</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Never miss a renewal. Get timely alerts and track comparisons for better deals when your policy expires.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="py-20 bg-offwhite border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-8">Trusted by insurance seekers worldwide</p>
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Fake logos using text for demo */}
                        <span className="text-2xl font-bold text-navy-800">SecureCo</span>
                        <span className="text-2xl font-bold text-navy-800">LifeGuard</span>
                        <span className="text-2xl font-bold text-navy-800">Assured.io</span>
                        <span className="text-2xl font-bold text-navy-800">PolicyPlus</span>
                        <span className="text-2xl font-bold text-navy-800">CoverWell</span>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-navy-900 text-navy-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-6">
                            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
                                <ShieldCheck className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">InsureWise</span>
                        </div>
                        <p className="text-navy-300 text-sm leading-relaxed">
                            Making insurance simple, transparent, and affordable for everyone.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-navy-300">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Resources</h4>
                        <ul className="space-y-3 text-sm text-navy-300">
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
                        <div className="flex">
                            <input type="email" placeholder="Enter your email" className="bg-navy-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-green-500 w-full" />
                            <button className="bg-green-600 px-4 py-2 rounded-r-lg hover:bg-green-700 transition-colors">
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-navy-800 text-center text-sm text-navy-400">
                    © 2024 InsureWise Inc. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
