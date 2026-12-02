import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../../context/DataContext';

const SITE_URL = 'https://happinesssamurai.com';

const ROUTE_TO_SLUG = {
  '/': 'home',
  '/about-us': 'about-us',
  '/founder': 'founder',
  '/why-hqx': 'why-hqx',
  '/eudaimonic-transformation': 'eudaimonic-transformation',
  '/well-being-ethos': 'well-being-ethos',
  '/leadership-deep-dive': 'leadership-deep-dive',
  '/engaging-workshops': 'engaging-workshops',
  '/keynotes': 'keynotes',
  '/micro-courses': 'micro-courses',
  '/happyu-app': 'happyu-app',
  '/team': 'team',
  '/podcast': 'podcast',
  '/books': 'books',
  '/contact': 'contact'
};

const ROUTE_META = {
  '/': {
    title: 'HQX | Happiness Samurai — Manny Anchan | Corporate Well-Being & Leadership',
    description:
      'Transform corporate cultures through Manny Anchan’s HQ Functional Enhancement Model and Eudaimonic Transformation. 25+ years of executive stewardship across 9 nations.'
  },
  '/about-us': {
    title: 'About HQX | Happiness Quotient Global — Eudaimonic Corporate Culture',
    description:
      'Discover Happiness Quotient Global (HQX): bridging applied neuroscience, Japanese eudaimonia, and C-suite execution to elevate organizational vitality.'
  },
  '/founder': {
    title: 'Manny Anchan | Founder & Happiness Samurai — HQX',
    description:
      'Meet Manny Anchan, Harvard & Columbia Business School alum with 25+ years of corporate leadership at GE Capital, HDFC, Barclays, and ABN AMRO.'
  },
  '/why-hqx': {
    title: 'Why HQX | Measurable ROI of Eudaimonic Transformation',
    description:
      'See how HQX reduces senior attrition, prevents burnout, and elevates enterprise productivity across 250,000+ catalyzed professionals.'
  },
  '/eudaimonic-transformation': {
    title: 'Eudaimonic Transformation | HQ Functional Enhancement Model — HQX',
    description:
      'Explore the systematic 5-pillar Eudaimonic Transformation architecture built for resilient leadership and high-performing enterprise cultures.'
  },
  '/well-being-ethos': {
    title: '5 Well-Being Pillars | Holistic Corporate Ethos — HQX',
    description:
      'Physical, Emotional, Intellectual, Social, and Purposeful well-being pillars powering sustainable leadership and thriving workplace ecosystems.'
  },
  '/leadership-deep-dive': {
    title: 'Leadership Deep Dive | Executive Offsites & C-Suite Retreats — HQX',
    description:
      'High-impact leadership immersions and executive retreats personally facilitated by Manny Anchan and HQX multidisciplinary faculty.'
  },
  '/engaging-workshops': {
    title: 'Engaging Workshops | Interactive Corporate Masterclasses — HQX',
    description:
      'Interactive corporate workshops on strategic thinking, mindfulness, grit, conscious parenting, and energy architecture grounded in Happiness Decoded.'
  },
  '/keynotes': {
    title: 'Keynotes & Friday Talks | Manny Anchan — 4x TEDx Speaker',
    description:
      'Book 4x TEDx speaker Manny Anchan for transformative corporate keynotes, townhalls, and Friday Talks across global conferences.'
  },
  '/micro-courses': {
    title: '100-Day Micro Courses | Mini Masteries & Self-Paced Blueprints — HQX',
    description:
      '100-day daily micro-rituals and self-paced masteries on Ikigai, Happiness in Money, and emotional resilience for enterprise teams.'
  },
  '/happyu-app': {
    title: 'HappyU App | Digital Well-Being Companion (iOS & Android) — HQX',
    description:
      'Scale daily eudaimonic habits across your enterprise with HappyU — trusted by 50,000+ users for guided mindfulness and habit streaks.'
  },
  '/team': {
    title: 'Global Faculty & Advisory Board | HQX',
    description:
      'Meet HQX’s multidisciplinary advisory faculty of Olympic medalists, C-suite veterans, authors, and well-being practitioners.'
  },
  '/podcast': {
    title: 'HQX Podcast & Print Media | Stories, Mindset and Insights',
    description:
      'Fortnightly dialogues hosted by Manny Anchan featuring founders, leaders, and creators, plus national and global editorial coverage.'
  },
  '/books': {
    title: 'Books by Manny Anchan (2020–2025) | Happiness Samurai Series — HQX',
    description:
      'Explore Happiness Habits, Happiness Decoded, Happiness in Money, Happiness Conversations, Happiness Memoir, and Happiness Samurai.'
  },
  '/contact': {
    title: 'Book Manny Anchan | Initiate Corporate Intervention — HQX',
    description:
      'Connect with Manny Anchan’s executive desk for corporate workshops, C-suite offsites, keynotes, and enterprise well-being deployments.'
  }
};

function toAbsoluteUrl(urlOrPath) {
  if (!urlOrPath) return `${SITE_URL}/images/og-preview.jpg`;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${SITE_URL}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

export default function RouteSEO() {
  const { pathname } = useLocation();
  const { getPageSection } = useData();

  useEffect(() => {
    const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const normalized = cleanPath === '/about' ? '/about-us' : cleanPath;
    const isAdmin = normalized.startsWith('/admin');
    const slug = ROUTE_TO_SLUG[normalized] || 'home';
    const fallbackMeta = ROUTE_META[normalized] || ROUTE_META['/'];
    const seoSec = !isAdmin ? getPageSection(slug, '_seo') : null;
    const seoExtra = seoSec?.extra_json || {};

    const title = isAdmin
      ? 'HQX Admin CMS | Happiness Quotient Global'
      : seoSec?.title || fallbackMeta.title;
    const description = seoSec?.body_text || fallbackMeta.description;
    const keywords =
      seoSec?.subtitle ||
      'Manny Anchan, HQX, Happiness Samurai, Happiness Quotient Global, Corporate Well-Being, Eudaimonic Transformation, Executive Coaching';
    const robots = isAdmin ? 'noindex, nofollow' : seoSec?.cta_link || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    const canonicalUrl = seoSec?.cta_label || `${SITE_URL}${normalized}`;
    const ogTitle = seoExtra.og_title || title;
    const ogDescription = seoExtra.og_description || description;
    const ogImage = toAbsoluteUrl(seoSec?.image_url || '/images/og-preview.jpg');
    const twitterCard = seoExtra.twitter_card || 'summary_large_image';
    const twitterHandle = seoExtra.twitter_handle || '@MannyAnchan';

    document.title = title;

    const upsertMeta = (attrName, attrValue, content) => {
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', robots);

    upsertMeta('property', 'og:title', ogTitle);
    upsertMeta('property', 'og:description', ogDescription);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', 'Happiness Quotient Global');
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:secure_url', ogImage);

    upsertMeta('name', 'twitter:card', twitterCard);
    upsertMeta('name', 'twitter:site', twitterHandle);
    upsertMeta('name', 'twitter:title', ogTitle);
    upsertMeta('name', 'twitter:description', ogDescription);
    upsertMeta('name', 'twitter:image', ogImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    if (!isAdmin) {
      let jsonLdEl = document.getElementById('route-jsonld');
      if (!jsonLdEl) {
        jsonLdEl = document.createElement('script');
        jsonLdEl.id = 'route-jsonld';
        jsonLdEl.type = 'application/ld+json';
        document.head.appendChild(jsonLdEl);
      }
      jsonLdEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImage
        },
        isPartOf: {
          '@type': 'WebSite',
          name: 'HQX — Happiness Quotient Global',
          url: SITE_URL
        }
      });
    }
  }, [pathname, getPageSection]);

  return null;
}
