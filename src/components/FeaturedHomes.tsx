
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const properties = [
    {
        image: "https://images.unsplash.com/photo-1600596542815-e328701102b9?q=80&w=2069&auto=format&fit=crop",
        price: "$1,250,000",
        address: "1234 Sierra Sky Dr, Fresno, CA 93711",
        beds: 4,
        baths: 3,
        sqft: "2,800",
        status: "For Sale"
    },
    {
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1984&auto=format&fit=crop",
        price: "$895,000",
        address: "5678 Vintage Park Way, Fresno, CA 93720",
        beds: 3,
        baths: 2.5,
        sqft: "2,100",
        status: "Pending"
    },
    {
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        price: "$2,100,000",
        address: "9012 Van Ness Blvd, Fresno, CA 93711",
        beds: 5,
        baths: 4.5,
        sqft: "4,200",
        status: "Just Listed"
    }
];

export const FeaturedHomes = () => {
    return (
        <section id="featured" className="py-20 md:py-32 bg-background-subtle">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
                            Featured Properties
                        </h2>
                        <p className="text-gray-600">Curated selection of Fresno's finest homes.</p>
                    </div>
                    <a href="#" className="hidden md:block text-secondary font-bold hover:text-primary transition-colors">
                        View All Properties &rarr;
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="relative overflow-hidden aspect-[4/3]">
                                <img
                                    src={property.image}
                                    alt={property.address}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-primary/90 text-white px-3 py-1 text-xs uppercase tracking-wide font-bold">
                                    {property.status}
                                </div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <span className="text-2xl font-bold block drop-shadow-md">{property.price}</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-start gap-2 mb-4 text-gray-500 text-sm">
                                    <MapPin size={16} className="shrink-0 mt-0.5" />
                                    <span>{property.address}</span>
                                </div>

                                <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4 text-gray-600 text-sm">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="flex items-center gap-1 font-bold text-primary">
                                            <Bed size={16} />
                                            {property.beds}
                                        </div>
                                        <span>Beds</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1 border-l border-gray-100">
                                        <div className="flex items-center gap-1 font-bold text-primary">
                                            <Bath size={16} />
                                            {property.baths}
                                        </div>
                                        <span>Baths</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1 border-l border-gray-100">
                                        <div className="flex items-center gap-1 font-bold text-primary">
                                            <Square size={16} />
                                            {property.sqft}
                                        </div>
                                        <span>Sq Ft</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="#" className="bg-white border text-primary px-8 py-3 rounded-sm font-bold shadow-sm inline-block w-full">
                        View All Properties
                    </a>
                </div>
            </div>
        </section>
    );
};
