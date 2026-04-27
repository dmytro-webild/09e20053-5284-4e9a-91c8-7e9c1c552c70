"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import { Sparkles } from 'lucide-react';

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
            brandName="ADWeb Agency"
          />
        </div>
        <div id="pricing" data-section="pricing">
            <PricingCardFive
                title="Transparent Pricing Packages"
                description="Affordable, high-quality solutions tailored for your business growth."
                animationType="blur-reveal"
                textboxLayout="default"
                useInvertedBackground={false}
                plans={[
                    {
                        id: "setup",                        tag: "Essential",                        tagIcon: Sparkles,
                        price: "RM899",                        period: "One-time",                        description: "Perfect for startups needing a professional web presence quickly.",                        featuresTitle: "What's included:",                        features: ["Professional 5-page design", "Fully responsive layout", "Contact form & SEO setup"],
                        button: { text: "Select Essential" }
                    },
                    {
                        id: "growth",                        tag: "Scale",                        tagIcon: Sparkles,
                        price: "RM120",                        period: "Per page",                        description: "Expand your digital footprint with custom, scalable page modules.",                        featuresTitle: "What's included:",                        features: ["Advanced custom design", "Interactive components", "Performance optimization"],
                        button: { text: "Select Scale" }
                    },
                    {
                        id: "maintenance",                        tag: "Support",                        tagIcon: Sparkles,
                        price: "RM99",                        period: "Monthly",                        description: "Comprehensive management and security to keep your site performing.",                        featuresTitle: "What's included:",                        features: ["Managed cloud hosting", "Regular security audits", "Priority content updates"],
                        button: { text: "Select Support" }
                    }
                ]}
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}