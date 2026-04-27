"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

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
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/about" },
              { name: "Services", id: "/#services" },
              { name: "Work", id: "/#work" },
              { name: "Testimonials", id: "/#testimonials" },
              { name: "Pricing", id: "/pricing" },
              { name: "Contact", id: "/contact" },
              { name: "Portfolio", id: "/portfolio" },
            ]}
            brandName="WebBuild Agency"
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardEight
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            plans={[
              {
                id: "setup",                badge: "Basic",                price: "RM899",                subtitle: "5-page setup fee",                buttons: [{ text: "Get Started", href: "/contact" }],
                features: ["Up to 5 pages", "Professional design", "Fully responsive"]
              },
              {
                id: "additional",                badge: "Scale",                price: "RM120",                subtitle: "Per additional page",                buttons: [{ text: "Get Started", href: "/contact" }],
                features: ["Expandable content", "Custom design integration", "Seamless navigation"]
              },
              {
                id: "maintenance",                badge: "Maintenance",                price: "RM99",                subtitle: "Monthly fee",                buttons: [{ text: "Get Started", href: "/contact" }],
                features: ["Bug fixes", "Hosting included", "Minor support"]
              }
            ]}
            title="Flexible Pricing"
            description="Choose the plan that fits your business needs."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "About", href: "/about" }, { label: "Services", href: "/#services" }] },
              { items: [{ label: "Pricing", href: "/pricing" }, { label: "Contact", href: "/contact" }, { label: "Portfolio", href: "/portfolio" }] },
            ]}
            logoText="WebBuild"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}