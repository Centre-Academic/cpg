// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-05-15',
    css: ['~/assets/css/main.css'],
    devtools: { enabled: true },
    modules: [
        '@nuxt/icon',
        '@nuxt/ui',
        '@vueuse/motion/nuxt',
        '@vueuse/nuxt',
        '@nuxtjs/sanity',
        'dayjs-nuxt',
        '@nuxtjs/i18n',
    ],
    sanity: {
        projectId: 'fbmw17ft',
        dataset: 'production',
        apiVersion: '2025-06-18',
        token: 'skguDETmgmfRMDdJWkm5a5foM3poG4sGDu7WpEOCJOd5uR9lBUYE941PMXA0eP4Aak0ukv3DcwxvMgkRxRljozWLl1DzQwkTHAassRpH6nHsUIbnXCVHHLYtsAvm2Oba6uhsHman5vVKGyHWdhVqaryxOAYdou07hGoQcbxtYbHG0rPm467C',
    },
    i18n: {
        strategy: 'prefix_except_default',
        defaultLocale: 'en',
        locales: [
            { code: 'en', name: 'English', file: 'en.json' },
            { code: 'ca', name: 'Català', file: 'ca.json' },
            { code: 'es', name: 'Castellano', file: 'es.json' },
        ],
        bundle: {
            optimizeTranslationDirective: false, // https://github.com/nuxt-modules/i18n/issues/3238#issuecomment-2672492536
        },
    },
});