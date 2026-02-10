import React, { useState, useEffect } from 'react';
import styles from './index.less';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  const [activeNav, setActiveNav] = useState('portfolio');

  const scrollToSection = (section: string) => {
    setActiveNav(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.container}>
      <Header activeNav={activeNav} scrollToSection={scrollToSection} />
      <Hero />
      <Portfolio />
      <Skills />
      <Contact scrollToSection={scrollToSection} />
      <Footer />
    </div>
  );
}
