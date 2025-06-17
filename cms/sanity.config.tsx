import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { structure } from './structure';
import { cvDotTex } from './tools';
import { internationalizedArray } from 'sanity-plugin-internationalized-array';
import { defineField } from 'sanity';
import { BoldIcon, CodeIcon } from '@sanity/icons';
import {Text} from '@sanity/ui';

export default defineConfig({
    name: 'default',
    title: 'Cristian Pachón-García CMS',

    projectId: 'fbmw17ft',
    dataset: 'production',

    plugins: [
        structureTool({ structure }),
        visionTool(),
        internationalizedArray({
            languages: [
                { id: 'en-GB', title: 'English' },
                { id: 'ca-ES', title: 'Català' },
            ],
            defaultLanguages: ['en-GB'],
            fieldTypes: [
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
            ],
        }),
    ],

    tools: [cvDotTex],

    schema: {
        types: schemaTypes,
    },
});
