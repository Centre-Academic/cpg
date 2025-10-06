import { defineI18nConfig } from '#i18n';

import en from './locales/en';
import ca from './locales/ca';

export default defineI18nConfig(() => ({
    messages: {
        en,
        ca,
    },
}));
