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
            title="ADWeb Agency"
            description="Reach out to us for professional web development services. We are available to help you build your digital presence."
            buttons={[
                { text: "Email: zm.ongkmz@gmail.com", href: "mailto:zm.ongkmz@gmail.com" },
                { text: "Contact: +6016-441 2488", href: "tel:+60164412488" }
            ]}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}