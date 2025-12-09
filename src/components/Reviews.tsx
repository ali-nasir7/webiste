import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
    {
        name: "Michael & Sarah J.",
        location: "Fresno, CA",
        text: "Nathan and his team treated us like family. What could have been a stressful selling process was handled with such professionalism and care. They got us an excellent price in record time!",
        rating: 5
    },
    {
        name: "David R.",
        location: "Clovis, CA",
        text: "Highly recommended! The communication was responsive and transparent throughout the entire buying process. We felt supported every step of the way.",
        rating: 5
    },
    {
        name: "Emily T.",
        location: "Madera, CA",
        text: "Reviewing 5 stars isn't enough. Smooth experience from start to finish. Their market knowledge is unmatched and they truly care about their clients' success.",
        rating: 5
    },
    {
        name: "The Rodriguez Family",
        location: "Fresno, CA",
        text: "We were navigating a tricky relocation and Nathan King Real Estate Group made it seamless. Fast closing and great advice on the local neighborhoods.",
        rating: 5
    }
];

export const Reviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    };

    return (
        <section id="reviews" className="py-20 md:py-32 bg-primary text-white overflow-hidden relative">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="flex gap-1 mb-6">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="text-secondary fill-secondary" size={20} />
                        ))}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                        What Our Clients Say
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        Real stories from families we’ve helped move forward.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <div className="overflow-hidden">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                                className="text-center px-4 md:px-12"
                            >
                                <Quote className="text-secondary opacity-30 mx-auto mb-8 transform scale-150" size={48} />
                                <p className="text-xl md:text-3xl font-light italic leading-relaxed mb-10">
                                    "{reviews[currentIndex].text}"
                                </p>
                                <div>
                                    <h4 className="text-xl font-bold font-serif text-white mb-1">
                                        {reviews[currentIndex].name}
                                    </h4>
                                    <p className="text-secondary text-sm uppercase tracking-widest">
                                        {reviews[currentIndex].location}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 rounded-full border border-white/20 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300"
                            aria-label="Previous Review"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 rounded-full border border-white/20 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300"
                            aria-label="Next Review"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
