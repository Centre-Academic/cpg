import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useSupervisedThesesStore = defineStore('supervisedTheses', () => {
    const supervisedTheses = ref<SupervisedThesis[]>();

    async function fetchSupervisedTheses(n?: number) {
        if (n && !!supervisedTheses.value) return;

        const nameVariants = useNameVariants();

        const partial = n ? ` [0..${n - 1}]` : '';

        const { data } = await useSanityQuery<SupervisedThesis[]>(groq`*[_type == 'supervisedThesis'] | order(date desc)${partial} {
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
            languageCode: useI18n().locale,
        }, {
            transform: (input: SupervisedThesis[]) => input.map(({
                supervisors,
                cosupervisors = [],
                ...rest
            }) => ({
                ...rest,
                supervisors,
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

        if (!data.value) throw Error('Failed on getting supervisedTheses.');

        supervisedTheses.value = data.value;
    }

    return {
        supervisedTheses,
        fetchSupervisedTheses,
    };
});
