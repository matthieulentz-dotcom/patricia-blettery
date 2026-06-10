import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    titre:     z.string(),
    date:      z.string(),
    categorie: z.string(),
    extrait:   z.string(),
    image:     z.string().optional(),
    featured:  z.boolean().default(false),
  }),
});

const rencontres = defineCollection({
  type: 'content',
  schema: z.object({
    titre:   z.string(),
    numero:  z.string(),
    tag:     z.string(),
    extrait: z.string(),
    portrait: z.string().optional(),
  }),
});

const books = defineCollection({
  type: 'content',
  schema: z.object({
    auteur:            z.string(),
    titre:             z.string(),
    note:              z.string(),
    couleur_couverture: z.string().default('#E8E0D4'),
  }),
});

const bulles = defineCollection({
  type: 'content',
  schema: z.object({
    titre:         z.string(),
    lieu:          z.string(),
    description:   z.string(),
    duree:         z.string(),
    fichier_audio: z.string().optional(),
  }),
});

const podcasts = defineCollection({
  type: 'content',
  schema: z.object({
    titre:      z.string(),
    badge:      z.string(),
    badge_type: z.enum(['rfi', 'perso', 'wip']),
    meta:       z.string(),
    duree:      z.string(),
    lien:       z.string().optional(),
  }),
});

export const collections = { articles, rencontres, books, bulles, podcasts };
