import { domain } from '~/env';

export default defineEventHandler((event) => {
    const hostname = getRequestURL(event).hostname;

    const subdomainRegex = new RegExp(`(.*?)\.?${domain}`);
    const [_, subdomain] = hostname.match(subdomainRegex) || [, ''];

    event.context.subdomain = subdomain;
});
