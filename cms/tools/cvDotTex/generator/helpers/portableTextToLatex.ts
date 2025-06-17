import { InternationalizedArrayBlockValue } from '../../../../sanity.types';

export default (portableText: InternationalizedArrayBlockValue['value'][]) => portableText.map(
    ({ children, markDefs }) => children.map(
        ({ text, marks }) => {
            let formattedText = text;

            if (marks.includes('code')) {
                formattedText = `\\texttt{${formattedText}}`;
            }

            if (marks.includes('prog-lang')) {
                formattedText = `\\textsf{${formattedText}}`;
            }

            if (marks.includes('package')) {
                formattedText = `\\textbf{${formattedText}}`;
            }

            formattedText = marks.filter((mark: string) => /^[0-9a-f]{12}$/.test(mark)).reduce(
                (accText, markKey) => `\\href{${markDefs.find(markDef => markDef._key === markKey).href}}{${accText}}`,
                formattedText,
            );

            return formattedText;
        }
    ).join('')
).join('\n\n');
