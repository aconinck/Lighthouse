// Instagram Graph API endpoint
// Returns the last 10 posts from @boston.lighthouse
//
// Setup:
//  1. Go to developers.facebook.com → Create App → Instagram
//  2. Connect your Instagram Business account
//  3. Generate a long-lived User Access Token (valid 60 days)
//  4. Add INSTAGRAM_ACCESS_TOKEN to your Vercel env variables
//  5. Add INSTAGRAM_TOKEN_REFRESH_TOKEN for auto-renewal (optional)
//
// Token refresh: Instagram long-lived tokens can be refreshed via
//   GET https://graph.instagram.com/refresh_access_token
//       ?grant_type=ig_refresh_token&access_token={token}
// Run this every ~55 days (see /api/refresh-token.ts for automation)

export const prerender = false;

const INSTAGRAM_FIELDS = 'id,media_type,media_url,thumbnail_url,permalink,timestamp';
const POST_LIMIT = 10;

export async function GET() {
  const token = import.meta.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return new Response(
      JSON.stringify({
        posts: [],
        configured: false,
        message: 'Set INSTAGRAM_ACCESS_TOKEN in Vercel environment variables.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${INSTAGRAM_FIELDS}&limit=${POST_LIMIT}&access_token=${token}`
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error('[instagram api] fetch failed:', res.status, errBody);
      throw new Error(`Instagram API returned ${res.status}`);
    }

    const data = await res.json();

    if (data.error) {
      console.error('[instagram api] error from graph:', data.error);
      throw new Error(data.error.message);
    }

    const posts = (data.data ?? []).map((post: Record<string, string>) => ({
      id: post.id,
      // Use thumbnail for videos, media_url for images/carousels
      imageUrl: post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
      permalink: post.permalink,
      type: post.media_type, // IMAGE | VIDEO | CAROUSEL_ALBUM
      timestamp: post.timestamp,
    }));

    return new Response(JSON.stringify({ posts, configured: true }), {
      headers: {
        'Content-Type': 'application/json',
        // Cache for 1 hour on Vercel CDN, serve stale for 10 min while revalidating
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
      },
    });
  } catch (err) {
    console.error('[instagram api] error:', err);
    return new Response(
      JSON.stringify({ posts: [], configured: true, error: true }),
      {
        status: 200, // Return 200 so the frontend degrades gracefully
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
