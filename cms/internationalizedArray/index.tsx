import { defineField } from 'sanity';
import { BoldIcon, CodeIcon } from '@sanity/icons';

export const languages = [
    { id: 'en-GB', title: 'English' },
    { id: 'ca-ES', title: 'Català' },
];

export const defaultLanguages = ['en-GB'];

export const fieldTypes = [
    'string',
    'text',
    defineField({
        name: 'block',
        type: 'array',
        of: [{
            type: 'block',
            styles: [],
            lists: [],
            marks: {
                decorators: [{
                    title: 'Prog Lang',
                    value: 'prog-lang',
                    icon: () => 'SF',
                    component: ({ children }) => <span style={{ fontFamily: 'serif' }}>{children}</span>
                }, {
                    title: 'Package',
                    value: 'package',
                    icon: BoldIcon,
                    component: ({ children }) => <span style={{ fontWeight: 'bold' }}>{children}</span>
                }, {
                    title: 'Code',
                    value: 'code',
                    icon: CodeIcon,
                    component: ({ children }) => <span style={{ fontFamily: 'monospace' }}>{children}</span>
                }],
            },
        }],
    }),
];
