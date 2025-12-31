<script setup lang="ts">
import { breakpointsTailwind } from '@vueuse/core';

const { data: coverImageId } = await useFetchContent<string>(
  groq`*[_type == 'personalInformation'][0].cover.asset->_id`,
);

const { sm, lg, '2xl': xxl } = useBreakpoints(breakpointsTailwind);
const img = useImage();

const preset = computed(() =>
  xxl.value ? 'desktop'
    : lg.value ? 'laptop'
      : sm.value ? 'tablet'
        : 'mobile',
);
const coverImageUrl = computed(() =>
  coverImageId.value
    ? img(
      coverImageId.value,
      {},
      { preset: preset.value },
    )
    : '',
);
</script>

<template>
  <ClientOnly>
    <div
      class="h-[320px] sm:h-[500px] bg-no-repeat bg-cover bg-center transition-[height] duration-300 shadow-lg"
      :style="{
        backgroundImage: `url(${coverImageUrl})`,
      }"
    />
  </ClientOnly>
</template>
