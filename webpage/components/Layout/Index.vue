<script setup lang="ts">
import type { NameVariants } from '@/app.types';
import { en, ca } from '@nuxt/ui/locale';

const { locale, t } = useI18n();
const { meta } = useRoute();

defineProps<{
    isHome?: boolean;
}>();

const { data, status } = await useSanityQuery<NameVariants>(groq`*[_type == 'about'][0]{
    'first': name,
    'last': surname,
    'full': name + ' ' + surname,
    'doctor': name + ' ' + array::join(string::split(surname, ' '), '-'),
    'doctorReverse': array::join(string::split(surname, ' '), '-') + ', ' + string::split(name, '')[0] + '.',
}`);
const nameVariants = useState<NameVariants>('nameVariants');

watchEffect(() => {
    if (status.value === 'success' && !!data.value) {
        nameVariants.value = data.value;
    }
});

const head = useLocaleHead();
const title = computed(() => t(`page.${meta.section}.title`, { name: nameVariants.value.full }));
const description = computed(() => t(`page.${meta.section}.description`));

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
