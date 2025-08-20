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
            :class="!section && 'bg-size-[auto_250dvw] sm:bg-size-[auto_50dvw] bg-radial-[farthest-side_at_top_left] from-primary-500/80 to-transparent sm:to-70% bg-no-repeat'"
        >
            <LayoutHeader v-if="!!section" />

            <div class="flex-grow-1">
                <slot />
            </div>

            <LayoutFooter />
        </div>
    </UApp>
</template>
