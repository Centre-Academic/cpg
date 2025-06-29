import { projectId, apiVersion, environment, token } from './env';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-05-15',
    css: ['~/assets/css/main.css'],
    devtools: { enabled: true },
    app: {
        head: {
            bodyAttrs: {
                class: 'bg-neutral-300',
            },
            link: [
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
            ],
        },
    },
    modules: [
        '@nuxt/icon',
        '@nuxt/ui',
        '@vueuse/motion/nuxt',
        '@vueuse/nuxt',
        '@nuxtjs/sanity',
        'dayjs-nuxt',
        '@nuxtjs/i18n',
        '@nuxt/test-utils/module',
    ],
    runtimeConfig: {
        sanity: {
            token,
        },
    },
    sanity: {
        projectId,
        dataset: environment,
        perspective: 'published',
        apiVersion,
    },
    i18n: {
        strategy: 'prefix_except_default',
        defaultLocale: 'en',
        locales: [
            { code: 'en', name: 'English', file: 'en.ts' },
            { code: 'ca', name: 'Català', file: 'ca.ts' },
            // { code: 'es', name: 'Castellano', file: 'es.ts' },
        ],
        bundle: {
            optimizeTranslationDirective: false, // https://github.com/nuxt-modules/i18n/issues/3238#issuecomment-2672492536
        },
    },
});