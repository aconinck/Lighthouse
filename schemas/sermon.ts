// Pregações / Sermons — aparecem na seção de sermões do site
export default {
  name: 'sermon',
  title: 'Sermões',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'pastor',
      title: 'Pregador(a)',
      type: 'string',
      initialValue: 'Pr. Anderson Carvalho',
    },
    {
      name: 'series',
      title: 'Série',
      type: 'string',
      description: 'Nome da série de pregações (opcional)',
    },
    {
      name: 'date',
      title: 'Data',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
      validation: (R: any) => R.required(),
    },
    {
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
      description: 'URL completa do vídeo no YouTube',
    },
    {
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      options: { hotspot: true },
      description: 'Se não informado, usa o thumbnail do YouTube automaticamente.',
    },
    {
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 3,
    },
    {
      name: 'scripture',
      title: 'Passagem Bíblica',
      type: 'string',
      description: 'Ex: João 3:16',
    },
  ],
  orderings: [
    {
      title: 'Mais Recente',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'pastor',
      date: 'date',
      media: 'thumbnail',
    },
    prepare({ title, subtitle, date, media }: any) {
      const d = date ? new Date(date).toLocaleDateString('pt-BR') : '';
      return { title, subtitle: `${subtitle} — ${d}`, media };
    },
  },
};
