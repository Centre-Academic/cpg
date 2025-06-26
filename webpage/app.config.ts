export default defineAppConfig({
    ui: {
        colors: {
            primary: 'slate',
            secondary: 'rose', // amber, yellow, rose
            neutral: 'slate',
            white: 'white',
        },
    },
    sections: [
        {
            name: 'publications',
            icon: 'lucide:book',
            kind: 'publications',
        },
        {
            name: 'technicalContributions',
            icon: 'hugeicons:code',
            kind: 'contributions',
        },
        {
            name: 'dissemination',
            icon: 'hugeicons:teacher',
            kind: 'talks',
        },
        {
            name: 'teaching',
            icon: 'lineicons:school-bench',
            kind: 'courses',
        },
    ],
});
