
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export const Contact = () => {
    return (
        <section id="contact" className="py-20 md:py-32 bg-white relative">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Contact Form */}
                    <div className="lg:w-1/2">
                        <h2 className="text-secondary font-bold tracking-widest text-sm uppercase mb-3">Get in Touch</h2>
                        <h3 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-8">
                            Let's Discuss Your Real Estate Goals
                        </h3>
                        <p className="text-gray-600 mb-10 leading-relaxed">
                            Whether you're selling, buying, or just curious about the local market, we're here to help. Fill out the form below and we'll be in touch shortly.
                        </p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold text-primary">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 bg-background-subtle border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-bold text-primary">Phone</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-3 bg-background-subtle border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                                        placeholder="(559) 123-4567"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-bold text-primary">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 bg-background-subtle border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-bold text-primary">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full px-4 py-3 bg-background-subtle border border-gray-200 focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-all resize-none"
                                    placeholder="I'm interested in selling my home..."
                                />
                            </div>

                            <button
                                type="button"
                                className="w-full py-4 bg-primary text-white font-bold tracking-wide hover:bg-primary-light transition-colors flex items-center justify-center gap-2"
                            >
                                Send Message
                                <Send size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Info & Map */}
                    <div className="lg:w-1/2 flex flex-col gap-8">
                        <div className="bg-primary text-white p-10 rounded-sm">
                            <h4 className="text-2xl font-serif font-bold mb-8">Contact Information</h4>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                                        <MapPin size={20} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-lg mb-1">Visit Us</h5>
                                        <p className="text-gray-300 leading-relaxed">
                                            7600 N Ingram Ave Ste 231,<br />Fresno, CA 93711
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                                        <Phone size={20} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-lg mb-1">Call Us</h5>
                                        <p className="text-gray-300">Mon-Sun: 24 Hours</p>
                                        <a href="tel:+15593960000" className="text-xl font-bold hover:text-secondary transition-colors block mt-1">
                                            (559) 396-0000
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-full shrink-0">
                                        <Mail size={20} className="text-secondary" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-lg mb-1">Email Us</h5>
                                        <a href="mailto:info@kingrealestate.group" className="text-gray-300 hover:text-white transition-colors">
                                            info@kingrealestate.group
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-full min-h-[300px] bg-gray-200 rounded-sm overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                                alt="Map Preview"
                                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 transition-all duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <a
                                    href="https://goo.gl/maps/example"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="bg-white px-6 py-3 shadow-lg font-bold text-primary hover:text-secondary hover:scale-105 transition-all flex items-center gap-2"
                                >
                                    <MapPin size={18} />
                                    Open in Google Maps
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
