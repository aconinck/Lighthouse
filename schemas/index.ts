import liveConfig from './liveConfig';
import siteSettings from './siteSettings';
import pastor from './pastor';
import sermon from './sermon';
import event from './event';
import program from './program';
import testimonial from './testimonial';
import product from './product';
import retreat from './retreat';

export const schemaTypes = [
  // Singletons (documentos únicos)
  siteSettings,
  liveConfig,
  // Conteúdo do site
  pastor,
  sermon,
  event,
  program,
  testimonial,
  // Loja
  product,
  retreat,
];
