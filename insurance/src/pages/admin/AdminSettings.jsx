import React, { useState } from 'react';
import { Save, Lock, Bell, Database, Shield, LogOut } from 'lucide-react';
import Card from '../../components/Card';

const AdminSettings = () => {
    const [settings, setSettings] = useState({
        siteName: 'Insurance Platform',
        email: 'admin@insurance.com',
        maintenanceMode: false,
        emailNotifications: true,
        autoBackup: true,
        backupFrequency: 'daily',
    });

    const [saved, setSaved] = useState(false);

    const handleChange = (field, value) => {
        setSettings(prev => ({ ...prev, [field]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="space-y-8 max-w-4xl">
            {/* General Settings */}
            <Card className="p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-6 flex items-center">
                    <Shield className="mr-2 text-navy-600" size={24} />
                    General Settings
                </h3>
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                        <input
                            type="text"
                            value={settings.siteName}
                            onChange={(e) => handleChange('siteName', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Admin Email</label>
                        <input
                            type="email"
                            value={settings.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Maintenance Mode</label>
                        <input
                            type="checkbox"
                            checked={settings.maintenanceMode}
                            onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
                            className="w-5 h-5 rounded text-navy-600 focus:ring-navy-500 cursor-pointer"
                        />
                    </div>
                </div>
            </Card>

            {/* Notification Settings */}
            <Card className="p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-6 flex items-center">
                    <Bell className="mr-2 text-navy-600" size={24} />
                    Notification Settings
                </h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <label className="text-sm font-medium text-gray-700">Email Notifications</label>
                            <p className="text-xs text-gray-500 mt-1">Receive email alerts for important events</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={settings.emailNotifications}
                            onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                            className="w-5 h-5 rounded text-navy-600 focus:ring-navy-500 cursor-pointer"
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <label className="text-sm font-medium text-gray-700">Alert for High Claims</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-navy-600 focus:ring-navy-500 cursor-pointer" />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Alert for Policy Expiries</label>
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-navy-600 focus:ring-navy-500 cursor-pointer" />
                    </div>
                </div>
            </Card>

            {/* Backup Settings */}
            <Card className="p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-6 flex items-center">
                    <Database className="mr-2 text-navy-600" size={24} />
                    Backup & Database
                </h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Automatic Backups</label>
                        <input
                            type="checkbox"
                            checked={settings.autoBackup}
                            onChange={(e) => handleChange('autoBackup', e.target.checked)}
                            className="w-5 h-5 rounded text-navy-600 focus:ring-navy-500 cursor-pointer"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Backup Frequency</label>
                        <select
                            value={settings.backupFrequency}
                            onChange={(e) => handleChange('backupFrequency', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500"
                        >
                            <option value="hourly">Hourly</option>
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>

                    <button className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                        Create Manual Backup Now
                    </button>
                </div>
            </Card>

            {/* Security Settings */}
            <Card className="p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-6 flex items-center">
                    <Lock className="mr-2 text-navy-600" size={24} />
                    Security
                </h3>
                <div className="space-y-4">
                    <button className="w-full bg-navy-50 text-navy-700 px-4 py-3 rounded-lg hover:bg-navy-100 transition-colors font-medium text-left">
                        Change Admin Password
                    </button>
                    <button className="w-full bg-navy-50 text-navy-700 px-4 py-3 rounded-lg hover:bg-navy-100 transition-colors font-medium text-left">
                        View Security Logs
                    </button>
                    <button className="w-full bg-red-50 text-red-700 px-4 py-3 rounded-lg hover:bg-red-100 transition-colors font-medium flex items-center justify-center">
                        <LogOut className="mr-2" size={18} />
                        Logout All Sessions
                    </button>
                </div>
            </Card>

            {/* Save Button */}
            <div className="flex space-x-4">
                <button
                    onClick={handleSave}
                    className="bg-navy-600 text-white px-6 py-2 rounded-lg hover:bg-navy-700 transition-colors font-medium flex items-center"
                >
                    <Save className="mr-2" size={18} />
                    Save Settings
                </button>
                {saved && (
                    <div className="flex items-center text-green-600 text-sm font-medium">
                        ✓ Settings saved successfully
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminSettings;
