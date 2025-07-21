<script setup lang="ts">
type ContactOption = {
    title: string;
    icon: string;
    to: string;
    class: string;
};

const { icons } = useAppConfig();
const { fullName, doctorName } = useNameVariants();

const { data: contactLinks } = await useSanityQuery<Social>(groq`*[_type == 'personalInformation'][0]{
    orcid,
    scholar,
    github,
    twitter,
}`);

const contactLinksConfig = {
    orcid: (value: string): ContactOption => ({
        title: `${doctorName} - ORCID`,
        icon: icons.brandOrchid,
        to: `https://orcid.org/${value}`,
        class: 'order-1',
    }),
    scholar: (value: string): ContactOption => ({
        title: `${doctorName} - Google Scholar`,
        icon: icons.brandGoogleScholar,
        to: value,
        class: 'order-2',
    }),
    github: (value: string): ContactOption => ({
        title: `${value} (${fullName}) · GitHub`,
        icon: icons.brandGithub,
        to: `https://github.com/${value}`,
        class: 'order-3',
    }),
    twitter: (value: string): ContactOption => ({
        title: `${fullName} (@${value}) / X`,
        icon: icons.brandTwitter,
        to: `https://x.com/${value}`,
        class: 'order-4',
    }),
};
</script>

<template>
    <UButton
        v-for="(value, source, index) in contactLinks"
        :key="index"
        v-bind="contactLinksConfig[source](value)"
        size="xl"
        variant="link"
        class="cursor-pointer text-xl sm:text-3xl hover:text-primary-400"
        target="_blank"
    />
</template>
