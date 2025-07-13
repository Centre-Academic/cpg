import { domain } from '@/env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    const subdomainRegex = new RegExp(`(?<subdomain>.*?)\.?${domain}`);
    const { groups } = hostname.match(subdomainRegex)!;

    event.context.subdomain = groups!.subdomain;
});
