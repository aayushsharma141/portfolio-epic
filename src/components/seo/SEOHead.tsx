import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { personalInfo } from '@/data/portfolio';

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
}

/** Updates document metadata for the currently active client-side route. */
export function SEOHead({
  title,
  description,
  image = personalInfo.portraitImage,
  type = 'website',
}: SEOHeadProps) {
  const location = useLocation();

  const fullTitle = title
    ? title.includes(personalInfo.name)
      ? title
      : `${title} | ${personalInfo.name}`
    : `${personalInfo.name} | ${personalInfo.tagline}`;
  const fullDescription = description || personalInfo.heroIntroduction;
  const fullUrl = `${window.location.origin}${location.pathname}`;

  useEffect(() => {
    document.title = fullTitle;

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    updateMetaTag('description', fullDescription);
    updateMetaTag('og:title', fullTitle, true);
    updateMetaTag('og:description', fullDescription, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:site_name', personalInfo.name, true);
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', fullTitle);
    updateMetaTag('twitter:description', fullDescription);
    updateMetaTag('twitter:image', image);
    updateMetaTag('author', personalInfo.name);
    updateMetaTag(
      'keywords',
      `Aayush Sharma, office executive, operations, web development, ${personalInfo.tagline}`,
    );

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = fullUrl;
  }, [fullTitle, fullDescription, fullUrl, image, type]);

  return null;
}
