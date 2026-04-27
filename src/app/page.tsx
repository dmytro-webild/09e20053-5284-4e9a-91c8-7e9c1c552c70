"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Code } from "lucide-react";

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

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{ variant: "gradient-bars" }}
      title="Build Your Digital Presence with Expert Web Solutions"
      description="Professional web design and development services that help your business stand out and convert visitors into loyal customers."
      buttons={[{ text: "View My Work", href: "/#work" }, { text: "Contact Me", href: "/contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/programmer-typing-computer-fix-software-vulnerabilities-close-up_482257-116542.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { id: "f1", title: "Responsive Design", descriptions: ["Fully optimized for all devices and screen sizes."], imageSrc: "http://img.b2bpic.net/free-photo/marketing-online-strategy-with-drawings_1134-76.jpg" },
        { id: "f2", title: "SEO Optimization", descriptions: ["Built-in search engine optimization to boost your visibility."], imageSrc: "http://img.b2bpic.net/free-vector/flat-design-electronics-logo-templates_23-2148985012.jpg" },
        { id: "f3", title: "Fast Performance", descriptions: ["High-speed code structures for better user engagement."], imageSrc: "http://img.b2bpic.net/free-photo/outline-responsive-design_1134-80.jpg" },
      ]}
      title="Comprehensive Web Services"
      description="Tailored development solutions for every stage of your business growth."
    />
  </div>

  <div id="work" data-section="work">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "Corporate Site", price: "Custom", imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-display-mockup-white-background_9975-134379.jpg" },
        { id: "p2", name: "Ecommerce Hub", price: "Custom", imageSrc: "http://img.b2bpic.net/free-photo/laptop-near-shopping-trolley-label_23-2147961916.jpg" },
        { id: "p3", name: "Tech Blog", price: "Custom", imageSrc: "http://img.b2bpic.net/free-photo/black-friday-discount-composition-with-laptop_23-2147696411.jpg" },
      ]}
      title="Featured Projects"
      description="A glimpse into my recent web design work."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        { id: "basic", badge: "Essential", price: "$1,500", subtitle: "Perfect for startups", buttons: [{ text: "Contact", href: "/contact" }], features: ["Responsive Layout", "Basic SEO", "Fast Delivery"] },
        { id: "pro", badge: "Pro", price: "$3,500", subtitle: "Great for small businesses", buttons: [{ text: "Contact", href: "/contact" }], features: ["Full SEO Setup", "Custom CMS", "Performance Optimization"] },
      ]}
      title="Simple Pricing"
      description="Choose the right package to get your business online."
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