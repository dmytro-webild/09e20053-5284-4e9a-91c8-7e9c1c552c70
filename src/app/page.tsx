"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';

const navItems = [{ name: "Home", id: "/" }, { name: "Portfolio", id: "/portfolio" }, { name: "Pricing", id: "/pricing" }, { name: "Contact", id: "/contact" }];

export default function LandingPage() {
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
            <NavbarStyleApple
                navItems={navItems}
                brandName="WebBuild Agency"
            />
        </div>

        <div id="hero" data-section="hero">
            <HeroBillboard
                background={{ variant: "gradient-bars" }}
                title="Hello, I'm a Developer"
                description="I'm a 20-year-old Chinese developer with a few years of hands-on experience building clean, professional web solutions."
                buttons={[{ text: "View Portfolio", href: "/portfolio" }]} 
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}