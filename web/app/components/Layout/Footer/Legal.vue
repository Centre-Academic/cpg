<template>
    <div class="my-auto py-1 bg-primary-700 sm:bg-transparent text-center sm:text-start text-sm">
        <ULink :to="$localePath('root-privacyPolicy')" class="hover:text-primary-600">
            {{ $t('page.privacyPolicy.title') }}
        </ULink>
    </div>
</template>
