
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-primary-dark text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex flex-col">
                            <span className="text-2xl font-serif font-bold text-white tracking-tight">
                                NATHAN KING
                            </span>
                            <span className="text-xs tracking-[0.2em] font-medium uppercase text-secondary">
                                Real Estate Group
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Trusted real estate partners in California. Committed to making your home buying and selling journey smooth, stress-free, and successful.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif font-medium mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {['Home', 'Services', 'Featured Homes', 'Reviews', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                            <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors text-sm">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-serif font-medium mb-6">Our Services</h3>
                        <ul className="space-y-4">
                            {['Home Selling', 'Home Buying', 'Market Evaluation', 'Relocation Guidance', 'Investment Properties'].map((item) => (
                                <li key={item}>
                                    <a href="#services" className="text-gray-400 hover:text-secondary transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-serif font-medium mb-6">Contact Us</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-3">
                                <MapPin className="text-secondary shrink-0 mt-1" size={18} />
                                <span className="text-gray-400 text-sm leading-relaxed">
                                    7600 N Ingram Ave Ste 231,<br />Fresno, CA 93711, USA
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="text-secondary shrink-0" size={18} />
                                <a href="tel:+15593960000" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    +1 559-396-0000
                                </a>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="text-secondary shrink-0" size={18} />
                                <a href="mailto:info@kingrealestate.group" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    info@kingrealestate.group
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center md:flex md:justify-between md:items-center">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} Nathan King Real Estate Group. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs mt-2 md:mt-0">
                        DRE #01234567 • Designed for Premium Excellence
                    </p>
                </div>
            </div>
        </footer>
    );
};
