"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';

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
                navItems={[{ name: "Home", id: "/" }]}
                brandName="WebBuild Agency"
            />
        </div>

        <div id="hero" data-section="hero">
            <HeroBillboard
                background={{ variant: "gradient-bars" }}
                title="Build Your Digital Presence with Expert Web Solutions"
                description="Professional web design and development services that help your business stand out and convert visitors into loyal customers."
                buttons={[{ text: "Contact Me", href: "/contact" }]}
                imageSrc="http://img.b2bpic.net/free-photo/programmer-typing-computer-fix-software-vulnerabilities-close-up_482257-116542.jpg"
                mediaAnimation="slide-up"
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}