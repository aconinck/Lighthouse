// Retiros e eventos com venda de ingressos
export default {
  name: 'retreat',
  title: 'Retiros & Eventos',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (R: any) => R.required(),
    },
    {
      name: 'date',
      title: 'Data de Início',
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
      description: 'Ex: Camp Wilmot, New Hampshire',
    },
    {
      name: 'price',
      title: 'Preço por Ingresso (USD)',
      type: 'number',
      description: 'Deixe 0 para evento gratuito',
      validation: (R: any) => R.required().min(0),
    },
    {
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 5,
    },
    {
      name: 'image',
      title: 'Imagem de Capa',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'capacity',
      title: 'Capacidade Total de Vagas',
      type: 'number',
    },
    {
      name: 'soldOut',
      title: 'Esgotado?',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'ticketUrl',
      title: 'Link de Compra de Ingressos',
      type: 'url',
      description: 'Ex: Eventbrite, PayPal ou outro sistema de pagamento externo',
    },
    {
      name: 'featured',
      title: 'Destaque na Loja?',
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
    select: { title: 'title', date: 'date', media: 'image', soldOut: 'soldOut' },
    prepare({ title, date, media, soldOut }: any) {
      const d = date ? new Date(date).toLocaleDateString('pt-BR') : '';
      const tag = soldOut ? ' — Esgotado' : '';
      return { title: `${title}${tag}`, subtitle: d, media };
    },
  },
};
