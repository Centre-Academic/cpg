<script setup lang="ts">
import type { Section } from '@/app.types';
import { en, ca } from '@nuxt/ui/locale';

const { locale, t } = useI18n();
const section = useState<Section>('section');

defineProps<{
    isHome?: boolean;
}>();

const { fullName } = useNameVariants();

const head = useLocaleHead();
const title = computed(() => t(`page.${section.value}.title`, { name: fullName }));
const description = computed(() => t(`page.${section.value}.description`));

useHead(head);
useSeoMeta({
    title,
    description,
});
</script>

<template>
    <UApp :locale="{ en, ca }[locale]">
        <div
            class="flex flex-col min-h-dvh"
            :class="isHome && 'bg-radial-[farthest-side_at_top_left] from-primary-950 from-20% via-primary-100 via-50% to-transparent to-90% bg-size-[auto_500px] bg-no-repeat'"
        >
            <LayoutHeader v-if="!isHome" />

            <div class="flex-grow-1">
                <slot />
            </div>

            <LayoutFooter />
        </div>
    </UApp>
</template>
