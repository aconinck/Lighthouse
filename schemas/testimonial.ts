// Testemunhos — aparecem na seção de testemunhos do site
export default {
  name: 'testimonial',
  title: 'Testemunhos',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'role',
      title: 'Função / Contexto',
      type: 'string',
      description: 'Ex: Membro desde 2021, Voluntário, Líder de Célula',
    },
    {
      name: 'photo',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'text',
      title: 'Testemunho',
      type: 'text',
      rows: 4,
      validation: (R: any) => R.required(),
    },
    {
      name: 'order',
      title: 'Ordem',
      type: 'number',
      description: 'Número para ordenar (menor = aparece primeiro)',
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
    prepare({ title, subtitle, media }: any) {
      return { title, subtitle: subtitle || 'Membro', media };
    },
  },
};
