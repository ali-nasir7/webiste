import { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingWidgets = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4"
                >
                    {/* WhatsApp / Chat */}
                    <a
                        href="#"
                        className="w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                        aria-label="Chat on WhatsApp"
                    >
                        <MessageCircle size={28} />
                    </a>

                    {/* Call Button */}
                    <a
                        href="tel:+15593960000"
                        className="w-14 h-14 bg-secondary rounded-full shadow-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300"
                        aria-label="Call Now"
                    >
                        <Phone size={24} />
                    </a>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
