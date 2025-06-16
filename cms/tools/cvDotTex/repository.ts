import { createClient } from '@sanity/client';

class Repository {
    static instances: {
        [key: string]: Repository;
    };
    #languageCode: string;
    #client;
    #queries = {
        personalInformation: `*[_type == 'about'][0]{
            name,
            'title': title[_key == $language][0].value,
            birthYear,
            phoneNumber,
            email,
            location,
            orcid,
            scholar,
            github,
            'presentation': presentation[_key == $language][0].value,
            'researchInterests': researchInterests[_key == $language][0].value,
            'languages': languages[]{
                'language': language[_key == $language][0].value,
                'level': level[_key == $language][0].value,
            },
        }`,
        education: `*[_type == 'education']|order(start desc){
            'title': title[_key == $language][0].value,
            start,
            end,
            thesis,
            advisors,
            program,
            'department': department[_key == $language][0].value,
            university,
        }`,
        publications: `{
            'journals': *[_type == 'publication' && type == 'journals']|order(date desc){
                authors, date, title, journal, location, doi,
            },
            'conferencesAndProceedings': *[_type == 'publication' && type == 'conferences & proceedings']|order(date desc){
                authors, date, title, journal, location, doi,
            },
        }`,
        conferences: `*[_type == 'conference']|order(start desc){
            title,
            event,
            'location': location[_key == $language][0].value,
            start,
            end,
        }`,
        talks: `*[_type == 'talk']|order(date desc){
            title,
            organization,
            'location': location[_key == $language][0].value,
            date,
        }`,
        recognitions: `*[_type == 'recognition']|order(start desc){
            title,
            organization,
            start,
            end,
        }`,
        contributions: `*[_type == 'contribution']{
            title,
            'description': description[_key == $language][0].value,
            url,
        }`,
        teachingExperience: `*[_type == 'teaching']|order(academicYear desc){
            academicYear,
            semester,
            'place': place[_key == $language][0].value,
            'subject': subject[_key == $language][0].value,
            hours,
        }`,
        experience: `*[_type == 'experience']|order(start desc){
            'title': title[_key == $language][0].value,
            company,
            'description': description[_key == $language][0].value,
            start,
            end,
        }`,
    };

    constructor(languageCode: string) {
        this.#languageCode = languageCode;
        this.#client = createClient({
            projectId: 'fbmw17ft',
            dataset: 'production',
            useCdn: true,
            apiVersion: '2024-10-17',
        });
    }

    static getInstance(languageCode: string): Repository {
        if (Repository.instances[languageCode] === undefined) {
            Repository.instances[languageCode] = new Repository(languageCode);
        }

        return Repository.instances[languageCode];
    }

    fetch() {
        const compoundedQueries = Object.entries(this.#queries).map(
            ([type, query]) => `'${type}': ${query}`,
        );

        return this.#client.fetch(
            `{ ${compoundedQueries.join(',\n')} }`,
            { language: this.#languageCode },
        );
    }
}

export type RepositoryInstance = InstanceType<typeof Repository>;

export default Repository.getInstance;
