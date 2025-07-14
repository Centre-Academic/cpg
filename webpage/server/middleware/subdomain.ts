import { domain } from '@/env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    console.log('domain', domain);

    const subdomainRegex = new RegExp(`(?<subdomain>.*?)\.?${domain}`);
    const { groups } = hostname.match(subdomainRegex)!;

    event.context.subdomain = groups!.subdomain;
});
