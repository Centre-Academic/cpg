<script setup lang="ts">
import type { AboutContact } from '~/app.types';

type ContactOption = {
    title: string;
    icon: string;
    to: string;
    class: string;
};

const { data } = await useSanityQuery<AboutContact>(groq`*[_type == 'about'][0]{
    orcid,
    scholar,
    github,
    twitter,
    'email': {
        'username': string::split(email, '@')[0],
        'server': string::split(string::split(email, '@')[1], '.')[0],
        'domain': string::split(string::split(email, '@')[1], '.')[1],
    }
}`);

const obfuscatedEmail = ref('');

function transformContactOption(source: string, value: string | undefined): ContactOption {
    switch (source) {
        case 'orcid':
            return {
                title: `Cristian Pachón-García - ORCID`,
                icon: 'academicons:orcid',
                to: `https://orcid.org/${value}`,
                class: 'order-1',
            };
        case 'scholar':
            return {
                title: `Cristian Pachón-García - Google Scholar`,
                icon: 'academicons:google-scholar',
                to: value as string,
                class: 'order-2',
            };
        case 'github':
            return {
                title: `${value} (Cristian Pachón García) · GitHub`,
                icon: 'grommet-icons:github',
                to: `https://github.com/${value}`,
                class: 'order-3',
            };
        case 'twitter':
            return {
                title: `Cristian Pachón García (@${value}) / X`,
                icon: 'entypo-social:twitter',
                to: `https://x.com/${value}`,
                class: 'order-4',
            };
        case 'email':
            return {
                title: 'Email me!',
                icon: 'lucide:mail',
                to: `mailto:${obfuscatedEmail.value}`,
                class: 'order-5',
            };
    }

    throw Error(`Source ${source} not implemented.`);
}

onMounted(() => {
    const {
        username,
        server,
        domain,
    } = data.value?.email!;

    obfuscatedEmail.value = `${username}@${server}.${domain}`;
})
</script>

<template>
    <footer class="bg-radial-[farthest-side_at_bottom_right] from-primary-700 from-50% to-transparent to-95%">
        <div class="h-30 sm:h-40 px-4 sm:px-5 py-2 flex flex-row justify-end items-end sm:gap-1">
            <UButton
                v-for="(value, source, index) in data"
                :key="index"
                v-bind="transformContactOption(source, typeof value === 'string' ? value : undefined)"
                size="xl"
                variant="ghost"
                color="primary"
                :ui="{
                    leadingIcon: 'text-xl sm:text-3xl',
                }"
                class="cursor-pointer"
                target="_blank"
            />
        </div>
    </footer>
</template>
