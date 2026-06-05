import type { Metadata } from "next";
import HeroSlider from "@/components/home/HeroSlider";
import ValueProposition from "@/components/home/ValueProposition";
import ServicesGrid from "@/components/home/ServicesGrid";
import IndustriesGrid from "@/components/home/IndustriesGrid";
import StatsCounter from "@/components/home/StatsCounter";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";
import NewsSection from "@/components/home/NewsSection";
import MapSection from "@/components/home/MapSection";

export const metadata: Metadata = {
  title: "VerifyBusiness.com | International Business Verification",
  description: "Verify Before You Sign. Anywhere. Canadian platform for business verification across Africa, Europe, and Asia.",
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ValueProposition />
      <ServicesGrid />
      <IndustriesGrid />
      <StatsCounter />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <NewsSection />
      <MapSection />
    </>
  );
}
