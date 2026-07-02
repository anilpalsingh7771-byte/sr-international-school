"use client";

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Facilities from "./components/Facilities";
import Academics from "./components/Academics";
import Faculty from "./components/Faculty";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import AdmissionModal from "./components/AdmissionModal";
import AdmissionPopup from "./components/AdmissionPopup";
import LoadingScreen from "./components/LoadingScreen";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // 1 second

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Navbar />

      <Hero onApplyClick={() => setIsModalOpen(true)} />

      <Stats />

      <About />

      <WhyChooseUs />

      <Facilities />

      <Academics />

      <Faculty />

      <Gallery />

      <Testimonials />

      <Contact />

      <Footer />

      <WhatsAppButton />

      <BackToTop />

      <AdmissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <AdmissionPopup
        onEnrollClick={() => setIsModalOpen(true)}
      />
    </>
  );
}