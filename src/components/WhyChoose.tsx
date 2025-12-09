
import { Star, Clock, Heart, Shield, MessageSquare, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: Star,
        title: "133 Five-Star Reviews",
        description: "Our reputation is built on trust and consistent results for our clients."
    },
    {
        icon: Shield,
        title: "Stress-Free Process",
        description: "We handle every detail so you can focus on your move, not the paperwork."
    },
    {
        icon: Clock,
        title: "Fast Closings",
        description: "Our efficient systems help close deals in 21–30 days on average."
    },
    {
        icon: Users,
        title: "Trusted By Families",
        description: "Helping families across Fresno find their dream homes for years."
    },
    {
        icon: MessageSquare,
        title: "Responsive Care",
        description: "You're never in the dark. We communicate proactively every step of the way."
    },
    {
        icon: Heart,
        title: "Client-First Focus",
        description: "We treat you like family, prioritizing your needs above everything else."
    }
];

export const WhyChoose = () => {
    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary">
                        Why Choose Nathan King?
                    </h2>
                    <div className="w-24 h-1 bg-secondary mx-auto" />
                    <p className="text-gray-600 text-lg leading-relaxed">
                        We redefine the real estate experience with a focus on trust, speed, and premium service.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="p-8 border border-gray-100 bg-background-subtle hover:bg-white hover:shadow-xl transition-all duration-300 rounded-sm group"
                        >
                            <div className="w-14 h-14 bg-white border border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:border-secondary transition-colors duration-300">
                                <feature.icon className="text-secondary group-hover:text-white transition-colors duration-300" size={24} />
                            </div>
                            <h3 className="text-xl font-serif font-bold text-primary mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
