import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
    api: {
        projectId: 'fbmw17ft',
        dataset: 'production',
    },
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
    studioHost: 'cpg-cms',
});
