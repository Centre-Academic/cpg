import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useThesisOfferStore = defineStore('thesisOffer', () => {
    const thesisOffer = ref<ThesisOffer[]>();

    async function fetchThesisOffer(n?: number) {
        if (n && !!thesisOffer.value) return;

        const partial = n ? ` [0..${n - 1}]` : '';
        const options = n ? {} : {
            transform: (input: ThesisOffer[]) => input.map((thesisOffer) => ({
                ...thesisOffer,
                plainText: [
                    thesisOffer.title,
                    toPlainText(thesisOffer.abstract),
                    thesisOffer.supervisors.join(' '),
                    thesisOffer.type.join(' '),
                    thesisOffer.studentProfile,
                ].join(' '),
            })),
        };

        const { data, error } = await useSanityQuery<ThesisOffer[]>(groq`*[_type == 'thesis' && !defined(student)] ${partial} {
            title,
            'abstract': abstract[_key == $languageCode][0].value,
            'supervisors': supervisors[]->{
                'name': firstName + ' ' + lastName,
            }.name,
            type,
            'studentProfile': studentProfile[_key == $languageCode][0].value,
        }`, {
            languageCode: useI18n().locale,
        }, options);

        if (error.value) {
            console.error(error.value);
        } else if (!data.value) {
            console.warn('Empty data returned on `thesis` query.');
        } else {
            thesisOffer.value = data.value;
        }
    }

    return {
        thesisOffer,
        fetchThesisOffer,
    };
});
