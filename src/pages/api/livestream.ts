// Endpoint de livestream — lê o status do Sanity em tempo real
// Chamado pelo JS do cliente a cada minuto aos domingos
// O pastor pode ativar/desativar direto do Sanity Studio sem rebuild
export const prerender = false;

import { getLiveConfig } from '../../lib/sanity';

function checkServiceTime(): boolean {
  const now = new Date();
  const eastTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  const day = eastTime.getDay();
  const total = eastTime.getHours() * 60 + eastTime.getMinutes();
  // Domingo, 9:45 AM (585min) até 12:00 PM (720min)
  return day === 0 && total >= 585 && total <= 720;
}

export async function GET() {
  try {
    const config = await getLiveConfig();

    const manualLive: boolean = config?.isLive ?? false;
    const autoSchedule: boolean = config?.autoSchedule ?? true;
    const videoId: string = config?.youtubeVideoId ?? '';

    const isLive = manualLive || (autoSchedule && checkServiceTime());

    return new Response(
      JSON.stringify({ isLive, videoId }),
      {
        headers: {
          'Content-Type': 'application/json',
          // Cache curto — queremos resposta quase em tempo real
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        },
      }
    );
  } catch {
    // Fallback para detecção por horário caso o Sanity não responda
    return new Response(
      JSON.stringify({ isLive: checkServiceTime(), videoId: '' }),
      { headers: { 'Content-Type': 'application/json' } }
    );
  }
}
