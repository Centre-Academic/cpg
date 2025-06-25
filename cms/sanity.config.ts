import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';
import { structure } from './structure';
import { cvDotTex } from './tools';
import { languages, defaultLanguages, fieldTypes } from './internationalizedArray';
import { internationalizedArray } from 'sanity-plugin-internationalized-array';
import { projectId, environment } from './env';

export default defineConfig({
    name: 'default',
    title: 'Cristian Pachón-García CMS',

    projectId,
    dataset: environment,

    plugins: [
        structureTool({ structure }),
        visionTool(),
        internationalizedArray({ languages, defaultLanguages, fieldTypes }),
    ],

    tools: [cvDotTex],

    schema: {
        types: schemaTypes,
    },
});
