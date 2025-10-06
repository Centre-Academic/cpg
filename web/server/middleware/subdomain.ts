import { domain } from '../../env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    const subdomainRegex = new RegExp(`^(?<subdomain>[a-z-]+)\\.?${domain}`);
    const { groups } = hostname.match(subdomainRegex) || { groups: { subdomain: '' } };

    event.context.subdomain = groups!.subdomain;
});
