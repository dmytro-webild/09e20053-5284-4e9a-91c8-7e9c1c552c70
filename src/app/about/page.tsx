"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import AboutMetric from '@/components/sections/about/AboutMetric';
import { Award, Target, Users } from 'lucide-react';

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
          <AboutMetric 
            title="Empowering Small Businesses"
            description="We provide tailored web development solutions designed to help local small businesses establish a powerful digital presence, attract more customers, and streamline growth in an increasingly online world."
            metrics={[
              { icon: Award, label: "Awards Won", value: "15+" },
              { icon: Target, label: "Projects Completed", value: "100+" },
              { icon: Users, label: "Happy Clients", value: "80+" }
            ]}
            metricsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}