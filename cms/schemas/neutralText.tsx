import { defineType } from 'sanity';

export const neutralText = defineType({
    name: 'neutralText',
    type: 'array',
    of: [{
        type: 'block',
        marks: {
            decorators: [
                { title: 'Bold', value: 'strong' },
                { title: 'Emphasis', value: 'em' },
                { title: 'Code', value: 'code' },
                { title: 'Underline', value: 'underline' },
                {
                    title: 'Placeholder',
                    value: 'placeholder',
                    icon: () => 'PH',
                    component: ({ children }) => <span style={{ backgroundColor: 'var(--card-badge-primary-bg-color)' }}>{children}</span>,
                },
            ],
        },
    }],
});
