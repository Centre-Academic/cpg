import { InternationalizedArrayBlockValue } from '../../../../sanity.types';

export default (portableText: InternationalizedArrayBlockValue[]) => portableText.map(({ children, markDefs }) => {
  return children.map(({ text, marks }) => {
    let formattedText = text;

    if (marks.includes('sans-serif')) {
      formattedText = `\\textsf{${formattedText}}`;
    }

    formattedText = marks.filter(mark => /^[0-9a-f]{12}$/.test(mark)).reduce(
      (accText, markKey) => `\\href{${markDefs.find(markDef => markDef._key === markKey).href}}{${accText}}`,
      formattedText,
    );

    return formattedText;
  }).join('');
}).join('\n\n');
