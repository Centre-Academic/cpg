import { defineStore } from 'pinia';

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

        const { data, error } = await useSanityQuery<Talk[]>(groq`*[_type == 'talk'] | order(date desc)${partial} {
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

        if (error.value) {
            console.error(error.value);
        } else if (!data.value) {
            console.warn('Empty data returned on `talks` query.');
        } else {
            talks.value = data.value;
        }
    }

    return {
        talks,
        fetchTalks,
    };
});
