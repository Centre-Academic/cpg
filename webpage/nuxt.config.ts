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
    ],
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