<script setup lang="ts">
import { en, ca } from '@nuxt/ui/locale';

const { locale, t } = useI18n();
const page = useState<string>('page');

const { fullName } = useNameVariants();

const head = useLocaleHead();
const title = computed(() => t(`page.${page.value}.title`, { name: fullName }));
const description = computed(() => t(`page.${page.value}.description`));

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
    <div class="flex flex-col min-h-dvh">
      <LayoutHeader v-if="page !== 'home'" />

      <div class="grow">
        <slot />
      </div>

      <LayoutFooter />
    </div>
  </UApp>
</template>
