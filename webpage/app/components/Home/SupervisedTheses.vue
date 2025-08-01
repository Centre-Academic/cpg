<script setup lang="ts">
const n = 3;
const store = useSupervisedThesesStore();
await callOnce('homeSupervisedTheses', () => store.fetchSupervisedTheses(n));
const { supervisedTheses } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection v-if="!!supervisedTheses" name="supervisedTheses">
        <div class="flex flex-col gap-4">
            <SectionsSupervisedThesesItem
                v-for="(supervisedThesis, index) in supervisedTheses?.slice(0, n)"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </HomeSharedSection>
</template>
