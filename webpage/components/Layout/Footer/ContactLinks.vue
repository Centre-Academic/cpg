<script setup lang="ts">
type ContactOption = {
    title: string;
    icon: string;
    to: string;
    class: string;
};

const { icons } = useAppConfig();
const { t } = useI18n();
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

const emailState = ref<EmailState>({
    from: 'onboarding@resend.dev',
    subject: 'subject',
    body: 'content',
});
</script>

<template>
    <div class="flex flex-row sm:gap-1">
        <UButton
            v-for="(value, source, index) in contactLinks"
            :key="index"
            v-bind="contactLinksConfig[source](value)"
            size="xl"
            variant="link"
            class="cursor-pointer text-xl sm:text-3xl hover:text-primary-400"
            target="_blank"
        />
        <UPopover
            :content="{
                side: 'top',
                align: 'end',
            }"
            class="order-5"
            :ui="{
                content: 'w-lg',
            }"
        >
            <UButton
                :title="t('message.labelEmail')"
                :icon="icons.envelope"
                size="xl"
                variant="link"
                class="cursor-pointer text-xl sm:text-3xl hover:text-primary-400 order-5"
            />

            <template #content>
                <LayoutFooterContactForm v-model="emailState" />
            </template>
        </UPopover>
    </div>
</template>
