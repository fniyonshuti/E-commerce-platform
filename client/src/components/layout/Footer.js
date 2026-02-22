import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' }
    ];

    const categories = [
        { name: 'Office Chairs', path: '/products?category=office-chairs' },
        { name: 'Office Desks', path: '/products?category=office-desks' },
        { name: 'Conference Tables', path: '/products?category=conference-tables' },
        { name: 'Dining Tables', path: '/products?category=dining-tables' },
        { name: 'Storage Solutions', path: '/products?category=storage' },
        { name: 'Accessories', path: '/products?category=accessories' }
    ];

    const socialLinks = [
        { name: 'Facebook', icon: FiFacebook, url: 'https://facebook.com' },
        { name: 'Twitter', icon: FiTwitter, url: 'https://twitter.com' },
        { name: 'Instagram', icon: FiInstagram, url: 'https://instagram.com' },
        { name: 'LinkedIn', icon: FiLinkedin, url: 'https://linkedin.com' }
    ];

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">F</span>
                            </div>
                            <span className="text-xl font-bold">FurnitureHub</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Premium office and table furniture for modern workspaces. Quality, comfort, and style for your professional environment.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-primary-400 transition-colors"
                                    aria-label={social.name}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Categories</h3>
                        <ul className="space-y-2">
                            {categories.map((category) => (
                                <li key={category.name}>
                                    <Link
                                        to={category.path}
                                        className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                                    >
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Us</h3>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                                <FiMapPin className="text-primary-400" size={18} />
                                <span className="text-gray-300 text-sm">
                                    123 Furniture Street<br />
                                    Design District, NY 10001
                                </span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <FiPhone className="text-primary-400" size={18} />
                                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <FiMail className="text-primary-400" size={18} />
                                <span className="text-gray-300 text-sm">info@furniturehub.com</span>
                            </div>
                        </div>

                        {/* Newsletter Signup */}
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold mb-2">Newsletter</h4>
                            <p className="text-gray-300 text-xs mb-3">
                                Subscribe for updates and exclusive offers
                            </p>
                            <form className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-1 px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-r-lg transition-colors"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-8 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-gray-400 text-sm">
                            © {currentYear} FurnitureHub. All rights reserved.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <Link to="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Terms of Service
                            </Link>
                            <Link to="/shipping" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Shipping Info
                            </Link>
                            <Link to="/returns" className="text-gray-400 hover:text-primary-400 transition-colors">
                                Returns
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer; 