"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ContactCTA from '@/components/sections/contact/ContactCTA';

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
            buttons={[
                { text: "Email Us", href: "mailto:zm.ongkmz@gmail.com" },
                { text: "Call Us", href: "tel:+60164412488" }
            ]}
            background={{ variant: "sparkles-gradient" }}
            useInvertedBackground={false}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}