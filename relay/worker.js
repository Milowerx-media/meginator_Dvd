// Barcode relay for DVD Emporium (Cloudflare Worker, free plan).
// Looks up a barcode on UPCitemdb and returns the answer with the header that lets the app read it.
// Usage: https://YOUR-WORKER.workers.dev/?upc=786936215595
export default {
  async fetch(request) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const upc = (new URL(request.url).searchParams.get('upc') || '').replace(/\D/g, '');
    if (!/^\d{8,14}$/.test(upc)) {
      return new Response(JSON.stringify({ code: 'INVALID_UPC' }), { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } });
    }
    const r = await fetch('https://api.upcitemdb.com/prod/trial/lookup?upc=' + upc, {
      headers: { 'Accept': 'application/json' },
      cf: { cacheTtl: 2592000, cacheEverything: true } // remember answers for 30 days
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
