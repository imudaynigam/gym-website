import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Transformations from "@/components/Transformations";
import Facilities from "@/components/Facilities";
import Trainers from "@/components/Trainers";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import BmiCalculator from "@/components/BmiCalculator";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import LeadPopup from "@/components/LeadPopup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Global Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Section 1: Hero & Conversion Hook */}
        <Hero />

        {/* Section 2: Why Choose Us Benefits */}
        <WhyChooseUs />

        {/* Section 3: Founder Story & Stats */}
        <About />

        {/* Section 4: Training Programs & Class Passes */}
        <Programs />

        {/* Section 5: Before/After Interactive Comparison Slider */}
        <Transformations />

        {/* Section 6: Facilities Grid */}
        <Facilities />

        {/* Section 7: Trainers & Specializations */}
        <Trainers />

        {/* Section 8: Membership Subscriptions & Comparison Matrix */}
        <Pricing />

        {/* Section 9: Client Reviews & Ratings */}
        <Testimonials />

        {/* Section 10: Interactive Metric/Imperial BMI Calculator */}
        <BmiCalculator />

        {/* Section 11: Masonry Media Gallery */}
        <Gallery />

        {/* Section 12: Accordion FAQs */}
        <Faq />

        {/* Section 13: Booking Forms, Contact Details, Maps */}
        <Contact />
      </main>

      {/* Global Conversion Popups */}
      <LeadPopup />

      {/* Global Footer & Newsletter */}
      <Footer />
    </>
  );
}
