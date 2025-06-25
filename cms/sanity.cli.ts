import { defineCliConfig } from 'sanity/cli';
import { projectId, environment } from './env';

export default defineCliConfig({
    api: {
        projectId,
        dataset: environment,
    },
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
    studioHost: 'cpg-cms',
});
