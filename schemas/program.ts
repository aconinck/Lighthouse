// Programas da igreja — Family, Worship, Kids, etc.
export default {
  name: 'program',
  title: 'Programas',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'category',
      title: 'Categoria',
      type: 'string',
      description: 'Ex: Community, Sunday Service, Children',
    },
    {
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 3,
    },
    {
      name: 'image',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'order',
      title: 'Ordem de exibição',
      type: 'number',
      initialValue: 1,
    },
  ],
  orderings: [
    {
      title: 'Ordem',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'image' },
  },
};
