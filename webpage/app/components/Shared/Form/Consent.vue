<script setup lang="ts">
const consent = defineModel<EmailFields['consent']>({ required: true });

const { t } = useI18n();
</script>

<template>
    <UFormField name="consent" required>
        <UCheckbox v-model="consent" required>
            <template #label>
                <i18n-t keypath="form.consentMessage" tag="span" scope="global">
                    <template #link>
                        <UModal
                            :ui="{
                                content: 'bg-primary-50 py-4',
                                header: 'border-b-0 min-h-auto',
                            }"
                        >
                            <UButton
                                variant="link"
                                class="p-0 cursor-pointer"
                                :label="t('page.privacyPolicy.name')"
                            />

                            <template #body>
                                <StaticPrivacyPolicy />
                            </template>
                        </UModal>
                    </template>
                </i18n-t>
            </template>
        </UCheckbox>
    </UFormField>
</template>
