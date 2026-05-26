// src/App.jsx
import React from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BannersAndServices from './components/BannersAndServices';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import CartModal from './components/CartModal';

function App() {
  return (
    <AppProvider>
      <div className="bg-cream min-h-screen font-sans overflow-x-hidden">
        <Header />
        <main className="px-6 md:px-12 py-2 max-w-7xl mx-auto flex flex-col gap-10">
          <HeroSection />
          <BannersAndServices />
          <MenuSection />
          <Testimonials />
        </main>
        <Footer />
        
        {/* Render Modals ẩn/hiện tùy state */}
        <AuthModal />
        <CartModal />
      </div>
    </AppProvider>
  );
}

export default App;