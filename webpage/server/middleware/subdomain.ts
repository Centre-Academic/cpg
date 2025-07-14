import { domain } from '@/env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    console.log('hostname', hostname);
    console.log('domain', domain);
    const subdomainRegex = new RegExp(`(?<subdomain>.*?)\.?${domain}`);
    console.log('result', hostname.match(subdomainRegex));

    // const { groups } = hostname.match(subdomainRegex)!;

    event.context.subdomain = '';
    // event.context.subdomain = groups!.subdomain;
});
