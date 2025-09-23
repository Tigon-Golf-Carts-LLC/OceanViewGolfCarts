import { useEffect } from "react";
import { SEOMetadata, generateSEOMetadata } from "@/utils/seo";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  townName?: string;
  // New props for enhanced metadata
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  twitterImage?: string;
  h1Text?: string;
  filename?: string;
  customBenefit?: string;
  heroImage?: string;
  backgroundStyle?: any;
  // Auto-generate metadata from page content
  autoGenerate?: boolean;
}

export default function SEOHead({ 
  title, 
  description, 
  keywords, 
  canonicalUrl,
  townName,
  ogImage,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  twitterImage,
  h1Text,
  filename,
  customBenefit,
  heroImage,
  backgroundStyle,
  autoGenerate = false
}: SEOHeadProps) {
  useEffect(() => {
    // Auto-generate metadata if requested
    let finalTitle = title;
    let finalDescription = description;
    let finalKeywords = keywords;
    let finalOgImage = ogImage || "/og/logo.png";
    
    if (autoGenerate) {
      const generated = generateSEOMetadata({
        title: title,
        h1Text: h1Text,
        filename: filename,
        customDescription: customBenefit ? `${customBenefit} Call 1-844-844-6638.` : undefined,
        heroImage: heroImage,
        backgroundStyle: backgroundStyle,
        keywords: keywords,
        canonicalUrl: canonicalUrl
      });
      
      finalTitle = generated.title;
      finalDescription = generated.description;
      finalKeywords = generated.keywords;
      finalOgImage = generated.image;
    }
    
    // Ensure description ends with phone number if not already present
    if (finalDescription && !finalDescription.includes('1-844-844-6638')) {
      finalDescription = finalDescription.replace(/\.$/, '') + '. Call 1-844-844-6638.';
    }
    
    // Set page title
    document.title = finalTitle || "Ocean View Golf Carts - Premium Golf Cart Dealership";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    const descriptionContent = finalDescription || "Premium electric golf carts and professional service throughout Cape May County. Call 1-844-844-6638.";
    if (metaDescription) {
      metaDescription.setAttribute("content", descriptionContent);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = descriptionContent;
      document.head.appendChild(meta);
    }
    
    // Update meta keywords
    const keywordContent = finalKeywords || "golf carts, Ocean View, Cape May County, electric golf carts, golf cart sales, golf cart service";
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute("content", keywordContent);
    } else {
      const meta = document.createElement("meta");
      meta.name = "keywords";
      meta.content = keywordContent;
      document.head.appendChild(meta);
    }
    
    // Set canonical URL
    if (canonicalUrl) {
      const canonicalLink = document.querySelector('link[rel="canonical"]');
      if (canonicalLink) {
        canonicalLink.setAttribute("href", canonicalUrl);
      } else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = canonicalUrl;
        document.head.appendChild(link);
      }
    }
    
    // Set favicon
    const existingFavicon = document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
      existingFavicon.setAttribute("href", "/attached_assets/Ocean View Golf Carts (1)_1755799993409.png");
    } else {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      favicon.href = "/attached_assets/Ocean View Golf Carts (1)_1755799993409.png";
      document.head.appendChild(favicon);
    }
    
    // Set apple touch icon
    const existingAppleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (existingAppleIcon) {
      existingAppleIcon.setAttribute("href", "/attached_assets/Ocean View Golf Carts (1)_1755799993409.png");
    } else {
      const appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = "/attached_assets/Ocean View Golf Carts (1)_1755799993409.png";
      document.head.appendChild(appleIcon);
    }
    
    // Open Graph tags
    const updateOGTag = (property: string, content: string) => {
      const existingTag = document.querySelector(`meta[property="${property}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.setAttribute("property", property);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };
    
    updateOGTag("og:title", finalTitle || "Ocean View Golf Carts - Premium Golf Cart Dealership");
    updateOGTag("og:description", descriptionContent);
    updateOGTag("og:type", "website");
    updateOGTag("og:image", finalOgImage);
    updateOGTag("og:image:width", ogImageWidth.toString());
    updateOGTag("og:image:height", ogImageHeight.toString());
    updateOGTag("og:image:type", "image/png");
    if (canonicalUrl) {
      updateOGTag("og:url", canonicalUrl);
    }
    
    // Twitter Card tags
    const updateTwitterTag = (name: string, content: string) => {
      const existingTag = document.querySelector(`meta[name="${name}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.name = name;
        meta.content = content;
        document.head.appendChild(meta);
      }
    };
    
    updateTwitterTag("twitter:card", "summary_large_image");
    updateTwitterTag("twitter:title", finalTitle || "Ocean View Golf Carts - Premium Golf Cart Dealership");
    updateTwitterTag("twitter:description", descriptionContent);
    updateTwitterTag("twitter:image", twitterImage || finalOgImage);
    
    // Structured Data (JSON-LD)
    if (townName) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `Ocean View Golf Carts - ${townName}`,
        "description": description,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": townName,
          "addressRegion": "NJ",
          "addressCountry": "US"
        },
        "telephone": "1-844-844-6638",
        "url": canonicalUrl,
        "serviceArea": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": "39.9526",
            "longitude": "-74.1959"
          },
          "geoRadius": "50000"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Golf Cart Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Electric Golf Carts"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Maintenance"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Golf Cart Rentals"
              }
            }
          ]
        }
      };
      
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) {
        existingScript.textContent = JSON.stringify(structuredData);
      } else {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(structuredData);
        document.head.appendChild(script);
      }
    }
  }, [title, description, keywords, canonicalUrl, townName, ogImage, ogImageWidth, ogImageHeight, twitterImage, h1Text, filename, customBenefit, heroImage, backgroundStyle, autoGenerate]);

  return null;
}