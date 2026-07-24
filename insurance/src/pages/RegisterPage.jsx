import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, User, MapPin, Phone, ArrowRight, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { authAPI } from '../api/apiClient';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        address: '',
        city: '',
        state: '',
        zip_code: '',
        phone_number: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all required fields');
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return false;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return false;
        }

        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            setError('Please enter a valid email address');
            return false;
        }

        return true;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            return;
        }

        setLoading(true);
        try {
            const response = await authAPI.userRegister({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                address: formData.address || '123 Main St',
                city: formData.city || 'New York',
                state: formData.state || 'NY',
                zip_code: formData.zip_code || '10001',
                phone_number: formData.phone_number || '555-0000',
            });

            const { token, user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('role', 'user');

            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-50 to-offwhite relative overflow-hidden py-12">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-navy-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-50 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="w-full max-w-2xl px-4 relative z-10 animate-fade-in-up">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center space-x-2 mb-4 group">
                        <div className="w-12 h-12 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
                            <ShieldCheck className="text-white w-7 h-7" />
                        </div>
                    </Link>
                    <h2 className="text-3xl font-bold text-navy-900">Create Account</h2>
                    <p className="text-gray-500 mt-2">Join InsureWise to find your perfect insurance plan</p>
                </div>

                <Card className="shadow-soft-lg border-t-4 border-navy-900 p-8 sm:p-10">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                            <AlertCircle className="text-red-600 w-5 h-5 mt-0.5 flex-shrink-0" />
                            <p className="text-red-700 text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Username"
                                type="text"
                                placeholder="john_doe"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                icon={User}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="john@example.com"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                icon={Mail}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                icon={Lock}
                            />
                            <Input
                                label="Confirm Password"
                                type="password"
                                placeholder="••••••••"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                icon={Lock}
                            />
                        </div>

                        <Input
                            label="Address (Optional)"
                            type="text"
                            placeholder="123 Main Street"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            icon={MapPin}
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Input
                                label="City (Optional)"
                                type="text"
                                placeholder="New York"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                            />
                            <Input
                                label="State (Optional)"
                                type="text"
                                placeholder="NY"
                                name="state"
                                value={formData.state}
                                onChange={handleInputChange}
                            />
                            <Input
                                label="Zip Code (Optional)"
                                type="text"
                                placeholder="10001"
                                name="zip_code"
                                value={formData.zip_code}
                                onChange={handleInputChange}
                            />
                        </div>

                        <Input
                            label="Phone Number (Optional)"
                            type="tel"
                            placeholder="555-0000"
                            name="phone_number"
                            value={formData.phone_number}
                            onChange={handleInputChange}
                            icon={Phone}
                        />

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            disabled={loading}
                            className="py-3 text-lg shadow-lg hover:shadow-xl mt-6 flex justify-center items-center group bg-gradient-to-r from-navy-900 to-navy-800"
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                                <>
                                    Create Account <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="text-navy-900 font-semibold hover:text-navy-700 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default RegisterPage;
