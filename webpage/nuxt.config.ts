import { projectId, apiVersion, environment, token, domain } from './env';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    future: {
        compatibilityVersion: 4,
    },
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
        '@pinia/nuxt',
        'nuxt-mail',
    ],
    runtimeConfig: {
        sanity: {
            token,
        },
        mail: {
            message: {
                to: process.env.NUXT_MAIL_MESSAGE_TO,
            },
            smtp: {
                host: 'smtp.gmail.com',
                port: 587,
                auth: {
                    user: process.env.NUXT_MAIL_SMTP_AUTH_USER,
                    pass: process.env.NUXT_MAIL_SMTP_AUTH_PASS,
                },
            },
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
        locales: [{
            code: 'en',
            language: 'en-GB',
            name: 'English',
            files: ['shared.ts', 'en.ts'],
        }, {
            code: 'ca',
            language: 'ca-ES',
            name: 'Català',
            files: ['shared.ts', 'ca.ts'],
        }],
        baseUrl: `https://${domain}`,
        bundle: {
            optimizeTranslationDirective: false, // https://github.com/nuxt-modules/i18n/issues/3238#issuecomment-2672492536
        },
    },
});