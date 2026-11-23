import { StructureBuilder } from 'sanity/structure';
import { CogIcon } from '@sanity/icons/Cog';

export default function getStructure(S: StructureBuilder) {
  return S.listItem()
    .title('Settings')
    .icon(CogIcon)
    .child(
      S.list()
        .title('Settings')
        .items([
          S.listItem().title('Personal information').child(
            S.document().schemaType('personalInformation').documentId('personalInformation')
          ),
          S.listItem().title('About - EN').child(
            S.document().schemaType('about').documentId('aboutEn')
          ),
          S.listItem().title('About - CA').child(
            S.document().schemaType('about').documentId('aboutCa')
          ),
          S.divider(),
          S.documentTypeListItem('staticContent').title('Static pages'),
        ]),
    );
}
