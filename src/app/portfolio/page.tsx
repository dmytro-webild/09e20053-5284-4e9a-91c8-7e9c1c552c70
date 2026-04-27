"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import ButtonExpandHover from '@/components/button/ButtonExpandHover';

export default function PortfolioPage() {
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
              { name: "Pricing", id: "/#pricing" },
              { name: "Contact", id: "/contact" },
              { name: "Portfolio", id: "/portfolio" },
            ]}
            brandName="WebBuild Agency"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboard
            background={{ variant: "gradient-bars" }}
            title="My Professional Portfolio"
            description="Explore a curated collection of my most impactful web projects and digital design work."
            buttons={[
                { 
                  text: "Visit External Site", 
                  href: "https://example-portfolio.com" 
                }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }] },
              { items: [{ label: "Contact", href: "/contact" }, { label: "Portfolio", href: "/portfolio" }] },
            ]}
            logoText="WebBuild"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}