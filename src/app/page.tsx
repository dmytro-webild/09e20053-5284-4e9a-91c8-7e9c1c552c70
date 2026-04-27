"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import { Target, Code2, Rocket } from 'lucide-react';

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
                brandName="ADWeb Agency"
            />
        </div>

        <div id="hero" data-section="hero">
            <HeroBillboardRotatedCarousel
                background={{ variant: "gradient-bars" }}
                title="Professional Digital Solutions"
                description="Expert web development crafted to elevate your brand. Combining modern aesthetics with high-performance engineering."
                carouselItems={[
                    { id: "1", imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" },
                    { id: "2", imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2340&auto=format&fit=crop" },
                    { id: "3", imageSrc: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2340&auto=format&fit=crop" },
                    { id: "4", imageSrc: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop" },
                    { id: "5", imageSrc: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2340&auto=format&fit=crop" },
                    { id: "6", imageSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2340&auto=format&fit=crop" }
                ]}
                buttons={[{ text: "View Portfolio", href: "/portfolio" }]} 
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}