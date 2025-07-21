<script setup lang="ts">
useState<Section>('section').value = 'thesisOffer';

defineI18nRoute({
    paths: {
        en: '/thesis-offer',
        ca: '/oferta-de-tesis',
    },
});

const store = useThesisOfferStore();
await callOnce('thesisOffer', () => store.fetchThesisOffer());
const { thesisOffer } = storeToRefs(store);

const filter = ref('');
const filteredThesisOffer = computed(() => {
    if (!filter.value) return thesisOffer.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return thesisOffer.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <div class="flex flex-col gap-4">
            <SectionsThesisOfferItem
                v-for="(supervisedThesis, index) in filteredThesisOffer"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </SharedSection>
</template>
