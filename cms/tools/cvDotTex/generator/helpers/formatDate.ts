export default (languageCode: string, start: string, end: string) => {
  const dateTimeFormat = new Intl.DateTimeFormat(languageCode, { dateStyle: 'long' });

  return dateTimeFormat.formatRange(new Date(start), new Date(end));
};