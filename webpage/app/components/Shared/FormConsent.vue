<script setup lang="ts">
const consent = defineModel<ContactEmail['consent']>({ required: true });

const { t } = useI18n();
</script>

<template>
    <UFormField name="consent" required>
        <UCheckbox v-model="consent" required>
            <template #label>
                <i18n-t keypath="form.consentMessage" tag="span">
                    <template #link>
                        <ULink :to="$localePath('root-privacyPolicy')" target="_blank">
                            {{ t('page.privacyPolicy.name') }}
                        </ULink>
                    </template>
                </i18n-t>
            </template>
        </UCheckbox>
    </UFormField>
</template>
