import { defineType } from 'sanity';

export default defineType({
    type: 'array',
    name: 'techText',
    of: [{
        type: 'block',
        styles: [],
        lists: [],
        marks: {
            decorators: [
                {
                    title: 'Prog Lang',
                    value: 'progLang',
                    icon: () => 'SF',
                    component: ({ children }) => <span style={{ fontFamily: 'serif' }}>{children}</span>
                },
                { title: 'Bold', value: 'strong' },
                { title: 'Code', value: 'code' },
            ],
        },
    }],
});
