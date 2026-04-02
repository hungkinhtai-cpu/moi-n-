import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingButtons from '@/components/feature/FloatingButtons';
import HeroBanner from './components/HeroBanner';
import Commitments from './components/Commitments';
import ProductHighlight from './components/ProductHighlight';
import ServiceCTA from './components/ServiceCTA';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';

const HomePage = () => {
  return (
    <main className="font-sans">
      <Navbar />
      <HeroBanner />
      <Commitments />
      <ProductHighlight />
      <ServiceCTA />
      <Testimonials />
      <ContactSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
};

export default HomePage;
