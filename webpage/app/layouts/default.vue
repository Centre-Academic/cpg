<script setup lang="ts">
import { en, ca } from '@nuxt/ui/locale';

const { locale, t } = useI18n();
const section = useState<Section>('section');

const { fullName } = useNameVariants();

const head = useLocaleHead();
const title = computed(() => t(`page.${section.value || 'home'}.title`, { name: fullName }));
const description = computed(() => t(`page.${section.value || 'home'}.description`));

useHead(head);
useHead({
    bodyAttrs: {
        class: 'bg-neutral-300',
    },
});
useSeoMeta({
    title,
    description,
});
</script>

<template>
    <UApp :locale="{ en, ca }[locale]">
        <div
            class="flex flex-col min-h-dvh"
            :class="!section && 'bg-radial-[farthest-side_at_top_left] from-primary-950 from-20% via-primary-100 via-50% to-transparent to-90% bg-size-[auto_500px] bg-no-repeat'"
        >
            <LayoutHeader v-if="!!section" />

            <div class="flex-grow-1">
                <slot />
            </div>

            <LayoutFooter />
        </div>
    </UApp>
</template>
