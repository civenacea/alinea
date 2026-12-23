import { BrandSite } from '@/components/brand-site'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('projects')
  const projects = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => Number(b.data.featured) - Number(a.data.featured))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.data.title,
      description: entry.data.description,
      typology: entry.data.typology,
      location: entry.data.location,
      scale: entry.data.scale,
      image: entry.data.image,
      body: entry.body,
    }))

  return <BrandSite projects={projects} />
}
