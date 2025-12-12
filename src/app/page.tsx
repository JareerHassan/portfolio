"use client";

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { useLanguage } from '@/contexts/language-context';

export default function Home() {
  const { dictionary, language } = useLanguage();
  
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dictionary.direction;
  }, [language, dictionary.direction]);

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header onNavClick={handleNavClick} />
      <main>
        <Hero onContactClick={() => handleNavClick('contact')} />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
