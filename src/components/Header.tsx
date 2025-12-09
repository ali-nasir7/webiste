import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'Featured Homes', href: '#featured' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex flex-col">
                    <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors ${isScrolled ? 'text-primary' : 'text-white'
                        }`}>
                        NATHAN KING
                    </span>
                    <span className={`text-[10px] md:text-xs tracking-[0.2em] font-medium uppercase transition-colors ${isScrolled ? 'text-secondary-dark' : 'text-white/80'
                        }`}>
                        Real Estate Group
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium tracking-wide transition-colors hover:text-secondary ${isScrolled ? 'text-primary-light' : 'text-white/90'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="tel:+15593960000"
                        className="flex items-center space-x-2 bg-secondary hover:bg-secondary-light text-white px-5 py-2.5 rounded-sm transition-colors duration-300"
                    >
                        <Phone size={16} />
                        <span className="text-sm font-bold tracking-wide">559-396-0000</span>
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className={isScrolled ? 'text-primary' : 'text-white'} />
                    ) : (
                        <Menu className={isScrolled ? 'text-primary' : 'text-white'} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white absolute top-full left-0 right-0 border-t border-gray-100 shadow-lg overflow-hidden"
                    >
                        <nav className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-primary-light text-lg font-medium hover:text-secondary"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="tel:+15593960000"
                                className="flex items-center justify-center space-x-2 bg-secondary text-white px-5 py-3 rounded-sm w-full"
                            >
                                <Phone size={18} />
                                <span className="font-bold">Call Now</span>
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
