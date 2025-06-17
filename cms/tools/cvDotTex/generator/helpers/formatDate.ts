export default (languageCode: string, start: string, end: string) =>
    Intl.DateTimeFormat(languageCode, { dateStyle: 'long' })
        .formatRange(new Date(start), new Date(end));
