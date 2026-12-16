import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const obras = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/obras' }),
  schema: z.object({
    titulo: z.string(),
    artista: z.string(),
    imagen: z.string().optional().default(''),
    tecnica: z.string().optional().default(''),
    medidas: z.string().optional().default(''),
    anio: z.number().optional(),
    precio: z.string().optional().default('Consultar'),
    estado: z.enum(['Disponible', 'Reservada', 'Vendida']).default('Disponible'),
    fecha: z.coerce.date().optional(),
  }),
});

const artistas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artistas' }),
  schema: z.object({
    nombre: z.string(),
    foto: z.string().optional().default(''),
    especialidad: z.string().optional().default(''),
    instagram: z.string().optional().default(''),
    web_personal: z.string().optional().default(''),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    autor: z.string().optional().default('Colectivo Galeoska'),
    fecha: z.coerce.date(),
    portada: z.string().optional().default(''),
    resumen: z.string().optional().default(''),
  }),
});

export const collections = { obras, artistas, blog };

