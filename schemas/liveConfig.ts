// Documento singleton — controla o live stream em tempo real
// O pastor/responsável ativa/desativa direto do Sanity Studio
export default {
  name: 'liveConfig',
  title: 'Live Stream',
  type: 'document',
  // Bloqueia criação de múltiplos docs e exclusão
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'isLive',
      title: '🔴 Ativar Live Agora',
      type: 'boolean',
      initialValue: false,
      description: 'Quando ativado, o site mostra o vídeo ao vivo no lugar do hero.',
    },
    {
      name: 'youtubeVideoId',
      title: 'YouTube Video ID',
      type: 'string',
      description:
        'ID do vídeo ao vivo. Ex: se a URL for youtube.com/watch?v=dQw4w9WgXcQ, o ID é dQw4w9WgXcQ',
    },
    {
      name: 'autoSchedule',
      title: 'Ativar automaticamente nos domingos',
      type: 'boolean',
      initialValue: true,
      description:
        'Se ativado, o live aparece automaticamente todo domingo das 9:45 às 12:00h (horário de Boston), mesmo sem intervenção manual.',
    },
  ],
  preview: {
    select: { isLive: 'isLive' },
    prepare({ isLive }: { isLive: boolean }) {
      return {
        title: isLive ? '🔴 AO VIVO' : '⚫ Offline',
        subtitle: 'Live Stream',
      };
    },
  },
};
