export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/api/generate') {
      if (request.method !== 'POST') return new Response('Method not allowed', {status:405});
      if (!env.SALES_API) return new Response(JSON.stringify({error:'Sales writer temporarily unavailable'}),{status:503,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
      return env.SALES_API.fetch(request);
    }
    if (path.startsWith('/api/')) return new Response('Not found',{status:404});
    return env.ASSETS.fetch(request);
  }
};
