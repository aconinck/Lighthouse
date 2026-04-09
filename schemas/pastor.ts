// Perfil do pastor/liderança — pode ter múltiplos líderes
export default {
  name: 'pastor',
  title: 'Pastores / Liderança',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome',
      type: 'string',
      validation: (R: any) => R.required(),
      initialValue: 'Pr. Anderson & Fernanda Carvalho',
    },
    {
      name: 'role',
      title: 'Cargo',
      type: 'string',
      initialValue: 'Lead Pastors',
    },
    {
      name: 'photo',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'bio',
      title: 'Biografia',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Texto rico — aceita múltiplos parágrafos.',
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
    select: { title: 'name', subtitle: 'role', media: 'photo' },
  },
};
