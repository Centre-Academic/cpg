<script setup lang="ts">
const n = 3;
const store = useThesisOfferStore();
await callOnce('homeThesisOffer', () => store.fetchThesisOffer(n));
const { thesisOffer } = storeToRefs(store);
</script>

<template>
    <HomeSharedSection v-if="!!thesisOffer && thesisOffer.length > 0" name="thesisOffer">
        <div class="flex flex-col gap-4">
            <SectionsThesisOfferItem
                v-for="(offer, index) in thesisOffer?.slice(0, n)"
                :key="index"
                v-bind="offer"
            />
        </div>
    </HomeSharedSection>
</template>
