// India guides: Markdown in content/guides-india (same front matter as content/guides, plus optional
// `tool:` = an /in/tools slug), published at /in/resources/<slug>. Bundled at build time.
import { parseGuide, type Guide } from './guides'

const files = import.meta.glob('../content/guides-india/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const indiaGuides: Guide[] = Object.values(files).map(parseGuide).filter((g): g is Guide => !!g)
  .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))

export const indiaGuideBySlug = (slug: string) => indiaGuides.find((g) => g.slug === slug)
