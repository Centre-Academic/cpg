import { StructureBuilder } from 'sanity/structure';

export const structure = async (S: StructureBuilder) => {
    return S.list()
        .title('Content')
        .items([
            S.listItem()
                .title('Personal settings')
                .child(
                    S.list()
                        .title('Personal settings')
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
                        ]),
                ),
            S.divider(),
            ...S.documentTypeListItems().filter(item => !['personalInformation', 'about'].includes(item.getId()!)),
        ]);
}
