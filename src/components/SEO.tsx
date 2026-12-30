import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ProductItem, FaqItem } from '../types';
import { OFFICIAL_ENTITY, CORE_PRODUCTS_SPECS } from '../data/initialData';

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
  brandName?: string;
  logoUrl?: string;
  telephone?: string;
  email?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  ratingValue?: string;
  reviewCount?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  streetAddress?: string;
  products?: ProductItem[];
  faqs?: FaqItem[];
  pageType?: 'website' | 'article' | 'product';
  currentRoute?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = OFFICIAL_ENTITY.metaTitle,
  description = OFFICIAL_ENTITY.metaDescription,
  keywords = 'bdgmerch, Bandung Merchandise, vendor merchandise custom Bandung, gelang karet custom Bandung, rubber wristband PVC, gantungan kunci karet 3D, pin enamel logam Bandung, kaos custom Cotton Combed Bandung, sablon Plastisol HD',
  ogImage = 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop&q=80',
  canonicalUrl = OFFICIAL_ENTITY.canonicalUrl,
  brandName = OFFICIAL_ENTITY.brandFullName,
  logoUrl = `${OFFICIAL_ENTITY.websiteUrl}/logo.png`,
  telephone = OFFICIAL_ENTITY.phoneE164,
  email = OFFICIAL_ENTITY.email,
  instagramUrl = OFFICIAL_ENTITY.instagramUrl,
  instagramHandle = OFFICIAL_ENTITY.instagramHandle,
  ratingValue = OFFICIAL_ENTITY.ratingValue,
  reviewCount = OFFICIAL_ENTITY.reviewCount,
  city = OFFICIAL_ENTITY.city,
  province = OFFICIAL_ENTITY.province,
  postalCode = OFFICIAL_ENTITY.postalCode,
  streetAddress = OFFICIAL_ENTITY.streetAddress,
  faqs = [],
  pageType = 'website',
  currentRoute = ''
}) => {
  const baseDomain = OFFICIAL_ENTITY.websiteUrl;
  const cleanRoute =
    currentRoute && currentRoute !== 'home'
      ? `/#${currentRoute}`
      : '/';
  const finalCanonical = `${baseDomain}${cleanRoute}`;
  const cleanWaDigits = telephone.replace(/[^0-9]/g, '') || OFFICIAL_ENTITY.whatsappDigits;

  const localBusinessSchema = {
    '@type': 'LocalBusiness',
    '@id': `${baseDomain}/#localbusiness`,
    name: brandName,
    alternateName: ['BDGMERCH', 'Bandung Merchandise', 'bdgmerch'],
    description: OFFICIAL_ENTITY.tagline,
    url: OFFICIAL_ENTITY.canonicalUrl,
    logo: logoUrl || ogImage,
    image: ogImage,
    email,
    telephone,
    foundingDate: OFFICIAL_ENTITY.foundingDate,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${streetAddress} (${OFFICIAL_ENTITY.areaNote})`,
      addressLocality: city,
      addressRegion: province,
      postalCode,
      addressCountry: 'ID'
    },
    areaServed: [
      { '@type': 'City', name: 'Bandung' },
      { '@type': 'Country', name: 'Indonesia' }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '15:00'
      }
    ],
    sameAs: [
      instagramUrl,
      OFFICIAL_ENTITY.googleMapsUrl,
      `https://wa.me/${cleanWaDigits}`
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      bestRating: '5.0',
      worstRating: '1.0',
      reviewCount
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Katalog 4 Produk Utama bdgmerch',
      itemListElement: CORE_PRODUCTS_SPECS.map((item, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Product',
          name: item.name,
          category: item.category,
          description: item.summary,
          image: item.imageUrl,
          brand: {
            '@type': 'Brand',
            name: OFFICIAL_ENTITY.brandName
          }
        }
      }))
    }
  };

  const itemListSchema = {
    '@type': 'ItemList',
    '@id': `${baseDomain}/#produk-utama`,
    name: '4 Produk Utama bdgmerch (Bandung Merchandise)',
    itemListElement: CORE_PRODUCTS_SPECS.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: item.name,
        category: item.category,
        description: `${item.summary} ${item.useCase}`,
        image: item.imageUrl,
        brand: {
          '@type': 'Brand',
          name: OFFICIAL_ENTITY.brandName
        }
      }
    }))
  };

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          '@type': 'FAQPage',
          '@id': `${baseDomain}/#faqpage`,
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer
            }
          }))
        }
      : null;

  const structuredDataGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      localBusinessSchema,
      itemListSchema,
      ...(faqSchema ? [faqSchema] : [])
    ]
  };

  return (
    <Helmet>
      <html lang="id" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={brandName} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl || finalCanonical} />

      {/* Local SEO & Geo Tags */}
      <meta name="geo.region" content="ID-JB" />
      <meta name="geo.placename" content="Kota Bandung, Jawa Barat, Indonesia" />

      {/* Open Graph */}
      <meta property="og:type" content={pageType} />
      <meta property="og:locale" content="id_ID" />
      <meta property="og:site_name" content={brandName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl || finalCanonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content="bdgmerch (Bandung Merchandise) — Vendor Merchandise & Apparel Custom Bandung Sejak 2012" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={instagramHandle} />
      <meta name="twitter:creator" content={instagramHandle} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={title} />

      {/* Theme */}
      <meta name="theme-color" content="#141414" />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredDataGraph)}
      </script>
    </Helmet>
  );
};
