export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
    host: '0.0.0.0',
    port: 8000,
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  components: [
    { path: '~/components/base', pathPrefix: false },
    { path: '~/components/icons', pathPrefix: false },
    '~/components',
  ],
  i18n: {
    strategy: 'no_prefix',
    defaultLocale: 'uz',
    locales: [
      { code: 'uz', language: 'uz-UZ', name: 'O\'zbekcha', file: 'uz.json' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'locale',
      fallbackLocale: 'uz',
    },
  },
})
