import { StructureBuilder } from 'sanity/structure';

export const structure = async (S: StructureBuilder) => {
    return S.list()
        .title('Content')
        .items([
            S.listItem()
                .title('About')
                .id('about')
                .child(
                    S.document().schemaType('about').documentId('about')
                ),
            ...S.documentTypeListItems().filter(item => item.getId() !== 'about'),
        ]);
}
