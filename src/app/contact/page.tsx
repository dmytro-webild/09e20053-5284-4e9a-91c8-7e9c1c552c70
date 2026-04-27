"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import { MessageCircle } from 'lucide-react';

const navItems = [{ name: "Home", id: "/" }, { name: "Portfolio", id: "/portfolio" }, { name: "Pricing", id: "/pricing" }, { name: "Contact", id: "/contact" }];

export default function ContactPage() {
  return (
    <ThemeProvider 
      defaultButtonVariant="text-stagger" 
      defaultTextAnimation="entrance-slide" 
      borderRadius="soft" 
      contentWidth="compact" 
      sizing="medium" 
      background="circleGradient" 
      cardStyle="glass-elevated" 
      primaryButtonStyle="gradient" 
      secondaryButtonStyle="glass" 
      headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            navItems={navItems}
            brandName="ADWeb Agency"
          />
        </div>
        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Contact Us"
            title="Let's Build Something Great"
            description="Ready to start your next project? Get in touch with our team for professional web development consultation and services."
            buttons={[]}
            background={{ variant: "sparkles-gradient" }}
            useInvertedBackground={false}
          />
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <p className="text-lg font-medium">Email: zm.ongkmz@gmail.com</p>
            <p className="text-lg font-medium">Phone: +6016-4412488</p>
            <a 
              href="https://wa.me/60164412488" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-colors"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}