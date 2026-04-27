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
            buttons={[]}
            background={{ variant: "sparkles-gradient" }}
            useInvertedBackground={false}
          />
          <div className="flex flex-col items-center justify-center py-10 gap-6">
            <p className="text-lg font-medium">Email: zm.ongkmz@gmail.com</p>
            <p className="text-lg font-medium">Phone: +6016-4412488</p>
            <div className="flex flex-col items-center gap-3">
                <p className="text-sm font-semibold text-foreground/80">Scan to chat on WhatsApp:</p>
                <img 
                    src="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cve7pcOfGPvroKBidiZzxUZFtI/uploaded-1777305087861-s6hmfgwg.jpg" 
                    alt="WhatsApp QR Code" 
                    className="w-48 h-48 border-4 border-foreground/10 rounded-xl object-cover object-center"
                />
            </div>
          </div>
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}