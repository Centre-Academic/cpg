import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime';
import { vi, it, expect, describe } from 'vitest';
import Section from './Section.vue';
import { mount } from '@vue/test-utils';

const placeholder = 'Filter';
const t = vi.fn(() => placeholder);
mockNuxtImport('useI18n', () => () => ({ t }));

describe('Section component', () => {
    it('should display a UI container with class', async () => {
        const component = await mountSuspended(Section);

        expect(component.attributes().class).toContain('flex flex-col gap-4 lg:w-3/4 transition-[width] duration-300');
    });

    describe('UContainer', () => {
        it('should contain an input text element', async () => {
            const component = await mountSuspended(Section);

            expect(component.get('input').attributes().type).toEqual('text');
        });

        describe('UInput', () => {
            it('should have a placeholder', async () => {
                const component = await mountSuspended(Section);

                expect(t).toHaveBeenCalledWith('message.filter');
                expect(component.get('input').attributes().placeholder).toEqual(placeholder);
            });

            it('should have binded a model', async () => {
                const component = mount(Section, {
                    props: {
                        modelValue: 'initialText',
                        'onUpdate:modelValue': (e) => component.setProps({ modelValue: e }),
                    },
                });

                await component.find('input').setValue('test');
                expect(component.props('modelValue')).toBe('test');
            });
        });

        it('should contain the main content of the component', async () => {
            const defaultSlot = 'DEFAULT SLOT';

            const component = await mountSuspended(Section, { slots: {
                default: () => defaultSlot,
            } });

            expect(component.text()).toEqual(defaultSlot);
        });
    });
});
