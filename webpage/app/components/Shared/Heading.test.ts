import { mountSuspended } from '@nuxt/test-utils/runtime';
import { it, expect } from 'vitest';
import Heading from './Heading.vue';

const title = 'Publications';
const props = {
    title,
};

it('should have a main <div> whith the correct class', async () => {
    const component = await mountSuspended(Heading, { props });

    expect(component.attributes().class).toBe('text-center font-stretch-expanded font-bold text-lg text-primary-600');
});

it('should should print the \'title\' prop', async() => {
    const component = await mountSuspended(Heading, { props });

    expect(component.text()).toBe(title);
});
