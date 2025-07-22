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

        const { data } = await useSanityQuery<Publication[]>(groq`*[_type == 'publication'] | order(date desc)${partial} {
            title,
            abstract,
            'authors': authors[]->{
                'name': lastName + ', ' + string::split(firstName, '')[0] + '.',
            }.name,
            date,
            type,
            links,
        }`, {}, options);

        if (!data.value) throw Error('Failed on getting publications.');

        publications.value = data.value;
    }

    return {
        publications,
        fetchPublications,
    };
});
