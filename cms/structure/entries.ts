import { StructureBuilder } from 'sanity/structure';

const entries = ['education', 'experience', 'publication', 'technicalContribution', 'thesis', 'talk', 'recognition', 'teaching'];

export default function getStructure(S: StructureBuilder) {
  return [
    S.divider().title('Entries'),
    ...S.documentTypeListItems().filter(item => entries.includes(item.getId() || '')),
  ];
}
