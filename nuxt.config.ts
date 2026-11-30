// https://nuxt.com/docs/api/configuration/nuxt-config
import { projects } from './app/data/projects'
declare const process: { env: Record<string, string | undefined> }

// Project images aren't all discoverable by the prerender crawler (the details
// dialog is client-only), so list every variant the UI requests.
const projectImageRoutes = projects.flatMap(({ id, image }) => [
  `/_ipx/f_webp${image.src}`,
  `/_ipx/f_webp&s_${image.width}x${image.height}${image.src}`,
  `/_ipx/f_webp/images/projects/${id}_thumb.webp`,
])

export default defineNuxtConfig({
  compatibilityDate: '2025-07-14',
  devtools: { enabled: true },
  ssr: true,
  typescript: {
    typeCheck: true,
    strict: true
  },
  extends: [
    // ['github:red-plug/layers-nutrix', { auth: process.env.GITHUB_TOKEN }]
  ],
  modules: [
    '@nuxtjs/tailwindcss',
    '@primevue/nuxt-module',
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/sitemap',
  ],
  fonts: {
    defaults: {
      subsets: ['latin'],
    },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: {
        class: 'scroll-smooth',
      },
    },
  },
  site: {
    url: process.env.APP_URL || 'https://fernandobg.com',
    name: 'Fernando Barajas | Software Engineer Portfolio',
  },
  i18n: {
    vueI18n: './i18n.config.ts',
    locales: [
      { code: 'es', language: 'es-MX', file: 'es.json' },
      { code: 'en', language: 'en-US', file: 'en.json' }
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    baseUrl: process.env.APP_URL || 'https://fernandobg.com',
  },
  primevue: {
    autoImport: false,
    components: {
      include: [
        'Button',
        'Avatar',
        'Textarea',
        'Tag',
        'Image',
        'Floatlabel',
        'Drawer',
        'Forms',
        'Dialog',
        'ScrollTop',
        'InputText'
      ]
    },
    directives: {
      include: [
        'Button',
        'Avatar',
        'Textarea',
        'Tag',
        'Image',
        'Floatlabel',
        'Drawer',
        'Forms',
        'Dialog',
        'ScrollTop',
        'InputText'
      ]
    },
    importTheme: {
      as: 'PortfolioTheme',
      from: '~~/themes/primevue',
    },
    options: {
      ripple: true,
    },
  },
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },
  colorMode: {
    classSuffix: '-mode',
  },
  icon: {
    serverBundle: 'auto',
    provider: 'iconify',
    clientBundle: {
      scan: true,
      icons: [
        // useTheme.ts
        'heroicons:computer-desktop',
        'heroicons:sun',
        'heroicons:moon',
        // LangSwitch.client.vue
        'circle-flags:mx',
        'circle-flags:us-um',
        // SectionStats.vue
        'heroicons:calendar-days',
        'heroicons:rocket-launch',
        'heroicons:code-bracket',
        'heroicons:building-office-2',
      ],
    },
  },
  image: {
    format: ['webp'],
    provider: 'ipx',
  },
  runtimeConfig: {
    serverToken: process.env.SERVER_TOKEN,
    public: {
      apiBase: process.env.API_URL,
      appUrl: process.env.APP_URL || 'https://fernandobg.com',
    }
  },
  nitro: {
    routeRules: {
      '/_nuxt/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
      '/_fonts/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
      '/images/**': { headers: { 'Cache-Control': 'public, max-age=2592000, s-maxage=2592000' } },
      '/_ipx/**': { headers: { 'Cache-Control': 'public, max-age=2592000, s-maxage=2592000' } },
    },
    prerender: {
      failOnError: false,
      routes: [
        '/_ipx/w_320&f_webp/images/me-md.webp',
        '/_ipx/w_640&f_webp/images/me-md.webp',
        '/_ipx/w_768&f_webp/images/me-md.webp',
        '/_ipx/w_1024&f_webp/images/me-md.webp',
        '/_ipx/w_1280&f_webp/images/me-md.webp',
        '/_ipx/w_1536&f_webp/images/me-md.webp',
        '/_ipx/w_2048&f_webp/images/me-md.webp',
        '/_ipx/w_2560&f_webp/images/me-md.webp',
        '/_ipx/w_3072&f_webp/images/me-md.webp',

        '/_ipx/f_webp&s_64x64/images/me-sm.webp',
        '/_ipx/f_webp&s_128x128/images/me-sm.webp',

        ...projectImageRoutes,

        '/_ipx/w_800&f_webp/images/me-xl.png',

        '/_ipx/f_webp/images/experiences/udg.webp',
        '/_ipx/f_webp/images/experiences/mt-logo.webp',
        '/_ipx/f_webp/images/experiences/cucei.webp',
        '/_ipx/f_webp/images/experiences/netcommerce.webp',
      ]
    }
  },
})
