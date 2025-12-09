
import { Home, Key, BarChart, Map, Building } from 'lucide-react';

const services = [
    {
        title: "Home Selling",
        description: "Maximize your home's value with our strategic marketing and expert negotiation.",
        icon: Home,
        image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
    },
    {
        title: "Home Buying",
        description: "Find your perfect property with our deep local market knowledge and guidance.",
        icon: Key,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Market Evaluation",
        description: "Get a precise, data-driven valuation of your property in the current market.",
        icon: BarChart,
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Relocation Guidance",
        description: "Moving to or from Fresno? We make the transition seamless for your family.",
        icon: Map,
        image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Investment Properties",
        description: "Build wealth through smart real estate investments with high ROI potential.",
        icon: Building,
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2070&auto=format&fit=crop"
    }
];

export const Services = () => {
    return (
        <section id="services" className="py-20 md:py-32 bg-background-subtle">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">
                            Exclusive Real Estate Services
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Tailored solutions for every stage of your buying or selling journey.
                        </p>
                    </div>
                    <a href="#contact" className="inline-flex items-center text-secondary font-bold tracking-wide hover:text-secondary-dark transition-colors">
                        View All Services &rarr;
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-sm h-80 shadow-md cursor-pointer"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-4 text-secondary">
                                    <service.icon size={24} />
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-white mb-2">
                                    {service.title}
                                </h3>
                                <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0 delay-100">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
