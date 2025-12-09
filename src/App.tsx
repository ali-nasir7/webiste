import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyChoose } from './components/WhyChoose';
import { Services } from './components/Services';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { FeaturedHomes } from './components/FeaturedHomes';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WhyChoose />
        <Services />
        <FeaturedHomes />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}

export default App;
