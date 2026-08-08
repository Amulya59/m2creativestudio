import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProofStrip from './components/ProofStrip';
import Stories from './components/Stories';
import WhyUs from './components/WhyUs';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-cream selection:bg-brand-gold selection:text-brand-bg">
      <Navbar />

      <main>
        <Hero />
        <ProofStrip />
        <Stories />
        <WhyUs />
        <Portfolio />
        <Services />
        <Process />
        <Testimonials />
        <FAQ />
        <LeadForm />
      </main>

      <Footer />

      <FloatingCTA />
    </div>
  );
}
