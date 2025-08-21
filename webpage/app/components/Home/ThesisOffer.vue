<script setup lang="ts">
const n = 3;

const { data: thesisOffer } = await useFetchContent<ThesisOffer[]>(getContentQuery('thesisOffer', {
    slice: groq`[0..${n - 1}]`,
}));
</script>

<template>
    <HomeSharedSection v-if="!!thesisOffer && thesisOffer.length > 0" name="thesisOffer">
        <div class="flex flex-col gap-4">
            <SectionsThesisOfferItem
                v-for="(offer, index) in thesisOffer"
                :key="index"
                v-bind="offer"
            />
        </div>
    </HomeSharedSection>
</template>
