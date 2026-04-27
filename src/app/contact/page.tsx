"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function ContactPage() {
  return (
    <ThemeProvider borderRadius="soft" contentWidth="compact" background="circleGradient">
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
            navItems={[{ name: "Home", id: "/" }, { name: "About", id: "/about" }, { name: "Contact", id: "/contact" }]} 
            brandName="WebBuild Agency"
        />
        <ContactCTA
            tag="Contact"
            title="Get In Touch"
            description="Reach out to discuss your next project."
            buttons={[{ text: "Email Us", href: "mailto:hello@webbuild.com" }]}
        />
        <ContactCenter
            title="Send a Message"
            description="Fill out the form and I will get back to you shortly."
        />
        <FooterLogoEmphasis logoText="WebBuild" columns={[{ items: [{ label: "Home", href: "/" }]}]} />
      </ReactLenis>
    </ThemeProvider>
  );
}