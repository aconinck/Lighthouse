import liveConfig from './liveConfig';
import siteSettings from './siteSettings';
import pastor from './pastor';
import sermon from './sermon';
import event from './event';
import program from './program';

export const schemaTypes = [
  // Singletons (documentos únicos)
  siteSettings,
  liveConfig,
  // Coleções
  pastor,
  sermon,
  event,
  program,
];
