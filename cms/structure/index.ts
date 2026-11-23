import { StructureBuilder } from 'sanity/structure';
import getSettingsStructure from './settings';
import getEntitiesStructure from './entities';
import getEntriesStructure from './entries';

export const structure = async (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      getSettingsStructure(S),
      ...getEntitiesStructure(S),
      ...getEntriesStructure(S),
    ]);
