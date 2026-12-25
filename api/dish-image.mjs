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
    // Best-effort abuse guard (per server instance): cap generations per visitor and overall per hour.
    // 100 per address, because a whole class can share the campus Wi-Fi address.
    const now = Date.now(); globalThis.__dishHits = (globalThis.__dishHits || []).filter(h => now - h.t < 3600e3);
    const ip = (request.headers.get('x-forwarded-for') || 'anon').split(',')[0].trim();
    const apiKey = process.env.OPENAI_API_KEY || process.env.CampusPlate;
    if (!apiKey) return fail(503, 'AI is not connected yet.');
    // Keep only letters, digits, spaces and a few punctuation marks; short names only.
    const name = (url.searchParams.get('name') || '').normalize('NFKC').replace(/[^\p{L}\p{N} ,'()&+\-·]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (name.length < 2) return fail(400, 'Missing dish name.');
    if (globalThis.__dishHits.length >= 300 || globalThis.__dishHits.filter(h => h.ip === ip).length >= 100) return fail(429, 'Too many photo requests. Try again later.');
    globalThis.__dishHits.push({ t: now, ip });
    // Variety: each dish gets its own table, dish and camera angle, picked from its name, so a plan does not look like one photo three times.
    const bought = url.searchParams.get('t') === 'b';
    let h = 0; for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
    const pick = (list, salt) => list[(h >>> salt) % list.length];
    const scene = pick(['on a light wooden desk by a window, soft morning daylight', 'on a white marble kitchen counter, bright natural light', 'on a simple table in a small Taiwanese eatery, warm evening light', 'on a beige linen cloth, soft diffused daylight', 'on a dark wooden table, warm side light, cozy dinner mood', 'on a bright cafe table, clean daylight', 'on a green-tiled countertop, soft afternoon light'], 0);
    const vessel = pick(['a white ceramic bowl', 'a blue-and-white Taiwanese porcelain plate', 'a simple stainless steel lunch box', 'a speckled stoneware plate', 'a wooden bowl', 'a white enamel plate with a blue rim', 'a shallow grey ceramic plate'], 4);
    const angle = pick(['seen from a 45-degree angle', 'seen from directly above', 'seen close up at table height'], 8);
    const real = 'Photorealistic: it must look like a real photo taken with a good phone camera, natural colors, real textures (rice grains, steam, sauce shine, crisp vegetables), a realistic portion for one student. The food must match the name exactly: show its main ingredients and do not add meat, egg or seafood the name does not mention. No text, no labels, no logos, no watermark, no people, no hands.';
    // How some Taiwanese store items look, added only for the items in this name (a full list made the model draw them all).
    const LOOK = [[/tea egg|茶葉蛋/i, 'a tea egg is a whole peeled egg with a dark brown marbled pattern'], [/rice ball|onigiri|飯糰/i, 'a rice ball is a triangle of rice wrapped in seaweed'], [/egg crepe|蛋餅/i, 'an egg crepe (dan bing) is a thin rolled crepe with egg inside'], [/bento|便當/i, 'a bento is a rice box with one main dish and side vegetables'], [/corn|玉米/i, 'the corn is a whole cooked cob'],
      // Home-cooked proteins the image model tends to blur together (a steamed fish fillet came out looking like tofu).
      [/fish|魚|(^|\s)cá(\s|$)|poisson|pescado|salmon|鮭|saumon|salmón/i, 'the fish is clearly a real fish fillet: flaky white or pink flesh with visible layers and a strip of silver-grey skin, never a smooth block that could be tofu'],
      [/tofu|豆腐|đậu phụ|đậu hũ/i, 'tofu is smooth pale cubes or slices'],
      [/steamed egg|蒸蛋|trứng hấp|microwav\w* egg|egg.*microwav|œuf.*micro|huevo.*microondas|trứng.*vi sóng/i, 'the egg is a soft yellow steamed egg set in its own small bowl or mug, with nothing on top'],
      [/scrambled|炒蛋|trứng chiên|trứng bác|brouill|revuelto/i, 'scrambled egg is soft yellow curds on the plate'],
      [/ground pork|minced pork|肉末|絞肉|thịt băm|porc haché|cerdo picado/i, 'the minced pork is small browned crumbles'],
      [/chicken|雞(?!蛋)|(^|\s)gà(\s|$)|poulet|pollo/i, 'the chicken is sliced or in pieces with visible meat grain']];
    const lk = LOOK.filter(([re]) => re.test(name)).map(([, t]) => t), look = lk.length ? ' How they look: ' + lk.join('; ') + '.' : '';
    const prompt = bought
      ? `A photo of this ready-made meal bought at a Taiwanese convenience store: "${name}". It sits in its usual generic packaging (clear plastic lid off, paper or plastic tray, rice ball wrapper opened) ${scene}, ${angle}. Packaging has no brand names and no readable text. Show exactly the food named and nothing else: no extra rice balls, eggs, drinks, fruit, bread or side dishes that are not in the name. Frame the shot a little wide so the whole package sits inside the picture, nothing cut off at the edges.${look} ${real}`
      : `A food photo of the finished dish "${name}", home-cooked the way a student in Taiwan would make it, served in ${vessel} (a bowl if it is soup, congee or noodles) ${scene}, ${angle}, shallow depth of field. Only this one meal is on the table: no extra side dishes, drinks or fruit that the name does not mention. If the name has several parts, set them out the way people really eat them, each part in its own place: a drink such as soy milk, milk or tea in its own glass or cup; fruit (banana, apple, guava, orange) whole or sliced on its own small plate beside the meal, never on top of or mixed into eggs, rice, noodles or other cooked food (only oats, yogurt or cereal may have fruit on top); bread and eggs on the plate; never put fruit or eggs into a drink, and use a bowl only for soup, congee, porridge, noodles or a rice bowl. Every ingredient in the name must be easy to recognise at a glance. Frame the shot a little wide: every bowl, plate and glass sits fully inside the picture with some table around it, nothing cut off at the edges. ${real}`;
    // OpenAI retired gpt-image-1 and DALL-E 3 in 2026; gpt-image-2 is the current image model. Low quality is already photographic and costs about US$0.006 an image.
    const attempts = process.env.OPENAI_IMAGE_MODEL
      ? [{ model: process.env.OPENAI_IMAGE_MODEL, size: '1536x1024', quality: process.env.OPENAI_IMAGE_QUALITY || 'low' }]
      : [
          { model: 'gpt-image-2', size: '1536x1024', quality: process.env.OPENAI_IMAGE_QUALITY || 'low' },
          { model: 'gpt-image-2.5-sunburst', size: '1536x1024', quality: process.env.OPENAI_IMAGE_QUALITY || 'low' },
          { model: 'gpt-image-2', size: '1024x1024', quality: 'low' }
        ];
    let lastError = 'Image service unavailable.'; const errs = [], gone = new Set(), t0 = Date.now();
    for (const opts of attempts) {
      if (gone.has(opts.model)) continue;
      const left = 56000 - (Date.now() - t0); if (left < 8000) break;
      try {
        const upstream = await globalThis.fetch('https://api.openai.com/v1/images/generations', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(left),
          body: JSON.stringify({ prompt, n: 1, output_format: 'jpeg', output_compression: 62, ...opts })
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok) { const code = data?.error?.code || ''; if (/model|not_found|does not exist|retired/i.test(code + ' ' + (data?.error?.message || ''))) gone.add(opts.model); errs.push((opts.model + ' ' + opts.size + ': ' + upstream.status + ' ' + code + ' ' + String(data?.error?.message || '').slice(0, 90)).trim()); lastError = errs.join(' | ').slice(0, 400); continue; }
        const b64 = data?.data?.[0]?.b64_json;
        if (!b64) { errs.push(opts.model + ': no image'); lastError = errs.join(' | '); continue; }
        return new Response(Buffer.from(b64, 'base64'), { status: 200, headers: {
          'content-type': 'image/jpeg',
          'cache-control': 'public, max-age=31536000, s-maxage=31536000, immutable',
          'x-content-type-options': 'nosniff',
          'x-image-info': (opts.model + ' ' + opts.size + ' ' + opts.quality + ' ' + (Date.now() - t0) + 'ms ' + JSON.stringify(data?.usage || {})).slice(0, 300)
        } });
      } catch { errs.push(opts.model + ': timeout'); lastError = errs.join(' | '); }
    }
    return fail(502, lastError);
  }
};
