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
            meta: [
                { name: 'theme-color', content: 'var(--ui-color-primary-500)' },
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
        '@nuxt/image',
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
    image: {
        provider: 'sanity',
        sanity: {
            projectId,
            dataset: environment,
        },
        presets: {
            mobile: {
                modifiers: {
                    w: 900,
                    h: 600,
                    'fp-x': 0.39,
                    q: 50,
                },
            },
            tablet: {
                modifiers: {
                    w: 1500,
                    q: 50,
                    // sharp: 20,
                },
            },
            laptop: {
                modifiers: {
                    w: 1500,
                    q: 50,
                    sharp: 20,
                },
            },
            desktop: {
                modifiers: {
                    w: 2000,
                    q: 50,
                    sharp: 20,
                },
            },
        },
    },
});
