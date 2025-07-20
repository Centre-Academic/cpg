import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useSupervisedThesesStore = defineStore('supervisedTheses', () => {
    const supervisedTheses = ref<SupervisedThesis[]>();

    async function fetchSupervisedTheses(n?: number) {
        if (n && !!supervisedTheses.value) return;

        const partial = n ? ` [0..${n - 1}]` : '';
        const options = n ? {} : {
            transform: (input: SupervisedThesis[]) => input.map((supervisedThesis) => ({
                ...supervisedThesis,
                plainText: [
                    supervisedThesis.title,
                    supervisedThesis.student,
                    toPlainText(supervisedThesis.abstract),
                    supervisedThesis.defenseDate,
                    supervisedThesis.supervisors.join(' '),
                    supervisedThesis.university,
                    supervisedThesis.type,
                ].join(' '),
            })),
        };

        const { data } = await useSanityQuery<SupervisedThesis[]>(groq`*[_type == 'thesis' && defined(defense.date)] | order(defense.date desc)${partial} {
            title,
            student,
            'abstract': abstract[_key == $languageCode][0].value,
            'defenseDate': defense.date,
            'supervisors': supervisors[]->{
                'name': firstName + ' ' + lastName,
            }.name,
            'university': university->name + ' (' + university->acronym + ')',
            'type': type[0],
            links,
        }`, {
            languageCode: useI18n().locale,
        }, options);

        if (!data.value) throw Error('Failed on getting supervised theses.');

        supervisedTheses.value = data.value;
    }

    return {
        supervisedTheses,
        fetchSupervisedTheses,
    };
});
