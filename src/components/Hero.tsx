
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
    return (
        <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
                    alt="Luxury California Home"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-6"
                >
                    <h2 className="text-secondary font-bold tracking-widest text-sm md:text-base uppercase mb-4">
                        Welcome to Nathan King Real Estate Group
                    </h2>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight shadow-sm">
                        Your Trusted Real Estate Partner in California
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
                        5-Star Rated · 133 Reviews · Helping Families Move Smoothly & Stress-Free.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <a
                            href="#evaluation"
                            className="w-full sm:w-auto px-8 py-4 bg-secondary hover:bg-secondary-light text-white font-bold tracking-wide rounded-sm transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 group"
                        >
                            Get Free Home Evaluation
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>

                        <a
                            href="#contact"
                            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white font-bold tracking-wide rounded-sm transition-all transform hover:-translate-y-1 backdrop-blur-sm"
                        >
                            Schedule a Consultation
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
            >
                <div className="w-[1px] h-16 bg-white/30 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-bounce-slow" />
                </div>
            </motion.div>
        </section>
    );
};
