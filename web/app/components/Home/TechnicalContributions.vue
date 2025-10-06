<script setup lang="ts">
const n = 3;

const { data: technicalContributions } = await useFetchContent<TechnicalContribution[]>(getContentQuery('technicalContribution', {
    slice: groq`[0..${n - 1}]`,
}));
</script>

<template>
    <HomeSharedSection v-if="!!technicalContributions" name="technicalContributions">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <SectionsTechnicalContributionsItem
                v-for="(technicalContribution, index) in technicalContributions"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>
    </HomeSharedSection>
</template>