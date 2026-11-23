import { StructureBuilder } from 'sanity/structure';

const entities = ['person', 'institution'];

export default function getStructure(S: StructureBuilder) {
  return [
    S.divider().title('Entities'),
    ...S.documentTypeListItems().filter(item => entities.includes(item.getId() || '')),
  ];
}
