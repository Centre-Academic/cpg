import type { PortableTextBlock } from '@portabletext/types';
import { toPlainText } from '@portabletext/vue';

export const contentToPlain = <ContentType>(
    items: ContentType[],
    fieldsToPlain: Array<keyof ContentType>,
) => items.map(item => ({
    ...item,
    plainText: fieldsToPlain
        .map((field) => {
            if (!item[field]) {
                return '';
            }

            if (['string', 'number'].includes(typeof item[field])) {
                return item[field];
            }

            if (Array.isArray(item[field]) && item[field].every(element => typeof element === 'string')) {
                return item[field].join(' ');
            }

            return toPlainText(item[field] as PortableTextBlock[]);
        })
        .join(' '),
}));
