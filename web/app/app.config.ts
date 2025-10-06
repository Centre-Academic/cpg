const icons = {
    badge: 'material-symbols:badge-outline',
    book: 'lucide:book',
    bookOpen: 'lucide:book-open',
    braces: 'lucide:braces',
    brandArxiv: 'academicons:arxiv',
    brandGithub: 'grommet-icons:github',
    brandGoogleScholar: 'academicons:google-scholar',
    brandOrchid: 'academicons:orcid',
    brandTwitter: 'entypo-social:twitter',
    chevronRight: 'lucide:chevron-right',
    chevronsRight: 'lucide:chevrons-right',
    close: 'i-lucide-x',
    code: 'hugeicons:source-code',
    crew: 'codicon:organization',
    envelope: 'lucide:mail',
    folder: 'lucide:folder-open',
    glasses: 'lucide:glasses',
    home: 'lucide:house',
    languageSwitcher: 'clarity:language-solid',
    link: 'ic:outline-link',
    logoPython: 'logos:python',
    logoR: 'logos:r-lang',
    menu: 'lucide:menu',
    pencil: 'lucide:pencil',
    speech: 'lucide:speech',
};

export default defineAppConfig({
    ui: {
        card: {
            slots: {
                root: 'ring-transparent shadow-md shadow-primary-400',
                body: 'flex flex-col sm:p-4',
            },
        },
        collapsible: {
            slots: {
                content: 'mt-3 p-2 bg-primary-50 rounded-sm text-sm',
            }
        },
        colors: {
            primary: 'slate',
            secondary: 'amber', // amber, yellow, rose
            neutral: 'slate',
            white: 'white',
        },
    },
    root: {
        sections: [
            {
                name: 'publications',
                icon: icons.book,
                kind: 'publications',
                group: 'research',
            },
            {
                name: 'technicalContributions',
                icon: icons.braces,
                kind: 'contributions',
                group: 'research',
            },
            {
                name: 'scientificDissemination',
                icon: icons.speech,
                kind: 'talks',
                group: 'research',
            },
            {
                name: 'thesisOffer',
                icon: icons.folder,
                kind: 'theses',
                group: 'academy',
            },
            {
                name: 'supervisedTheses',
                icon: icons.glasses,
                kind: 'theses',
                group: 'academy',
            },
            {
                name: 'teaching',
                icon: icons.pencil,
                kind: 'courses',
                group: 'academy',
            },
        ],
    },
    icons,
});
