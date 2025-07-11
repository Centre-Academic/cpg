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
            secondary: 'rose', // amber, yellow, rose
            neutral: 'slate',
            white: 'white',
        },
    },
    root: {
        sections: [
            {
                name: 'publications',
                icon: 'lucide:book',
                kind: 'publications',
            },
            {
                name: 'technicalContributions',
                icon: 'lucide:braces',
                kind: 'contributions',
            },
            {
                name: 'scientificDissemination',
                icon: 'lucide:speech',
                kind: 'talks',
            },
            {
                name: 'supervisedTheses',
                icon: 'lucide:glasses',
                kind: 'theses',
            },
            {
                name: 'teaching',
                icon: 'lucide:pencil',
                kind: 'courses',
            },
        ],
    },
});
