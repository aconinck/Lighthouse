// Produtos da loja
export default {
  name: 'product',
  title: 'Produtos da Loja',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nome do Produto',
      type: 'string',
      validation: (R: any) => R.required(),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (R: any) => R.required(),
    },
    {
      name: 'price',
      title: 'Preço (USD)',
      type: 'number',
      validation: (R: any) => R.required().positive(),
    },
    {
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Vestuário', value: 'Apparel' },
          { title: 'Acessórios', value: 'Accessories' },
        ],
      },
      validation: (R: any) => R.required(),
    },
    {
      name: 'description',
      title: 'Descrição',
      type: 'text',
      rows: 4,
    },
    {
      name: 'image',
      title: 'Imagem Principal',
      type: 'image',
      options: { hotspot: true },
      validation: (R: any) => R.required(),
    },
    {
      name: 'inStock',
      title: 'Em Estoque?',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'featured',
      title: 'Produto em Destaque?',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Ordem',
      type: 'number',
      description: 'Número para ordenar produtos (menor = aparece primeiro)',
    },
    {
      // Reservado para integração futura com Stripe
      name: 'stripeProductId',
      title: 'Stripe Product ID',
      type: 'string',
      description: 'Preenchido ao integrar o Stripe para pagamentos online. Deixe em branco por enquanto.',
      group: 'payment',
    },
    {
      name: 'stripePriceId',
      title: 'Stripe Price ID',
      type: 'string',
      description: 'ID do preço no Stripe (price_XXXX). Preenchido ao integrar pagamentos.',
      group: 'payment',
    },
  ],
  groups: [
    { name: 'payment', title: '💳 Pagamento (Futuro)' },
  ],
  orderings: [
    {
      title: 'Em Destaque Primeiro',
      name: 'featuredFirst',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'order', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { title: 'name', price: 'price', media: 'image', inStock: 'inStock' },
    prepare({ title, price, media, inStock }: any) {
      const stock = inStock ? '' : ' — ⚠️ Sem Estoque';
      return { title, subtitle: price ? `$${price}${stock}` : '', media };
    },
  },
};
