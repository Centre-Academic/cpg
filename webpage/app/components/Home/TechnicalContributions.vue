<script setup lang="ts">
const n = 3;
const store = useTechnicalContributionsStore();
await callOnce('homeTechnicalContributions', () => store.fetchTechnicalContributions(n));
const { technicalContributions } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection v-if="!!technicalContributions" name="technicalContributions">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            <SectionsTechnicalContributionsItem
                v-for="(technicalContribution, index) in technicalContributions?.slice(0, n)"
                :key="index"
                v-bind="technicalContribution"
            />
        </div>
    </HomeSharedSection>
</template>