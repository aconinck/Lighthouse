import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset   = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

// ── Sanity configurado? ──────────────────────────────────────────────────────
export const isSanityConfigured = Boolean(projectId);

// ── Client (criado só se tiver projectId) ───────────────────────────────────
export const sanityClient = isSanityConfigured
  ? createClient({ projectId, dataset, useCdn: true, apiVersion: '2024-01-01' })
  : null;

// ── Image URL builder ────────────────────────────────────────────────────────
const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export const urlFor = (source: SanityImageSource) => {
  if (!builder) throw new Error('Sanity não configurado — defina PUBLIC_SANITY_PROJECT_ID');
  return builder.image(source);
};

// ── Queries ──────────────────────────────────────────────────────────────────
async function query<T>(groq: string, params?: Record<string, unknown>): Promise<T | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<T>(groq, params ?? {});
}

export async function getSiteSettings() {
  return query(`
    *[_type == "siteSettings"][0] {
      churchName, tagline, missionStatement,
      serviceDay, serviceTime,
      address, googleMapsUrl, email, phone,
      instagramHandle, facebookUrl, youtubeChannelUrl, givingUrl,
      heroBgImage, announcement
    }
  `);
}

export async function getLiveConfig() {
  return query(`
    *[_type == "liveConfig"][0] {
      isLive, youtubeVideoId, autoSchedule
    }
  `);
}

export async function getPastors() {
  return query(`
    *[_type == "pastor"] | order(order asc) {
      _id, name, role, photo, bio, order
    }
  `);
}

export async function getPrograms() {
  return query(`
    *[_type == "program"] | order(order asc) {
      _id, title, category, description, image, order
    }
  `);
}

export async function getRecentSermons(limit = 4) {
  return query(`
    *[_type == "sermon"] | order(date desc) [0...${limit}] {
      _id, title, pastor, series, date, youtubeUrl, thumbnail, description, scripture
    }
  `);
}

export async function getUpcomingEvents(limit = 6) {
  const now = new Date().toISOString();
  return query(`
    *[_type == "event" && date >= $now] | order(date asc) [0...${limit}] {
      _id, title, date, endDate, location, description, image, registrationUrl, featured
    }
  `, { now });
}

export async function getTestimonials(limit = 20) {
  return query(`
    *[_type == "testimonial"] | order(order asc) [0...${limit}] {
      _id, name, role, photo, text
    }
  `);
}

export async function getShopProducts(limit = 50) {
  return query(`
    *[_type == "product"] | order(featured desc, order asc) [0...${limit}] {
      _id, name, "slug": slug.current, price, category,
      description, image, inStock, featured
    }
  `);
}

export async function getShopProductBySlug(slug: string) {
  return query(`
    *[_type == "product" && slug.current == $slug][0] {
      _id, name, "slug": slug.current, price, category,
      description, image, inStock, featured
    }
  `, { slug });
}

export async function getRetreats(limit = 20) {
  return query(`
    *[_type == "retreat"] | order(date asc) [0...${limit}] {
      _id, title, "slug": slug.current, date, endDate,
      location, price, description, image, capacity, soldOut, ticketUrl, featured
    }
  `);
}

export async function getRetreatBySlug(slug: string) {
  return query(`
    *[_type == "retreat" && slug.current == $slug][0] {
      _id, title, "slug": slug.current, date, endDate,
      location, price, description, image, capacity, soldOut, ticketUrl, featured
    }
  `, { slug });
}

export async function getHomepageData() {
  if (!isSanityConfigured) return {};
  const [siteSettings, liveConfig, pastors, programs, sermons, events, testimonials] = await Promise.all([
    getSiteSettings(),
    getLiveConfig(),
    getPastors(),
    getPrograms(),
    getRecentSermons(4),
    getUpcomingEvents(6),
    getTestimonials(16),
  ]);
  return { siteSettings, liveConfig, pastors, programs, sermons, events, testimonials };
}
