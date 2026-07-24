import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const navigate = useNavigate();
    const { userLogin, adminLogin, loading, error } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        adminUsername: '',
    });
    const [isAdminLogin, setIsAdminLogin] = useState(false);
    const [loginError, setLoginError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoginError('');

        try {
            if (isAdminLogin) {
                if (!formData.adminUsername || !formData.password) {
                    setLoginError('Please provide admin username and password');
                    return;
                }
                await adminLogin(formData.adminUsername, formData.password);
                setTimeout(() => navigate('/admin-dashboard'), 100);
            } else {
                if (!formData.email || !formData.password) {
                    setLoginError('Please provide email and password');
                    return;
                }
                await userLogin(formData.email, formData.password);
                setTimeout(() => navigate('/dashboard'), 100);
            }
        } catch (err) {
            setLoginError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-50 to-offwhite relative overflow-hidden">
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
                    {loginError && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                            <AlertCircle className="text-red-600 w-5 h-5 mt-0.5 flex-shrink-0" />
                            <p className="text-red-700 text-sm">{loginError}</p>
                        </div>
                    )}

                    <div className="flex gap-4 mb-8">
                        <button
                            type="button"
                            onClick={() => {
                                setIsAdminLogin(false);
                                setLoginError('');
                                setFormData({ email: '', password: '', adminUsername: '' });
                            }}
                            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                                !isAdminLogin
                                    ? 'bg-navy-900 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            User Login
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setIsAdminLogin(true);
                                setLoginError('');
                                setFormData({ email: '', password: '', adminUsername: '' });
                            }}
                            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                                isAdminLogin
                                    ? 'bg-navy-900 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            Admin Login
                        </button>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {isAdminLogin ? (
                            <Input
                                label="Admin Username"
                                type="text"
                                placeholder="Enter admin username"
                                name="adminUsername"
                                value={formData.adminUsername}
                                onChange={handleInputChange}
                                icon={Mail}
                                className="mb-4"
                            />
                        ) : (
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="alex@example.com"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                icon={Mail}
                                className="mb-4"
                            />
                        )}

                        <div>
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                icon={Lock}
                            />
                            {!isAdminLogin && (
                                <div className="flex justify-end mt-2">
                                    <a href="#" className="text-xs text-navy-600 hover:text-navy-900 font-medium transition-colors">Forgot password?</a>
                                </div>
                            )}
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
                        <p className="text-sm text-gray-500 bg-blue-50 py-2 px-4 rounded-lg inline-block border border-blue-200">
                            <span className="font-semibold text-blue-700">Demo Credentials:</span><br/>
                            User: user@example.com | Admin: admin1
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default LoginPage;
