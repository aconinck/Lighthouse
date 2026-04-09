// Eventos / Calendário
export default {
  name: 'event',
  title: 'Eventos',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título do Evento',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'date',
      title: 'Data',
      type: 'datetime',
      options: { dateFormat: 'DD/MM/YYYY', timeFormat: 'HH:mm' },
      validation: (R: any) => R.required(),
    },
    {
      name: 'endDate',
      title: 'Data de Término',
      type: 'datetime',
      options: { dateFormat: 'DD/MM/YYYY', timeFormat: 'HH:mm' },
    },
    {
      name: 'location',
      title: 'Local',
      type: 'string',
      description: 'Ex: 1256 Main St, Waltham, MA ou Online',
    },
    {
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 4,
    },
    {
      name: 'image',
      title: 'Imagem',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'registrationUrl',
      title: 'Link de Inscrição',
      type: 'url',
    },
    {
      name: 'featured',
      title: 'Destacar na página inicial?',
      type: 'boolean',
      initialValue: false,
    },
  ],
  orderings: [
    {
      title: 'Mais Próximo',
      name: 'dateAsc',
      by: [{ field: 'date', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', date: 'date', media: 'image' },
    prepare({ title, date, media }: any) {
      const d = date ? new Date(date).toLocaleDateString('pt-BR') : '';
      return { title, subtitle: d, media };
    },
  },
};
