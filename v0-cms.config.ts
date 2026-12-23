import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Project portfolio',
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        date: fields.date(),
        status: z.enum(['draft', 'published']).default('draft'),
        tags: fields.tags().default([]),
        image: fields.image().optional(),
        typology: z.string().min(1),
        location: z.string().optional(),
        scale: z.string().optional(),
        featured: z.boolean().default(false),
      }),
    }),
  },
})
