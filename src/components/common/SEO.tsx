import React from 'react';
import { SEO_CONFIG } from '../../constants/seo';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  url,
}) => {
  const seoTitle = title
    ? SEO_CONFIG.titleTemplate.replace('%s', title)
    : SEO_CONFIG.defaultTitle;

  const seoDescription = description || SEO_CONFIG.description;
  const seoImage = image || SEO_CONFIG.openGraph.images[0].url;
  const seoUrl = url || SEO_CONFIG.canonical;

  return (
    <>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />

      {/* Open Graph */}
      <meta property="og:type" content={SEO_CONFIG.openGraph.type} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:site_name" content={SEO_CONFIG.openGraph.siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content={SEO_CONFIG.twitter.cardType} />
      <meta name="twitter:site" content={SEO_CONFIG.twitter.site} />
      <meta name="twitter:creator" content={SEO_CONFIG.twitter.handle} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />

      <link rel="canonical" href={seoUrl} />
    </>
  );
};
