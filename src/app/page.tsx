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
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Work",
          id: "#work",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="WebBuild Agency"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Build Your Digital Presence with Expert Web Solutions"
      description="Professional web design and development services that help your business stand out and convert visitors into loyal customers."
      buttons={[
        {
          text: "View My Work",
          href: "#work",
        },
        {
          text: "Contact Me",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/programmer-typing-computer-fix-software-vulnerabilities-close-up_482257-116542.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/teleworking-developer-using-computer-artificial-intelligence-brain_482257-126394.jpg",
          alt: "Teleworking developer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/tired-corporate-employee-working-overhours-marketing-project_482257-77671.jpg",
          alt: "Tired corporate employee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-with-headphones-sits-desk-front-computer_1258-296305.jpg",
          alt: "Man with headphones",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-confident-business-woman-reviewing-startup-project-status-charts-while-sitting-modern-office-marketing-research-company-office-worker-analyzing-organization-financial-statistics-data_482257-40191.jpg",
          alt: "Business woman reviewing charts",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-successful-middle-aged-business-leader_1262-4872.jpg",
          alt: "Successful business leader",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Responsive Design",
        },
        {
          type: "text",
          text: "UI/UX Strategy",
        },
        {
          type: "text",
          text: "E-commerce Dev",
        },
        {
          type: "text",
          text: "SEO Optimization",
        },
        {
          type: "text",
          text: "Performance Tuning",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Responsive Design",
          descriptions: [
            "Fully optimized for all devices and screen sizes.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/marketing-online-strategy-with-drawings_1134-76.jpg",
        },
        {
          id: "f2",
          title: "SEO Optimization",
          descriptions: [
            "Built-in search engine optimization to boost your visibility.",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-electronics-logo-templates_23-2148985012.jpg",
        },
        {
          id: "f3",
          title: "Fast Performance",
          descriptions: [
            "High-speed code structures for better user engagement.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/outline-responsive-design_1134-80.jpg",
        },
      ]}
      title="Comprehensive Web Services"
      description="Tailored development solutions for every stage of your business growth."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Me"
      title="Passionate Web Developer"
      description="I create stunning, functional websites designed to grow your business. With years of experience, I turn your vision into reality."
      subdescription="My approach blends technical precision with creative problem-solving."
      imageSrc="http://img.b2bpic.net/free-photo/scenery-designers-work_23-2149741797.jpg"
      mediaAnimation="blur-reveal"
      icon={Code}
    />
  </div>

  <div id="work" data-section="work">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Corporate Site",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-smartphone-display-mockup-white-background_9975-134379.jpg",
        },
        {
          id: "p2",
          name: "Ecommerce Hub",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-near-shopping-trolley-label_23-2147961916.jpg",
        },
        {
          id: "p3",
          name: "Tech Blog",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/black-friday-discount-composition-with-laptop_23-2147696411.jpg",
        },
        {
          id: "p4",
          name: "Portfolio App",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/nutritional-counter-app-concept_23-2149880618.jpg",
        },
        {
          id: "p5",
          name: "Service Portal",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/sale-discount-promotion-marketing-graphic-concept_53876-120962.jpg",
        },
        {
          id: "p6",
          name: "Dashboard UI",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/shopping-cart-small-present-near-laptop_23-2148015441.jpg",
        },
      ]}
      title="Featured Projects"
      description="A glimpse into my recent web design work."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "CEO",
          company: "TechCorp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
        },
        {
          id: "2",
          name: "Mark Jones",
          role: "Founder",
          company: "GrowthCo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-multiracial-business-team_1262-21007.jpg",
        },
        {
          id: "3",
          name: "Alice Chen",
          role: "Director",
          company: "Innovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/image-corporate-woman-working-office-sitting-front-laptop-preparing-business_1258-194628.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Manager",
          company: "Startup",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/startup-worker-uses-laptop-open-space-reviewing-project-data-documents-workstation-executive-assistant-working-marketing-strategy-business-development-ai-developer_482257-65810.jpg",
        },
        {
          id: "5",
          name: "Elena Smith",
          role: "Owner",
          company: "RetailPlus",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-businessman-glasses-looking-satisfied-smiling-holding-hands-waist-standing-w_1258-113634.jpg",
        },
      ]}
      title="Client Success Stories"
      description="What my partners say about working with me."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$1,500",
          subtitle: "Perfect for startups",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "Responsive Layout",
            "Basic SEO",
            "Fast Delivery",
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          price: "$3,500",
          subtitle: "Great for small businesses",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "Full SEO Setup",
            "Custom CMS",
            "Performance Optimization",
          ],
        },
        {
          id: "custom",
          badge: "Enterprise",
          price: "Custom",
          subtitle: "For custom needs",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "Custom App Dev",
            "Advanced Integrations",
            "Priority Support",
          ],
        },
      ]}
      title="Simple Pricing"
      description="Choose the right package to get your business online."
    />
  </div>

  <div id="proof" data-section="proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "AlphaTech",
        "BetaSolutions",
        "GammaGrowth",
        "DeltaDev",
        "EpsilonTech",
      ]}
      title="Trusted by Brands"
      description="I have helped these companies build professional digital assets."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's Connect"
      title="Start Your Project Today"
      description="Get in touch for a free project consultation and quote."
      buttons={[
        {
          text: "Send Email",
          href: "mailto:hello@webbuild.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Work",
              href: "#work",
            },
          ],
        },
        {
          items: [
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="WebBuild"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
