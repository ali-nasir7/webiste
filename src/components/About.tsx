

export const About = () => {
    return (
        <section id="about" className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image Side */}
                    <div className="relative">
                        <div className="w-full aspect-[3/4] rounded-sm overflow-hidden shadow-2xl relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                                alt="Nathan King"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 border-2 border-secondary z-0 hidden md:block" />
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-background-subtle rounded-full z-0 hidden md:block" />
                    </div>

                    {/* Content Side */}
                    <div className="space-y-8">
                        <h2 className="text-secondary font-bold tracking-widest text-sm uppercase">About Us</h2>
                        <h3 className="text-3xl md:text-5xl font-serif font-bold text-primary leading-tight">
                            Driven by Mission, <br /> Focused on Family.
                        </h3>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                At Nathan King Real Estate Group, we believe that real estate is more than just property—it's about people, families, and futures.
                            </p>
                            <p>
                                Our mission is to provide transparent, expert guidance that empowers our clients to make the best decisions for their lives. We treat every client like a member of our own family, ensuring a stress-free experience from the first consultation to the final closing.
                            </p>
                            <p>
                                With a deep passion for helping people succeed and years of experience in the California market, we are dedicated to being your trusted partner in every step of your journey.
                            </p>
                        </div>

                        <div className="pt-4 flex items-center space-x-4">
                            <div className="bg-primary text-white p-4 rounded-sm text-center min-w-[100px]">
                                <span className="block text-3xl font-serif font-bold">15+</span>
                                <span className="text-xs uppercase tracking-wider text-secondary">Years</span>
                            </div>
                            <div className="bg-background-subtle text-primary p-4 rounded-sm text-center min-w-[100px]">
                                <span className="block text-3xl font-serif font-bold">500+</span>
                                <span className="text-xs uppercase tracking-wider text-secondary">Sold</span>
                            </div>
                        </div>

                        <div className="pt-6">
                            <a href="#contact" className="text-primary font-bold border-b-2 border-secondary pb-1 hover:text-secondary transition-colors inline-block">
                                Meet The Team
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
