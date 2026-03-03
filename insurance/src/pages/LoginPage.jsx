import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const LoginPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            navigate('/dashboard');
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-50 to-offwhite relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-navy-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-50 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="w-full max-w-md px-4 relative z-10 animate-fade-in-up">

                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-4 group">
                        <div className="w-12 h-12 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
                            <ShieldCheck className="text-white w-7 h-7" />
                        </div>
                    </Link>
                    <h2 className="text-3xl font-bold text-navy-900">Welcome Back</h2>
                    <p className="text-gray-500 mt-2">Sign in to manage your insurance portfolio</p>
                </div>

                <Card className="shadow-soft-lg border-t-4 border-navy-900 p-8 sm:p-10 transform hover:scale-[1.01] transition-transform duration-500">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="alex@example.com"
                            icon={Mail}
                            className="mb-4"
                        />

                        <div>
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={Lock}
                            />
                            <div className="flex justify-end mt-2">
                                <a href="#" className="text-xs text-navy-600 hover:text-navy-900 font-medium transition-colors">Forgot password?</a>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            disabled={loading}
                            className="py-3 text-lg shadow-lg hover:shadow-xl mt-2 flex justify-center items-center group bg-gradient-to-r from-navy-900 to-navy-800"
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                                <>
                                    Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                        <p className="text-sm text-gray-500 bg-gray-50 py-2 px-4 rounded-lg inline-block border border-gray-100">
                            <span className="font-semibold text-navy-700">Demo Mode:</span> No real login required. Just click Sign In.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default LoginPage;
