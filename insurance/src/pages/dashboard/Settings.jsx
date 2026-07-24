import React from 'react';
import { User, Mail, Phone, MapPin, Bell, Shield, LogOut } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const displayName = user?.username || user?.email || 'User';
    const userInitial = displayName.charAt(0).toUpperCase();

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Sidebar */}
                <div className="md:col-span-1 space-y-6">
                    <Card className="text-center p-6">
                        <div className="relative inline-block mb-4">
                            <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg mx-auto bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center text-white font-bold text-3xl">
                                {userInitial}
                            </div>
                            <button className="absolute bottom-0 right-0 bg-navy-900 text-white p-2 rounded-full shadow-md hover:bg-navy-800 transition-colors">
                                <User size={14} />
                            </button>
                        </div>
                        <h3 className="text-xl font-bold text-navy-900">{displayName}</h3>
                        <p className="text-sm text-gray-500 mb-4">Member</p>

                        <div className="flex justify-center space-x-2 mb-6">
                            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">Active</span>
                        </div>

                        <Button 
                            onClick={handleLogout}
                            variant="outline" 
                            className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 flex items-center justify-center"
                        >
                            <LogOut size={16} className="mr-2" />
                            Sign Out
                        </Button>
                    </Card>

                    <div className="bg-white rounded-xl shadow-soft p-2">
                        <button className="w-full text-left px-4 py-3 rounded-lg bg-navy-50 text-navy-900 font-medium text-sm flex items-center mb-1">
                            <User size={18} className="mr-3 opacity-70" /> Personal Info
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-600 font-medium text-sm flex items-center mb-1 transition-colors">
                            <Shield size={18} className="mr-3 opacity-70" /> Security
                        </button>
                        <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 text-gray-600 font-medium text-sm flex items-center transition-colors">
                            <Bell size={18} className="mr-3 opacity-70" /> Notifications
                        </button>
                    </div>
                </div>

                {/* Main Settings Form */}
                <div className="md:col-span-2 space-y-6">
                    <Card title="Personal Information">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-navy-900">Personal Information</h3>
                            <Button variant="ghost" className="text-sm text-navy-600">Edit</Button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="Username" value={user?.username || 'N/A'} icon={User} readOnly />
                                <Input label="Email Address" value={user?.email || 'N/A'} icon={Mail} readOnly />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="Phone Number" value={user?.phone_number || 'N/A'} icon={Phone} readOnly />
                                <Input label="City" value={user?.city || 'N/A'} icon={MapPin} readOnly />
                            </div>

                            <div className="pt-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                                <textarea
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all duration-300 resize-none h-24 text-gray-600"
                                    value={user?.address || 'N/A'}
                                    readOnly
                                ></textarea>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-navy-900">Preferences</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <div>
                                    <p className="font-medium text-navy-900">Email Notifications</p>
                                    <p className="text-xs text-gray-500">Receive policy updates via email</p>
                                </div>
                                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input type="checkbox" name="toggle" id="toggle1" className="bg-gray-200 block overflow-hidden h-6 rounded-full cursor-pointer w-full appearance-none checked:bg-green-500 transition-colors duration-200" defaultChecked />
                                    <label htmlFor="toggle1" className="absolute top-0 left-0 block h-6 w-6 rounded-full bg-white shadow-md cursor-pointer transform translate-x-4 transition-transform duration-200 pointer-events-none"></label>
                                </div>
                            </div>

                            <div className="flex items-center justify-between py-2">
                                <div>
                                    <p className="font-medium text-navy-900">Dark Mode</p>
                                    <p className="text-xs text-gray-500">Switch to dark theme</p>
                                </div>
                                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input type="checkbox" name="toggle" id="toggle2" className="bg-gray-200 block overflow-hidden h-6 rounded-full cursor-pointer w-full appearance-none checked:bg-navy-900 transition-colors duration-200" />
                                    <label htmlFor="toggle2" className="absolute top-0 left-0 block h-6 w-6 rounded-full bg-white shadow-md cursor-pointer transform translate-x-0 transition-transform duration-200 pointer-events-none"></label>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Settings;
