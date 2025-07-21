import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useTechnicalContributionsStore = defineStore('technicalContributions', () => {
    const technicalContributions = ref<TechnicalContribution[]>();

    async function fetchTechnicalContributions(n?: number) {
        if (n && !!technicalContributions.value) return;

        const partial = n ? ` [0..${n - 1}]` : '';
        const options = n ? {} : {
            transform: (input: TechnicalContribution[]) => input.map(technicalContribution => ({
                ...technicalContribution,
                plainText: [
                    technicalContribution.title,
                    toPlainText(technicalContribution.description),
                ].join(' '),
            })),
        };

        const { data } = await useSanityQuery<TechnicalContribution[]>(groq`*[_type == 'technicalContribution'] | order(date desc)${partial} {
            title,
            language,
            'description': description[_key == $languageCode][0].value,
            url,
        }`, {
            languageCode: useI18n().locale,
        }, options);

        if (!data.value) throw Error('Failed on getting technical contributions.');

        technicalContributions.value = data.value;
    }

    return {
        technicalContributions,
        fetchTechnicalContributions,
    };
});
