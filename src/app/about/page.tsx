"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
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
          <MetricCardFourteen 
            title="Empowering Small Businesses"
            tag="About Us"
            metrics={[
              { id: "1", value: "15+", description: "Awards Won" },
              { id: "2", value: "100+", description: "Projects Completed" },
              { id: "3", value: "80+", description: "Happy Clients" }
            ]}
            metricsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}