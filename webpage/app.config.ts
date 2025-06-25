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
        },
        {
            name: 'technicalContributions',
            icon: 'hugeicons:code',
        },
        {
            name: 'dissemination',
            icon: 'hugeicons:teacher',
        },
        {
            name: 'teaching',
            icon: 'lineicons:school-bench',
        },
    ],
});
