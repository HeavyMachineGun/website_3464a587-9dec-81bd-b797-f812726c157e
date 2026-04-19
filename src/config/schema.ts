import { z } from 'astro/zod';

/**
 * Zod schema for the landing page content.
 * Used for build-time validation of src/content/landing/default.json.
 */
export const landingSchema = z.object({
  hero: z.object({
    badge: z.string().optional(),
    title: z.string().min(1, 'Hero title is required'),
    titleGradient: z.string().optional(),
    subtitle: z.string().min(1, 'Hero subtitle is required'),
    ctaText: z.string().min(1, 'CTA text is required'),
    ctaLink: z.string().min(1, 'CTA link is required'),
    nodes: z
      .array(
        z.object({
          label: z.string(),
          icon: z.string(),
          color: z.string(),
        }),
      )
      .optional(),
  }),
  features: z.object({
    type: z.enum(['carousel', 'tabs']),
    title: z.string().optional(),
    items: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          badge: z.string().optional(),
          tagline: z.string().optional(),
          description: z.string(),
          features: z.array(z.string()).optional(),
          ctaText: z.string().optional(),
          ctaLink: z.string().optional(),
          accentColor: z.string().optional(),
          icon: z.string().optional(),
        }),
      )
      .min(1, 'At least one feature is required'),
  }),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
      type: z.enum(['website', 'article', 'software']).optional(),
    })
    .optional(),
});

export type LandingData = z.infer<typeof landingSchema>;
export type HeroData = LandingData['hero'];
export type FeatureData = LandingData['features'][number];
