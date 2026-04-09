// Auto-refresh do Instagram Long-Lived Token
//
// Este endpoint é chamado automaticamente pelo Vercel Cron todo dia 1º do mês.
// O token do Instagram expira em 60 dias — rodar mensalmente garante que nunca expira.
//
// Fluxo:
//  1. Vercel Cron chama GET /api/refresh-instagram-token
//  2. Endpoint chama Instagram Graph API para renovar o token
//  3. Atualiza a variável INSTAGRAM_ACCESS_TOKEN no projeto via Vercel API
//  4. Próxima chamada a /api/instagram já usa o token novo automaticamente
//
// Variáveis de ambiente necessárias:
//   INSTAGRAM_ACCESS_TOKEN  — token atual (já deve existir)
//   CRON_SECRET             — string secreta para proteger o endpoint
//   VERCEL_TOKEN            — token de API do Vercel (https://vercel.com/account/tokens)
//   VERCEL_PROJECT_ID       — ID do projeto (Settings → General → Project ID no dashboard)
//   VERCEL_TEAM_ID          — ID do time (opcional, só se o projeto for de um time)

export const prerender = false;

export async function GET({ request }: { request: Request }) {
  // --- Autenticação: só Vercel Cron (ou chamada manual com o secret) pode chamar ---
  const cronSecret = import.meta.env.CRON_SECRET;

  if (cronSecret) {
    const auth = request.headers.get('authorization');
    if (auth !== `Bearer ${cronSecret}`) {
      return json({ error: 'Unauthorized' }, 401);
    }
  }

  const currentToken   = import.meta.env.INSTAGRAM_ACCESS_TOKEN;
  const vercelToken    = import.meta.env.VERCEL_TOKEN;
  const vercelProject  = import.meta.env.VERCEL_PROJECT_ID;
  const vercelTeam     = import.meta.env.VERCEL_TEAM_ID; // opcional

  if (!currentToken) {
    return json({ error: 'INSTAGRAM_ACCESS_TOKEN não configurado.' }, 400);
  }

  // --- 1. Renovar o token junto à Instagram Graph API ---
  const igRes = await fetch(
    `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`
  );
  const igData = await igRes.json();

  if (igData.error || !igData.access_token) {
    console.error('[refresh-token] Falha ao renovar token Instagram:', igData);
    return json({ error: 'Falha ao renovar token Instagram.', detail: igData }, 500);
  }

  const newToken     = igData.access_token as string;
  const expiresIn    = igData.expires_in as number;   // segundos (~5184000 = 60 dias)
  const expiresInDays = Math.round(expiresIn / 86400);

  console.log(`[refresh-token] Token renovado. Expira em ${expiresInDays} dias.`);

  // --- 2. Atualizar env var no Vercel via API ---
  if (!vercelToken || !vercelProject) {
    // Sem credenciais Vercel: log o novo token mas não atualiza automaticamente
    console.warn('[refresh-token] VERCEL_TOKEN ou VERCEL_PROJECT_ID não configurados.');
    console.warn('[refresh-token] Novo token (atualize manualmente):', newToken);
    return json({
      success: true,
      autoUpdated: false,
      reason: 'VERCEL_TOKEN ou VERCEL_PROJECT_ID ausentes. Atualize INSTAGRAM_ACCESS_TOKEN manualmente.',
      newToken,
      expiresInDays,
    });
  }

  try {
    const teamQuery = vercelTeam ? `?teamId=${vercelTeam}` : '';

    // Buscar a lista de envs para encontrar o ID da variável
    const listRes = await fetch(
      `https://api.vercel.com/v9/projects/${vercelProject}/env${teamQuery}`,
      { headers: { Authorization: `Bearer ${vercelToken}` } }
    );
    const listData = await listRes.json();

    const envVar = (listData.envs as Array<{ id: string; key: string }>)
      ?.find(e => e.key === 'INSTAGRAM_ACCESS_TOKEN');

    if (!envVar) {
      return json({
        error: 'Variável INSTAGRAM_ACCESS_TOKEN não encontrada no projeto Vercel.',
        hint: 'Crie-a manualmente no dashboard e tente novamente.',
      }, 404);
    }

    // Atualizar o valor
    const patchRes = await fetch(
      `https://api.vercel.com/v9/projects/${vercelProject}/env/${envVar.id}${teamQuery}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${vercelToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value: newToken }),
      }
    );

    if (!patchRes.ok) {
      const patchErr = await patchRes.text();
      throw new Error(`Vercel API PATCH falhou: ${patchRes.status} — ${patchErr}`);
    }

    console.log('[refresh-token] Variável INSTAGRAM_ACCESS_TOKEN atualizada no Vercel.');

    return json({
      success: true,
      autoUpdated: true,
      expiresInDays,
      message: `Token renovado e atualizado automaticamente. Próxima expiração em ~${expiresInDays} dias.`,
    });
  } catch (err) {
    console.error('[refresh-token] Erro ao atualizar Vercel env:', err);
    return json({
      success: true,
      autoUpdated: false,
      error: String(err),
      newToken,
      hint: 'Token renovado, mas falhou ao salvar no Vercel. Atualize INSTAGRAM_ACCESS_TOKEN manualmente.',
    }, 500);
  }
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
