import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

// Singleton helper — documentos que só existem uma vez (sem botão "New")
const singletonTypes = new Set(['siteSettings', 'liveConfig']);

const singletonListItem = (S: any, typeName: string, title: string, icon?: string) =>
  S.listItem()
    .title(title)
    .icon(() => icon || '📄')
    .child(
      S.editor()
        .id(typeName)
        .schemaType(typeName)
        .documentId(typeName)
    );

export default defineConfig({
  // ⚠️  Substitua pelos seus valores reais do Sanity
  // Crie o projeto em: https://www.sanity.io/manage
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'ijdoa6d7',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Lighthouse Church of Boston')
          .items([
            // ── Live Stream (destaque no topo) ──────────────────────
            singletonListItem(S, 'liveConfig', '🔴 Live Stream'),

            S.divider(),

            // ── Configurações globais ───────────────────────────────
            singletonListItem(S, 'siteSettings', '⚙️  Configurações do Site'),

            S.divider(),

            // ── Conteúdo ────────────────────────────────────────────
            S.listItem()
              .title('👤 Pastores / Liderança')
              .child(S.documentTypeList('pastor').title('Pastores')),

            S.listItem()
              .title('🎤 Sermões')
              .child(S.documentTypeList('sermon').title('Sermões')),

            S.listItem()
              .title('📅 Eventos')
              .child(S.documentTypeList('event').title('Eventos')),

            S.listItem()
              .title('📦 Programas')
              .child(S.documentTypeList('program').title('Programas')),

            S.listItem()
              .title('💬 Testemunhos')
              .child(S.documentTypeList('testimonial').title('Testemunhos')),

            S.divider(),

            // ── Loja ────────────────────────────────────────────────
            S.listItem()
              .title('🛍️ Loja — Produtos')
              .child(S.documentTypeList('product').title('Produtos')),

            S.listItem()
              .title('⛺ Loja — Retiros & Eventos')
              .child(S.documentTypeList('retreat').title('Retiros & Eventos')),
          ]),
    }),
    visionTool(), // Query playground (GROQ) — útil para desenvolvedores
  ],

  schema: {
    types: schemaTypes,
    // Bloqueia criação de múltiplas instâncias dos singletons
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Remove "Delete" dos singletons
    actions: (prev, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? prev.filter(({ action }) => !['delete', 'duplicate'].includes(action ?? ''))
        : prev,
  },
});
