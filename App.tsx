import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Footer } from './components/Footer';
import { ThemeToggle } from './components/ThemeToggle';
import { ContactModal } from './components/ContactModal';
import { LuckyWheel } from './components/LuckyWheel';

export default function App() {
  // Dark mode state management
  const [isDark, setIsDark] = useState(false);
  
  // Modal state management
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: "Nhận Thông Tin",
    prizeContext: "",
  });

  useEffect(() => {
    // Check system preference on mount
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);
  
  const openModal = () => setModalState({
    isOpen: true,
    title: "Nhận Thông Tin",
    prizeContext: ""
  });

  const handleWinPrize = (prize: string) => {
    setModalState({
      isOpen: true,
      title: "Chúc Mừng! Nhận Quà",
      prizeContext: prize
    });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero onOpenModal={openModal} />
        <ProductList onOpenModal={openModal} />
        <LuckyWheel onWin={handleWinPrize} />
        <WhyChooseUs />
      </main>
      <Footer />
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      <ContactModal 
        isOpen={modalState.isOpen} 
        onClose={closeModal} 
        title={modalState.title}
        prizeContext={modalState.prizeContext}
      />
    </div>
  );
}