
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import CheckoutModal from './components/CheckoutModal';
import ServiceModal from './components/ServiceModal';
import AboutDetailModal from './components/AboutDetailModal';
import FAQDetailModal from './components/FAQDetailModal';
import ContactDetailModal from './components/ContactDetailModal';
import PDFEditorModal from './components/tools/PDFEditorModal';
import FakeAddressGeneratorModal from './components/tools/FakeAddressGeneratorModal';
import CardGeneratorModal from './components/tools/CardGeneratorModal';
import LiveCCCheckerModal from './components/tools/LiveCCCheckerModal';
import YoutubeDownloaderModal from './components/tools/YoutubeDownloaderModal';
import ImageGeneratorModal from './components/tools/ImageGeneratorModal';
import PrivacyPolicyModal from './components/PrivacyPolicyModal';
import TermsOfServiceModal from './components/TermsOfServiceModal';
import ProductListModal from './components/ProductListModal';
import WelcomeGreeting from './components/WelcomeGreeting';
import OfficeMapModal from './components/OfficeMapModal';
import { Product, CartItem, Service } from './types';
import { SERVICES } from './constants';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isCouponUsed, setIsCouponUsed] = useState(false);
  
  // States for Page Modals & Tools
  const [activePageModal, setActivePageModal] = useState<'about' | 'faq' | 'contact' | 'pdf-editor' | 'fake-address' | 'card-generator' | 'live-cc-checker' | 'youtube-downloader' | 'image-generator' | 'privacy' | 'terms' | 'product-list' | 'map' | null>(null);
  const [initialImagePrompt, setInitialImagePrompt] = useState('');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, quantityToAdd: number = 1, wasCouponApplied: boolean = false) => {
    if (wasCouponApplied) {
      setIsCouponUsed(true);
    }
    
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantityToAdd, price: product.price } : item
        );
      }
      return [...prev, { ...product, quantity: quantityToAdd }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setIsCouponUsed(false);
  };

  const handleOpenServiceDetails = (serviceId: number) => {
    const service = SERVICES.find(s => s.id === serviceId);
    if (service) {
      setSelectedService(service);
    }
  };

  const handleOpenPageModal = (page: 'about' | 'faq' | 'contact' | 'pdf-editor' | 'fake-address' | 'card-generator' | 'live-cc-checker' | 'youtube-downloader' | 'image-generator' | 'privacy' | 'terms' | 'product-list' | 'map') => {
    setActivePageModal(page);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <WelcomeGreeting />
      <Header 
        cartCount={cartCount} 
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onSelectService={handleOpenServiceDetails}
        onOpenPage={handleOpenPageModal}
      />
      <main className="flex-grow">
        <section id="home">
          <Hero 
            onOpenShop={() => handleOpenPageModal('product-list')} 
            onOpenGenerator={(prompt) => {
              if (prompt) setInitialImagePrompt(prompt);
              handleOpenPageModal('image-generator');
            }}
          />
        </section>
        
        <section id="products">
          <Products 
            onAddToCart={addToCart} 
            onOpenCart={() => setIsCheckoutOpen(true)} 
          />
        </section>

        <section id="services">
          <Services onSelectService={handleOpenServiceDetails} />
        </section>

        <section id="why-us">
          <WhyChooseUs />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="about-section">
          <About />
        </section>
      </main>
      <Footer 
        onOpenPage={handleOpenPageModal}
      />
      <WhatsAppButton />
      <BackToTop />

      {/* Modals */}
      {isCheckoutOpen && (
        <CheckoutModal 
          cart={cart} 
          onClose={() => setIsCheckoutOpen(false)} 
          removeFromCart={removeFromCart} 
          onClearCart={clearCart}
          isCouponUsedExternally={isCouponUsed}
        />
      )}
      {selectedService && <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />}
      
      {activePageModal === 'about' && <AboutDetailModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'faq' && <FAQDetailModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'contact' && <ContactDetailModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'privacy' && <PrivacyPolicyModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'terms' && <TermsOfServiceModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'product-list' && (
        <ProductListModal 
          onClose={() => setActivePageModal(null)} 
          onAddToCart={addToCart} 
          cartCount={cartCount}
          onOpenCart={() => setIsCheckoutOpen(true)}
        />
      )}
      {activePageModal === 'map' && <OfficeMapModal onClose={() => setActivePageModal(null)} />}
      
      {/* Tool Modals */}
      {activePageModal === 'image-generator' && (
        <ImageGeneratorModal 
          onClose={() => {
            setActivePageModal(null);
            setInitialImagePrompt('');
          }} 
          initialPrompt={initialImagePrompt}
        />
      )}
      {activePageModal === 'pdf-editor' && <PDFEditorModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'fake-address' && <FakeAddressGeneratorModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'card-generator' && <CardGeneratorModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'live-cc-checker' && <LiveCCCheckerModal onClose={() => setActivePageModal(null)} />}
      {activePageModal === 'youtube-downloader' && <YoutubeDownloaderModal onClose={() => setActivePageModal(null)} />}
    </div>
  );
};

export default App;
