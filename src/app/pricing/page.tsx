"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';

const navItems = [{ name: "Home", id: "/" }, { name: "Portfolio", id: "/portfolio" }, { name: "Pricing", id: "/pricing" }, { name: "Contact", id: "/contact" }];

export default function PricingPage() {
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
        <div id="pricing" data-section="pricing">
            <PricingCardNine
                title="Transparent Pricing"
                description="Clear rates for your project needs."
                animationType="slide-up"
                textboxLayout="default"
                useInvertedBackground={false}
                plans={[
                    {
                        id: "setup",                        title: "Setup Fee (5 Pages)",                        price: "RM899",                        period: "One-time",                        features: ["Professional design", "Fully responsive", "Contact form setup"],
                        button: { text: "Get Started" }
                    },
                    {
                        id: "additional",                        title: "Additional Page",                        price: "RM120",                        period: "Per page",                        features: ["Custom design integration", "Consistent layout"],
                        button: { text: "Get Started" }
                    },
                    {
                        id: "maintenance",                        title: "Monthly Maintenance",                        price: "RM99",                        period: "Monthly",                        features: ["Hosting included", "Bug fixes", "Minor content updates"],
                        button: { text: "Get Started" }
                    }
                ]}
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}