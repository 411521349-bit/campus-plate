// GET /api/dish-image?name=Dish+name  ->  a generated food photo (JPEG).
// Cached at the CDN for a year per dish name, so each dish is generated once.
export const maxDuration = 60;
const fail = (status, error) => new Response(JSON.stringify({ error }), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export default {
  async fetch(request) {
    if (request.method !== 'GET') return fail(405, 'Method not allowed.');
    const url = new URL(request.url);
    // Only serve pages from this same site (blocks hot-linking from other sites).
    const ref = request.headers.get('referer') || request.headers.get('origin') || '';
    try { if (!ref || new URL(ref).origin !== url.origin) return fail(403, 'Invalid request origin.'); } catch { return fail(403, 'Invalid request origin.'); }
    const apiKey = process.env.OPENAI_API_KEY || process.env.CampusPlate;
    if (!apiKey) return fail(503, 'AI is not connected yet.');
    // Keep only letters, digits, spaces and a few punctuation marks; short names only.
    const name = (url.searchParams.get('name') || '').normalize('NFKC').replace(/[^\p{L}\p{N} ,'()&+\-·]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (name.length < 2) return fail(400, 'Missing dish name.');
    const prompt = `A realistic, appetizing photograph of the finished dish called "${name}", as home-cooked or served in Taiwan. Single serving in a plain bowl or plate on a wooden table, soft natural window light, shallow depth of field, 45-degree angle. The food must look like what the name says. No text, no labels, no people, no hands.`;
    try {
      const upstream = await globalThis.fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(55000),
        body: JSON.stringify({ model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1', prompt, size: '1024x1024', quality: 'low', output_format: 'jpeg', output_compression: 70, n: 1 })
      });
      if (!upstream.ok) return fail(502, 'Image service unavailable.');
      const data = await upstream.json();
      const b64 = data?.data?.[0]?.b64_json;
      if (!b64) return fail(502, 'No image returned.');
      return new Response(Buffer.from(b64, 'base64'), { status: 200, headers: {
        'content-type': 'image/jpeg',
        'cache-control': 'public, max-age=31536000, s-maxage=31536000, immutable',
        'x-content-type-options': 'nosniff'
      } });
    } catch { return fail(502, 'Image service unavailable.'); }
  }
};
