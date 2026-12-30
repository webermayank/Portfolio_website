import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import CodingProfiles from '@/components/CodingProfiles';
import OpenSource from '@/components/OpenSource';
import Technologies from '@/components/Technologies';
import Features from '@/components/Features';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CustomScrollbar from '@/components/CustomScrollbar';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0D0F12] text-[#EEEFE9] selection:bg-[#BAF85B] selection:text-[#0D0F12]">
      <CustomScrollbar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Projects />
        <CodingProfiles />
        <OpenSource />
        <Technologies />
        <Features />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
