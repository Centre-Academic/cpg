import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const usePublicationsStore = defineStore('publications', () => {
    const publications = ref<Publication[]>();

    async function fetchPublications(n?: number) {
        if (n && !!publications.value) return;

        const partial = n ? ` [0..${n - 1}]` : '';
        const options = n ? {} : {
            transform: (input: Publication[]) => input.map(publication => ({
                ...publication,
                plainText: [
                    publication.title,
                    toPlainText(publication.abstract),
                    publication.authors.join(' '),
                    publication.date,
                    publication.type,
                ].join(' '),
            })),
        };

        const { data, error } = await useSanityQuery<Publication[]>(groq`*[_type == 'publication'] | order(date desc)${partial} {
            title,
            'abstract': abstract[_key == $languageCode][0].value,
            'authors': authors[]->{
                'name': lastName + ', ' + string::split(firstName, '')[0] + '.',
            }.name,
            date,
            type,
            links,
        }`, {
            languageCode: useI18n().locale,
        }, options);

        if (error.value) {
            console.error(error.value);
        } else if (!data.value) {
            console.warn('Empty data returned on `publications` query.');
        } else {
            publications.value = data.value;
        }
    }

    return {
        publications,
        fetchPublications,
    };
});
