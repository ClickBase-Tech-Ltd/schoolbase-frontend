import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        disallow: [
          '/signup/verify',
          '/signup/success',
          '/forgot-password',
          '/reset-password',
          '/reset-pasword',
          '/purchase/success',
          '/admin$',
          '/admin/',
          '/teacher$',
          '/teacher/',
          '/staff$',
          '/staff/',
          '/employee$',
          '/employee/',
          '/parent$',
          '/parent/',
          '/accounting$',
          '/accounting/',
          '/schoolbase-admin$',
          '/schoolbase-admin/',
          '/country-admin$',
          '/country-admin/',
          '/api$',
          '/api/',
          '/.next/',
          '/node_modules/',
        ],
      },
    ],
    sitemap: 'https://schoolbase.live/sitemap.xml',
    host: 'https://schoolbase.live',
  }
}
