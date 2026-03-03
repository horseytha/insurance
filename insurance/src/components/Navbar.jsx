import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, User } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navbarClass = scrolled
        ? 'bg-white/90 backdrop-blur-md shadow-sm'
        : 'bg-transparent';

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navbarClass}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                            <ShieldCheck className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-navy-900 tracking-tight">InsureWise</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/features" className="text-gray-600 hover:text-navy-900 font-medium transition-colors">Features</NavLink>
                        <NavLink to="/how-it-works" className="text-gray-600 hover:text-navy-900 font-medium transition-colors">How it Works</NavLink>
                        <NavLink to="/about" className="text-gray-600 hover:text-navy-900 font-medium transition-colors">About Us</NavLink>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link to="/login">
                            <button className="text-navy-900 font-medium hover:text-navy-700 transition-colors px-4 py-2">
                                Login
                            </button>
                        </Link>
                        <Link to="/login">
                            <Button variant="primary" className="rounded-full px-6 py-2.5 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                                Get Started
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
