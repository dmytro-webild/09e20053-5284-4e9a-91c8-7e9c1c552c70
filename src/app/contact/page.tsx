"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';

export default function ContactPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/about" },
              { name: "Services", id: "/#services" },
              { name: "Work", id: "/#work" },
              { name: "Testimonials", id: "/#testimonials" },
              { name: "Pricing", id: "/#pricing" },
              { name: "Contact", id: "/contact" },
              { name: "Portfolio", id: "/portfolio" },
            ]}
            brandName="WebBuild Agency"
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplitForm
            title="Get in Touch"
            description="Ready to start your next project? Fill out the form below and let's build something amazing together."
            inputs={[
              { name: "name", type: "text", placeholder: "Your Name", required: true },
              { name: "email", type: "email", placeholder: "Your Email", required: true }
            ]}
            textarea={{ name: "message", placeholder: "How can I help you?" }}
            buttonText="Send Message"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "About", href: "/about" }, { label: "Services", href: "/#services" }] },
              { items: [{ label: "Pricing", href: "/#pricing" }, { label: "Contact", href: "/contact" }, { label: "Portfolio", href: "/portfolio" }] },
            ]}
            logoText="WebBuild"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}