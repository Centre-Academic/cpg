import { defineCliConfig } from 'sanity/cli';
import { projectId, environment } from './env';

export default defineCliConfig({
    api: {
        projectId,
        dataset: environment,
    },
    deployment: {
        appId: 'cxul1j0e94zu9mm3cdsky9vo',
        autoUpdates: true,
    },
});
