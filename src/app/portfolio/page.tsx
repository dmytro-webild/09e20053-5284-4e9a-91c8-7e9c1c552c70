"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import ProductCardThree from '@/components/sections/product/ProductCardThree';

export default function PortfolioPage() {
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
              { name: "Pricing", id: "/#pricing" },
              { name: "Contact", id: "/contact" },
              { name: "Portfolio", id: "/portfolio" },
            ]}
            brandName="WebBuild Agency"
          />
        </div>

        <div id="portfolio-showcase" data-section="work">
          <ProductCardThree
            animationType="slide-up"
            textboxLayout="split-actions"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            buttons={[{ text: "View External Portfolio", href: "https://external-portfolio-url.com" }]}
            products={[
              { id: "p1", name: "Project One", price: "Featured", imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-display-mockup-white-background_9975-134379.jpg" },
              { id: "p2", name: "Project Two", price: "Featured", imageSrc: "http://img.b2bpic.net/free-photo/laptop-near-shopping-trolley-label_23-2147961916.jpg" },
              { id: "p3", name: "Project Three", price: "Featured", imageSrc: "http://img.b2bpic.net/free-photo/black-friday-discount-composition-with-laptop_23-2147696411.jpg" },
            ]}
            title="My Portfolio Showcase"
            description="Explore my selected projects that demonstrate my technical skills and design capabilities."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "About", href: "/about" }, { label: "Services", href: "/#services" }] },
              { items: [{ label: "Pricing", href: "/#pricing" }, { label: "Contact", href: "/contact" }, { label: "Portfolio", href: "/portfolio" }] },
            ]}
            logoText="WebBuild"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}