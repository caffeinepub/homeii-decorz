import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import AboutSection from './components/AboutSection';
import NewsletterSignup from './components/NewsletterSignup';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductGrid />
        <AboutSection />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}
