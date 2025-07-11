<script setup lang="ts">
import type { Section, SupervisedThesis } from '~/app.types';
import { toPlainText } from '@portabletext/vue';

const { locale } = useI18n();
const nameVariants = useNameVariants();
useState<Section>('section').value = 'supervisedTheses';

defineI18nRoute({
    paths: {
        en: '/supervised-theses',
        ca: '/tesis-supervisades',
    },
});

const { data: supervisedTheses } = await useSanityQuery<SupervisedThesis[]>(groq`*[_type == 'supervisedThesis'] | order(defenseDate desc) {
    title,
    student,
    'abstract': abstract[_key == $languageCode][0].value,
    defenseDate,
    supervisors,
    cosupervisors,
    'university': university->name + ' (' + university->acronym + ')',
    type,
    links,
}`, {
    languageCode: locale,
}, {
    transform: (input) => input.map(({
        supervisors,
        cosupervisors = [],
        ...rest
    }) => ({
        ...rest,
        supervisors,
        cosupervisors,
        allSupervisrosWithoutMe: [...supervisors, ...cosupervisors].filter(
            supervisor => supervisor !== nameVariants.doctorName,
        ),
        plainText: [
            rest.title,
            rest.student,
            toPlainText(rest.abstract),
            rest.defenseDate,
            supervisors.join(' '),
            cosupervisors?.join(' '),
            rest.university,
            rest.type,
        ].join(' '),
    })),
});

const filter = ref('');
const filteredSupervisedTheses = computed(() => {
    if (!filter.value) return supervisedTheses.value;

    const filterRegexp = new RegExp(filter.value, 'i');

    return supervisedTheses.value?.filter(({ plainText }) => plainText!.match(filterRegexp));
});
</script>

<template>
    <SharedSection v-model="filter">
        <div class="flex flex-col gap-4">
            <SectionsSupervisedThesesItem
                v-for="(supervisedThesis, index) in filteredSupervisedTheses"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </SharedSection>
</template>
