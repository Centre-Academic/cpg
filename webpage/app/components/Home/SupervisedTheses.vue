<script setup lang="ts">
const n = 3;

const { data: supervisedTheses } = await useFetchContent<SupervisedThesis[]>(getContentQuery('supervisedThesis', {
    slice: groq`[0..${n - 1}]`,
}));
</script>

<template>
    <HomeSharedSection v-if="!!supervisedTheses" name="supervisedTheses">
        <div class="flex flex-col gap-4">
            <SectionsSupervisedThesesItem
                v-for="(supervisedThesis, index) in supervisedTheses"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </HomeSharedSection>
</template>
