import { mountSuspended } from '@nuxt/test-utils/runtime';
import { vi, it, expect } from 'vitest';
import MyPortableText from './PortableText.vue';
import { PortableText } from '@portabletext/vue';

const textBlock = [{
    _type: 'block',
    children: [],
}];

const props = {
    textBlock,
};

const spyPortableText = vi.spyOn(PortableText, 'setup' as never);

// beforeEach(() => {
//     spyPortableText.mockReset();
// });

it('should load the Vue PortableText component', async () => {
    await mountSuspended(MyPortableText, { props });

    expect(spyPortableText).toHaveBeenCalledOnce();
});

// it('should pass `textBlock` prop to Vue PortableText as `value` prop', async () => {
//     await mountSuspended(MyPortableText, { props });

//     expect(spyPortableText).toHaveBeenCalledExactlyOnceWith(
//         expect.objectContaining({
//             value: textBlock,
//         }),
//         null,
//     );
// });
