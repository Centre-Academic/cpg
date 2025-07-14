import { defineStore } from 'pinia';
import { toPlainText } from '@portabletext/vue';

export const useTalksStore = defineStore('talks', () => {
    const { locale, t } = useI18n();

    const talks = ref<Talk[]>();

    async function fetchTalks(n?: number) {
        if (n && !!talks.value) return;

        const partial = n ? ` [0..${n - 1}]` : '';
        const options = n ? {} : {
            transform: (input: Talk[]) => input.map(talk => ({
                ...talk,
                plainText: [
                    talk.title,
                    talk.location,
                    talk.date,
                    talk.event,
                    talk.organiser,
                    talk.url,
                ].join(' '),
            })),
        };

        const { data } = await useSanityQuery<Talk[]>(groq`*[_type == 'talk'] | order(date desc)${partial} {
            title,
            'location': select(
                location.online => $online,
                location.city[_key == $languageCode][0].value + ', ' + location.country[_key == $languageCode][0].value,
            ),
            date,
            event,
            'organiser': organiser->name + ' (' + organiser->acronym + ')',
            url,
        }`, {
            languageCode: locale,
            online: t('message.online'),
        }, options);

        if (!data.value) throw Error('Failed on getting talks.');

        talks.value = data.value;
    }

    return {
        talks,
        fetchTalks,
    };
});
