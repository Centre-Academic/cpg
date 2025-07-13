<script setup lang="ts">
import type { Contact } from '~/app.types';

type ContactOption = {
    title: string;
    icon: string;
    to: string;
    class: string;
};

const { data: contactLinks } = await useSanityQuery<Contact>(groq`*[_type == 'personalInformation'][0]{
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

const contactLinksConfig = {
    orcid: (value: string): ContactOption => ({
        title: `Cristian Pachón-García - ORCID`,
        icon: 'academicons:orcid',
        to: `https://orcid.org/${value}`,
        class: 'order-1',
    }),
    scholar: (value: string): ContactOption => ({
        title: `Cristian Pachón-García - Google Scholar`,
        icon: 'academicons:google-scholar',
        to: value,
        class: 'order-2',
    }),
    github: (value: string): ContactOption => ({
        title: `${value} (Cristian Pachón García) · GitHub`,
        icon: 'grommet-icons:github',
        to: `https://github.com/${value}`,
        class: 'order-3',
    }),
    twitter: (value: string): ContactOption => ({
        title: `Cristian Pachón García (@${value}) / X`,
        icon: 'entypo-social:twitter',
        to: `https://x.com/${value}`,
        class: 'order-4',
    }),
    email: (): ContactOption => ({
        title: 'Email me!',
        icon: 'lucide:mail',
        to: `mailto:${obfuscatedEmail.value}`,
        class: 'order-5',
    }),
};

onMounted(() => {
    const {
        username,
        server,
        domain,
    } = contactLinks.value?.email!;

    obfuscatedEmail.value = `${username}@${server}.${domain}`;
});
</script>

<template>
    <div class="flex flex-row sm:gap-1">
        <UButton
            v-for="(value, source, index) in contactLinks"
            :key="index"
            v-bind="contactLinksConfig[source](typeof value === 'string' ? value : '')"
            size="xl"
            variant="link"
            class="cursor-pointer text-xl sm:text-3xl hover:text-primary-400"
            target="_blank"
        />
    </div>
</template>
