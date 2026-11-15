import { Helmet } from 'react-helmet-async';

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string;
  structuredData?: Record<string, unknown>;
}

export function SEO({
  title = 'raigen. — Conversion-Focused Web Designer & Engineer',
  description = 'Portfolio of raigen, building modern websites and web applications for SaaS startups, founders, and tech-driven businesses with pixel-perfect frontend engineering and conversion psychology.',
  canonicalUrl,
  image = 'https://project-images-pi.vercel.app/images/pr.png',
  type = 'website',
  keywords = 'web designer, frontend engineer, SaaS landing page, conversion optimization, Next.js, React, MVP architecture, Raigen Studios',
  structuredData,
}: SEOProps) {
  const currentUrl = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : 'https://raigenstudios.com');

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={currentUrl} />

      {/* OpenGraph Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="raigen. — Raigen Studios" />

      {/* Twitter / X Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured JSON-LD Data if specified */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}
