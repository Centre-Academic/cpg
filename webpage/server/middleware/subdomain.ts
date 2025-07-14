import { domain } from '@/env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    const subdomainRegex = new RegExp(`(?<subdomain>.*?)\.?${domain}`);
    console.log('domain', domain);
    console.log('prod', process.env.VERCEL_PROJECT_PRODUCTION_URL);
    console.log('branch', process.env.VERCEL_BRANCH_URL);
    console.log('process.env.NODE_ENV', process.env.NODE_ENV);
    console.log('process.env.VERCEL_ENV', process.env.VERCEL_ENV);
    console.log('process.env.VERCEL_TARGET_ENV', process.env.VERCEL_TARGET_ENV);
    const { groups } = hostname.match(subdomainRegex)!;

    event.context.subdomain = groups!.subdomain;
});
