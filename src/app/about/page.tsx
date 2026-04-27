"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Code } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider borderRadius="soft" contentWidth="compact" background="circleGradient">
      <ReactLenis root>
        <NavbarLayoutFloatingOverlay
            navItems={[{ name: "Home", id: "/" }, { name: "About", id: "/about" }, { name: "Contact", id: "/contact" }]} 
            brandName="WebBuild Agency"
        />
        <TestimonialAboutCard
            tag="About Me"
            title="Passionate Web Developer"
            description="I create stunning, functional websites designed to grow your business."
            subdescription="My approach blends technical precision with creative problem-solving."
            icon={Code}
            imageSrc="http://img.b2bpic.net/free-photo/scenery-designers-work_23-2149741797.jpg"
        />
        <TestimonialCardOne
            gridVariant="three-columns-all-equal-width"
            animationType="slide-up"
            testimonials={[{ id: "1", name: "Sarah Miller", role: "CEO", company: "TechCorp", rating: 5 }]}
            title="What Partners Say"
        />
        <FooterLogoEmphasis logoText="WebBuild" columns={[{ items: [{ label: "Home", href: "/" }]}]} />
      </ReactLenis>
    </ThemeProvider>
  );
}