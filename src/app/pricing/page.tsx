"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';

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
                id: "setup",                badge: "Setup",                price: "RM899",                subtitle: "Initial 5-page setup fee",                buttons: [],
                features: ["Responsive Layout", "Mobile Optimization", "Content Upload", "SEO Setup", "Fast Performance"]
              },
              {
                id: "pages",                badge: "Additional",                price: "RM120",                subtitle: "Price per additional page",                buttons: [],
                features: ["Custom Design", "Content Integration", "Speed Optimization"]
              },
              {
                id: "maintenance",                badge: "Ongoing",                price: "RM99",                subtitle: "Monthly maintenance fee",                buttons: [],
                features: ["Security Updates", "Performance Monitoring", "Uptime Tracking", "Support"]
              }
            ]}
            title="Transparent Pricing"
            description="Affordable and scalable web development services tailored for your needs."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "About", href: "/about" }, { label: "Services", href: "/#services" }] },
              { items: [{ label: "Pricing", href: "/pricing" }, { label: "Contact", href: "/contact" }] },
            ]}
            logoText="WebBuild"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}