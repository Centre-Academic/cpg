type Modifiers = Partial<Record<'filter' | 'order' | 'slice', string>>;
type ContentType =
  'publication'
  | 'talk'
  | 'supervisedThesis'
  | 'teaching'
  | 'technicalContribution'
  | 'thesisOffer'
  ;

const queries: Record<ContentType, (modifiers: Modifiers) => string> = {
  publication: ({ slice }) => groq`*[_type == 'publication'] | order(date desc)${slice || ''} {
    title,
    'abstract': abstract[language == $languageCode][0].value,
    'authors': authors[]->{
      'name': lastName + ', ' + array::join([
        string::split(string::split(firstName, '-')[0], '')[0] + '.',
        select(defined(string::split(firstName, '-')[1]) => '-' + string::split(string::split(firstName, '-')[1], '')[0] + '.', ''),
        select(defined(string::split(firstName, '-')[2]) => '-' + string::split(string::split(firstName, '-')[2], '')[0] + '.', ''),
      ], ''),
    }.name,
    date,
    type,
    links,
  }`,
  talk: ({ slice }) => groq`*[_type == 'talk'] | order(date desc)${slice || ''} {
    title,
    'location': select(
      location.online => $online,
      location.city[language == $languageCode][0].value + ', ' + location.country[language == $languageCode][0].value,
    ),
    date,
    event,
    'organiser': organiser->name + ' (' + organiser->acronym + ')',
    url,
  }`,
  supervisedThesis: ({ slice }) => groq`*[_type == 'thesis' && defined(defense.date)] | order(defense.date desc)${slice || ''} {
    title,
    'abstract': abstract[language == $languageCode][0].value,
    'defenseDate': defense.date,
    'supervisors': supervisors[]->{
      'name': firstName + ' ' + lastName,
    }.name,
    'university': university->name + ' (' + university->acronym + ')',
    'degree': degrees[0],
    links,
  }`,
  teaching: ({ filter, order }) => groq`*[_type == 'teaching'${filter || ''}] | order(${order || ''}) {
    academicYear,
    semester,
    'subject': subject[language == $languageCode][0].value,
    'programme': programme[language == $languageCode][0].value,
    'school': school->name + select(defined(school->acronym) => ' (' + school->acronym + ')', ''),
    'description': description[language == $languageCode][0].value,
  }`,
  technicalContribution: ({ slice }) => groq`*[_type == 'technicalContribution'] | order(date desc)${slice || ''} {
    title,
    language,
    'description': description[language == $languageCode][0].value,
    url,
  }`,
  thesisOffer: ({ slice }) => groq`*[_type == 'thesis' && !defined(student)]${slice || ''} {
    title,
    'abstract': abstract[language == $languageCode][0].value,
    'supervisors': supervisors[]->{
      'name': firstName + ' ' + lastName,
    }.name,
    degrees,
    'studentProfile': studentProfile[language == $languageCode][0].value,
  }`,
};

export const getContentQuery = (
  contentType: ContentType,
  modifiers: Modifiers = {},
) => queries[contentType](modifiers);
