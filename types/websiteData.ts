export interface SocialLinks {
  facebook: string;
  instagram: string;
  linkedin: string;
  twitter: string;
}

export interface CommonData {
  siteName: string;
  brandName: string;
  tagline: string;
  socialLinks: SocialLinks;
}

export interface NavLinkItem {
  title: string;
  path: string;
  active?: boolean;
}

export interface CtaButtonData {
  text: string;
  path: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface KraftexaHeaderVariant {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaButton: CtaButtonData;
}

export interface HeroShowcaseCard {
  id: number;
  title: string;
  src: string;
  bgClass: string;
}

export interface KraftexaHeroVariant {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  backgroundImage: string;
  backgroundAlt: string;
  showcaseCards: HeroShowcaseCard[];
}

export type AboutPillarIcon = "layers" | "leaf" | "box";

export interface AboutPillarItem {
  id: string;
  label: string;
  icon: AboutPillarIcon;
}

export interface KraftexaAboutVariant {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  topImage: ImageAsset;
  bottomImage: ImageAsset;
  pillars: AboutPillarItem[];
}

export type ServiceIconType =
  | "package-open"
  | "layers"
  | "box"
  | "bag"
  | "leaf"
  | "bulk"
  | "gear";

export interface ServiceItemData {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: ServiceIconType;
}

export interface KraftexaServicesVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  items: ServiceItemData[];
}

export type ProductIconType = "box" | "bag" | "utensils" | "roll" | "layers";

export interface ProductItemData {
  id: string;
  title: string;
  image: string;
  icon: ProductIconType;
}

export interface KraftexaProductsVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  items: ProductItemData[];
}

export type IndustryIconType =
  | "cart"
  | "utensils"
  | "pill"
  | "factory"
  | "leaf"
  | "truck"
  | "laptop"
  | "gift";

export interface IndustryItemData {
  id: string;
  title: string;
  image: string;
  icon: IndustryIconType;
}

export interface KraftexaIndustriesVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  items: IndustryItemData[];
}

export interface TestimonialReviewItem {
  id: number;
  rating: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface KraftexaTestimonialsVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  reviews: TestimonialReviewItem[];
}

export interface ContactInfoBlock {
  location: {
    label: string;
    value: string;
  };
  phone: {
    label: string;
    display: string;
    href: string;
  };
  email: {
    label: string;
    display: string;
    href: string;
  };
}

export interface ContactFormPlaceholders {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ContactFormConfig {
  title: string;
  submitButtonText: string;
  successMessage: string;
  placeholders: ContactFormPlaceholders;
  serviceOptions: string[];
}

export interface KraftexaContactVariant {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  description: string;
  info: ContactInfoBlock;
  form: ContactFormConfig;
}

export interface FooterLinkItem {
  title: string;
  path: string;
}

export interface KraftexaFooterVariant {
  logo: string;
  about: string;
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  industriesTitle: string;
  industries: FooterLinkItem[];
  contactTitle: string;
  address: string;
  phone: string;
  email: string;
  copyright: string;
}

export interface PageComponentMapping {
  key: string;
  component: string;
}

export interface TemplateConfig {
  shared: {
    Header: string;
    Footer: string;
  };
  pages: {
    home: {
      components: PageComponentMapping[];
    };
    [pageName: string]: {
      components: PageComponentMapping[];
    };
  };
}

export interface CategorySections {
  Header: {
    variants: {
      KraftexaHeader1: KraftexaHeaderVariant;
    };
  };
  HeroSection: {
    variants: {
      KraftexaHero1: KraftexaHeroVariant;
    };
  };
  About: {
    variants: {
      KraftexaAbout1: KraftexaAboutVariant;
    };
  };
  Services: {
    variants: {
      KraftexaServices1: KraftexaServicesVariant;
    };
  };
  Products: {
    variants: {
      KraftexaProducts1: KraftexaProductsVariant;
    };
  };
  Industries: {
    variants: {
      KraftexaIndustries1: KraftexaIndustriesVariant;
    };
  };
  Testimonials: {
    variants: {
      KraftexaTestimonials1: KraftexaTestimonialsVariant;
    };
  };
  ContactPage: {
    variants: {
      KraftexaContact1: KraftexaContactVariant;
    };
  };
  Footer: {
    variants: {
      KraftexaFooter1: KraftexaFooterVariant;
    };
  };
}

export interface CategoryConfig {
  templateComponents: Record<string, TemplateConfig>;
  sections: CategorySections;
}

export interface WebsiteData {
  common: CommonData;
  categories: {
    Packaging: CategoryConfig;
    [categoryName: string]: CategoryConfig;
  };
}

