import React from "react";
import rawWebsiteData from "@/data/kraftexaWebsiteData.json";
import { WebsiteData } from "@/types/websiteData";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import IndustriesSection from "@/components/IndustrySection";
import TestimonialsSection from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";

const websiteData = rawWebsiteData as WebsiteData;

export default function HomePage() {
  const { common, categories } = websiteData;
  const packagingCategory = categories.Packaging;
  const pageComponents =
    packagingCategory.templateComponents["template-1"].pages.home.components;
  const sections = packagingCategory.sections;

  const renderSection = (key: string, componentName: string) => {
    switch (key) {
      case "HeroSection":
        if (componentName === "KraftexaHero1") {
          return (
            <Hero
              key={`${key}-${componentName}`}
              data={sections.HeroSection.variants.KraftexaHero1}
            />
          );
        }
        return null;

      case "About":
        if (componentName === "KraftexaAbout1") {
          return (
            <AboutSection
              key={`${key}-${componentName}`}
              data={sections.About.variants.KraftexaAbout1}
              brandName={common.brandName}
            />
          );
        }
        return null;

      case "Services":
        if (componentName === "KraftexaServices1") {
          return (
            <ServicesSection
              key={`${key}-${componentName}`}
              data={sections.Services.variants.KraftexaServices1}
            />
          );
        }
        return null;

      case "Products":
        if (componentName === "KraftexaProducts1") {
          return (
            <ProductsSection
              key={`${key}-${componentName}`}
              data={sections.Products.variants.KraftexaProducts1}
            />
          );
        }
        return null;

      case "Industries":
        if (componentName === "KraftexaIndustries1") {
          return (
            <IndustriesSection
              key={`${key}-${componentName}`}
              data={sections.Industries.variants.KraftexaIndustries1}
            />
          );
        }
        return null;

      case "Testimonials":
        if (componentName === "KraftexaTestimonials1") {
          return (
            <TestimonialsSection
              key={`${key}-${componentName}`}
              data={sections.Testimonials.variants.KraftexaTestimonials1}
            />
          );
        }
        return null;

      case "ContactPage":
        if (componentName === "KraftexaContact1") {
          return (
            <ContactSection
              key={`${key}-${componentName}`}
              data={sections.ContactPage.variants.KraftexaContact1}
            />
          );
        }
        return null;

      default:
        return null;
    }
  };

  return (
    <main className="flex-1">
      {pageComponents.map((item) => renderSection(item.key, item.component))}
    </main>
  );
}