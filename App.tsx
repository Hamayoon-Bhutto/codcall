
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Mission from './components/Mission';
import WhyChoose from './components/WhyChoose';
import WhatMakesUsDifferent from './components/WhatMakesUsDifferent';
import Vision from './components/Vision';
import JoinUs from './components/JoinUs';
import SmarterCalls from './components/SmarterCalls';
import InAction from './components/InAction';
import RealTimeInsights from './components/RealTimeInsights';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 font-sans">
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Mission />
        <WhyChoose />
        <WhatMakesUsDifferent />
        <Vision />
        <JoinUs />
        <SmarterCalls />
        <InAction />
        <RealTimeInsights />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
