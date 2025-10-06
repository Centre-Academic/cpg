import type { RouterOptions } from '@nuxt/schema';

const subdomainToTenant: {
    [key: string]: Tenant;
} = {
    'about': 'about',
    'sobre-mi': 'about',
};

export default <RouterOptions>{
    routes: (routes) => {
        const { ssrContext } = useNuxtApp();

        const tenant = useState<Tenant>('tenant', () => subdomainToTenant[ssrContext?.event.context.subdomain] || 'root');
        const tenantRegex = new RegExp(`^${tenant.value}`);

        return routes.filter(route => (route.name as string)?.match(tenantRegex));
    },
};
