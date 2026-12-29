// Site-wide structured data, on every page: who runs the site (ProfessionalService, with the
// facts the footer states) and the WebSite itself. Search engines and AI assistants read these
// facts directly instead of inferring them from prose. Keep them identical to the footer.
import { services } from '~/data/services'

export default defineNuxtPlugin(() => {
  const cfg = useRuntimeConfig().public
  const site = (cfg.siteUrl as string).replace(/\/$/, '')
  useHead({
    script: [{
      key: 'org', type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService', '@id': `${site}/#org`, name: 'DeepGrowth', url: site,
            logo: `${site}/icon-512.png`, image: `${site}/images/og-deepgrowth.jpg`, slogan: 'Deeper roots. Higher growth.',
            description: 'Website development, AI marketing and lead generation in one package, delivered by Newham Solutions Pte. Ltd.',
            email: 'admin@newhamtech.com', telephone: '+65 8784 8588',
            address: { '@type': 'PostalAddress', streetAddress: '101 Kitchener Road, #03-14, Jalan Besar Plaza', addressLocality: 'Singapore', postalCode: '208511', addressCountry: 'SG' },
            location: [
              { '@type': 'Place', name: 'Singapore office', address: { '@type': 'PostalAddress', streetAddress: '101 Kitchener Road, #03-14, Jalan Besar Plaza', addressLocality: 'Singapore', postalCode: '208511', addressCountry: 'SG' } },
              { '@type': 'Place', name: 'Chennai office', address: { '@type': 'PostalAddress', streetAddress: '3rd Floor, Plot no. 21, Perungudi, OMR', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', postalCode: '600096', addressCountry: 'IN' } }
            ],
            areaServed: [{ '@type': 'Country', name: 'Singapore' }, { '@type': 'Country', name: 'India' }],
            parentOrganization: { '@type': 'Organization', name: 'Newham Solutions Pte. Ltd.', url: cfg.newhamUrl },
            hasOfferCatalog: {
              '@type': 'OfferCatalog', name: 'DeepGrowth services',
              itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.summary, url: `${site}/services/${s.slug}` } }))
            }
          },
          { '@type': 'WebSite', '@id': `${site}/#website`, url: site, name: 'DeepGrowth', inLanguage: 'en-SG', publisher: { '@id': `${site}/#org` } }
        ]
      })
    }]
  })
})
