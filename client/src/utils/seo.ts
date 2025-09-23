import { ReactElement } from "react";

// Types for SEO metadata
export interface SEOMetadata {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  keywords?: string;
  canonicalUrl?: string;
}

export interface PageSEOProps {
  pageTitle?: string;
  heroImage?: string;
  heroBackground?: string;
  backgroundImage?: string;
  children?: ReactElement | ReactElement[];
}

// Default fallback image and dimensions
const DEFAULT_OG_IMAGE = "/og/logo.png";
const DEFAULT_IMAGE_WIDTH = 1200;
const DEFAULT_IMAGE_HEIGHT = 630;

/**
 * Extracts the page title from H1 element, props, or filename fallback
 */
export function extractPageTitle(
  pageTitle?: string,
  h1Text?: string,
  filename?: string
): string {
  // Priority: explicit pageTitle prop > H1 text > filename
  if (pageTitle) {
    return pageTitle;
  }
  
  if (h1Text) {
    return h1Text;
  }
  
  if (filename) {
    return convertFileNameToTitle(filename);
  }
  
  return "Ocean View Golf Carts - Premium Golf Cart Dealership";
}

/**
 * Converts filename to Title Case for fallback titles
 */
function convertFileNameToTitle(filename: string): string {
  return filename
    .replace(/([A-Z])/g, ' $1') // Add space before capital letters
    .replace(/^./, str => str.toUpperCase()) // Capitalize first letter
    .replace(/page$/i, '') // Remove 'Page' suffix
    .trim();
}

/**
 * Generates SEO-optimized meta description with benefit sentence + phone number
 */
export function generateMetaDescription(title: string, customBenefit?: string): string {
  let benefit = customBenefit;
  
  if (!benefit) {
    // Generate benefit sentence based on page title
    if (title.toLowerCase().includes('inventory')) {
      benefit = "Browse our extensive selection of premium electric golf carts with expert service and competitive pricing.";
    } else if (title.toLowerCase().includes('rental')) {
      benefit = "Rent high-quality golf carts for your special events with flexible terms and professional service.";
    } else if (title.toLowerCase().includes('service')) {
      benefit = "Professional golf cart maintenance and repair services to keep your vehicle running perfectly.";
    } else if (title.toLowerCase().includes('about')) {
      benefit = "Learn about Ocean View Golf Carts' commitment to quality products and exceptional customer service.";
    } else if (title.toLowerCase().includes('contact')) {
      benefit = "Get in touch with our expert team for personalized golf cart sales and service solutions.";
    } else if (title.toLowerCase().includes('denago') || title.toLowerCase().includes('evolution')) {
      benefit = "Discover premium electric golf carts with advanced features and superior performance.";
    } else if (title.toLowerCase().includes('financing')) {
      benefit = "Explore flexible financing options to make your dream golf cart purchase affordable and easy.";
    } else {
      benefit = "Discover premium electric golf carts with professional service throughout Cape May County.";
    }
  }
  
  return `${benefit} Call 1-844-844-6638.`;
}

/**
 * Detects hero image from various sources with fallback
 */
export function detectHeroImage(props: any, defaultImage?: string): {
  image: string;
  width: number;
  height: number;
} {
  // Check for various image prop patterns
  const heroImage = props?.heroImage || 
                   props?.heroBackground || 
                   props?.backgroundImage ||
                   props?.image ||
                   defaultImage;
  
  if (heroImage && heroImage !== DEFAULT_OG_IMAGE) {
    return {
      image: heroImage,
      width: DEFAULT_IMAGE_WIDTH,
      height: DEFAULT_IMAGE_HEIGHT
    };
  }
  
  // Fallback to logo
  return {
    image: DEFAULT_OG_IMAGE,
    width: DEFAULT_IMAGE_WIDTH,
    height: DEFAULT_IMAGE_HEIGHT
  };
}

/**
 * Extracts background image from style props or background utility functions
 */
export function extractBackgroundImage(styleProps?: any): string | null {
  if (!styleProps) return null;
  
  // Check for backgroundImage in style object
  if (typeof styleProps === 'object' && styleProps.backgroundImage) {
    const bgImage = styleProps.backgroundImage;
    // Extract URL from CSS url() function
    const match = bgImage.match(/url\(['"]?([^'"]*?)['"]?\)/);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  return null;
}

/**
 * Generates complete SEO metadata for a page
 */
export function generateSEOMetadata(options: {
  title?: string;
  h1Text?: string;
  filename?: string;
  customDescription?: string;
  heroImage?: string;
  backgroundStyle?: any;
  keywords?: string;
  canonicalUrl?: string;
}): SEOMetadata {
  const title = extractPageTitle(options.title, options.h1Text, options.filename);
  const description = options.customDescription || generateMetaDescription(title);
  
  // Try to detect hero image from multiple sources
  const backgroundImage = extractBackgroundImage(options.backgroundStyle);
  const heroImageData = detectHeroImage({
    heroImage: options.heroImage,
    backgroundImage: backgroundImage
  });
  
  return {
    title,
    description,
    image: heroImageData.image,
    imageWidth: heroImageData.width,
    imageHeight: heroImageData.height,
    keywords: options.keywords || generateDefaultKeywords(title),
    canonicalUrl: options.canonicalUrl
  };
}

/**
 * Generates default keywords based on page title and content
 */
function generateDefaultKeywords(title: string): string {
  const baseKeywords = "golf carts, Ocean View, Cape May County, electric golf carts, golf cart sales, golf cart service";
  
  const additionalKeywords = [];
  
  if (title.toLowerCase().includes('denago')) {
    additionalKeywords.push('DENAGO golf carts', 'DENAGO dealer');
  }
  
  if (title.toLowerCase().includes('evolution')) {
    additionalKeywords.push('Evolution golf carts', 'Evolution dealer');
  }
  
  if (title.toLowerCase().includes('inventory')) {
    additionalKeywords.push('golf cart inventory', 'golf cart dealer');
  }
  
  if (title.toLowerCase().includes('rental')) {
    additionalKeywords.push('golf cart rentals', 'golf cart hire');
  }
  
  if (title.toLowerCase().includes('service') || title.toLowerCase().includes('repair')) {
    additionalKeywords.push('golf cart repair', 'golf cart maintenance');
  }
  
  return [baseKeywords, ...additionalKeywords].join(', ');
}

/**
 * Creates structured data for vehicle pages
 */
export function generateVehicleStructuredData(vehicle: {
  name: string;
  price?: number;
  brand: string;
  description?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": vehicle.name,
    "brand": {
      "@type": "Brand",
      "name": vehicle.brand
    },
    "description": vehicle.description || `Premium ${vehicle.brand} electric golf cart`,
    "image": vehicle.image,
    "offers": {
      "@type": "Offer",
      "price": vehicle.price || "Call for pricing",
      "priceCurrency": "USD",
      "seller": {
        "@type": "Organization",
        "name": "Ocean View Golf Carts"
      },
      "availability": "https://schema.org/InStock"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": vehicle.brand
    }
  };
}

/**
 * Hook to extract H1 text from DOM after component mount
 * Used when H1 text isn't available as a prop
 */
export function getH1TextFromDOM(): string | null {
  if (typeof document === 'undefined') return null;
  
  const h1Element = document.querySelector('h1');
  return h1Element ? h1Element.textContent?.trim() || null : null;
}