"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import { Rocket } from 'lucide-react';

const navItems = [{ name: "Home", id: "/" }, { name: "Portfolio", id: "/portfolio" }, { name: "Pricing", id: "/pricing" }, { name: "Contact", id: "/contact" }];

export default function AboutPage() {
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
        <div id="about" data-section="about">
          <SplitAbout 
            title="Helping Small Businesses Succeed Online"
            tag="Our Mission"
            tagIcon={Rocket}
            description="At ADWeb Agency, we understand the unique challenges faced by small businesses. We are dedicated to providing high-performance, professional, and aesthetic web solutions that allow small business owners to establish a strong, trustworthy digital presence. Our mission is to transform your vision into a reality, ensuring your business grows through innovative technology and expert design."
            imageSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2340&auto=format&fit=crop"
            imageAlt="Professional team working on web development projects"
            textboxLayout="split"
            imagePosition="right"
            mediaAnimation="slide-up"
            bulletPoints={[
              { title: "Expert Design", description: "High-performance, professional aesthetics for your business." },
              { title: "High Performance", description: "Optimized web solutions to boost your digital presence." }
            ]}
            useInvertedBackground={false}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}