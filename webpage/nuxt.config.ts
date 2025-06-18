// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-05-15',
    css: ['~/assets/css/main.css'],
    devtools: { enabled: true },
    modules: [
      '@nuxt/icon',
      '@nuxt/ui',
      '@hypernym/nuxt-gsap',
      '@vesp/nuxt-fontawesome',
      '@vueuse/motion/nuxt',
      '@vueuse/nuxt',
      '@nuxtjs/sanity',
    ],
    sanity: {
        projectId: 'fbmw17ft',
        dataset: 'production',
        token: 'skguDETmgmfRMDdJWkm5a5foM3poG4sGDu7WpEOCJOd5uR9lBUYE941PMXA0eP4Aak0ukv3DcwxvMgkRxRljozWLl1DzQwkTHAassRpH6nHsUIbnXCVHHLYtsAvm2Oba6uhsHman5vVKGyHWdhVqaryxOAYdou07hGoQcbxtYbHG0rPm467C',
    },
    fontawesome: {
        icons: {
            solid: ['envelope'],
            brands: ['orcid', 'google-scholar', 'github', 'twitter'],
        },
    },
    gsap: {
        composables: true,
        provide: false,
        extraPlugins: {
            scrollTrigger: true,
            flip: true,
        },
    },
});