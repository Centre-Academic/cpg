<script setup lang="ts">
import type { SupervisedThesis } from '~/app.types';

const { locale } = useI18n();
const nameVariants = useNameVariants();

const { data: supervisedTheses } = await useSanityQuery<SupervisedThesis[]>(groq`*[_type == 'supervisedThesis'] | order(defenseDate desc) [0..2] {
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
    transform: (supervisedTheses) => supervisedTheses.map(({
        supervisors,
        cosupervisors = [],
        ...rest
    }) => ({
        ...rest,
        supervisors,
        allSupervisrosWithoutMe: [...supervisors, ...cosupervisors].filter(
            supervisor => supervisor !== nameVariants.doctorName,
        ),
    })),
});
</script>

<template>
    <HomeSharedSection name="supervisedTheses">
        <div class="flex flex-col gap-4">
            <SectionsSupervisedThesesItem
                v-for="(supervisedThesis, index) in supervisedTheses"
                :key="index"
                v-bind="supervisedThesis"
            />
        </div>
    </HomeSharedSection>
</template>
