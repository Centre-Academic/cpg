<script setup lang="ts">
const n = 3;
const store = useThesisOfferStore();
await callOnce('homeThesisOffer', () => store.fetchThesisOffer(n));
const { thesisOffer } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection name="thesisOffer" v-if="!!thesisOffer && thesisOffer.length > 0">
        <div class="flex flex-col gap-4">
            <SectionsThesisOfferItem
                v-for="(thesisOffer, index) in thesisOffer?.slice(0, n)"
                :key="index"
                v-bind="thesisOffer"
            />
        </div>
    </HomeSharedSection>
</template>
