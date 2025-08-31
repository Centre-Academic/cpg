import { projectId, apiVersion, environment, token, domain } from './env';
import vuePlugin from '@vitejs/plugin-vue';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    future: {
        compatibilityVersion: 4,
    },
    compatibilityDate: '2025-05-15',
    css: ['~/assets/css/main.css'],
    devtools: { enabled: true },
    nitro: {
        rollupConfig: {
            plugins: [vuePlugin()],
        },
    },
    app: {
        head: {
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
        '@nuxt/eslint',
    ],
    runtimeConfig: {
        sanity: {
            token,
        },
        nodemailer: {
            envelope: {
                to: process.env.NUXT_NODEMAILER_ENVELOPE_TO,
            },
            smtp: {
                host: 'smtp.gmail.com',
                port: 587,
                auth: {
                    user: process.env.NUXT_NODEMAILER_SMTP_AUTH_USER,
                    pass: process.env.NUXT_NODEMAILER_SMTP_AUTH_PASS,
                },
            }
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
        }, {
            code: 'ca',
            language: 'ca-ES',
            name: 'Català',
        }],
        baseUrl: `https://${domain}`,
    },
});
