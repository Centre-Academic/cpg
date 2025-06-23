<script setup lang="ts">
import type { NameVariants, About } from './app.types';

const { data, status } = await useSanityQuery<About>(groq`*[_type == 'about'][0]{
    name,
    surname,
}`);
const nameVariants = useState<NameVariants>('nameVariants');

watchEffect(() => {
    if (status.value === 'success' && !!data.value) {
        nameVariants.value = {
            first: data.value.name,
            last: data.value.surname,
            full: `${data.value.name} ${data.value.surname}`,
            doctor: `${data.value.name} ${data.value.surname.replace(' ', '-')}`,
            doctorReverse: `${data.value.surname.replace(' ', '-')}, ${data.value.name[0]}.`,
        };
    }
});

useHead({
    title: `${nameVariants.value?.full}'s webpage`,
    meta: [
        { name: 'description', content: 'My amazing site.' }
    ],
    bodyAttrs: {
        class: 'bg-neutral-300',
    },
});
</script>

<template>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>
