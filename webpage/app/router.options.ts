import type { RouterOptions } from '@nuxt/schema';
import type { Tenant } from '~/app.types';

const subdomainToTenant: {
    [key: string]: Tenant;
} = {
    'about': 'about',
    'sobre-mi': 'about',
    '': 'root',
};

export default <RouterOptions>{
    routes: (routes) => {
        const { ssrContext } = useNuxtApp();
        const tenant = useState<Tenant>('tenant', () => subdomainToTenant[ssrContext?.event.context.subdomain]);
        const tenantRegex = new RegExp(`^${tenant.value}`);

        return routes.filter(route => (route.name as string)?.match(tenantRegex));
    },
};
