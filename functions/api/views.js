// 展示頁公開瀏覽人數：GET 讀取、POST 加一。只存一個數字，不記任何個資。
// 需要在 Cloudflare Pages 專案綁定 KV namespace，變數名稱 VIEWS。
export async function onRequest({ request, env }) {
  const headers = { 'content-type': 'application/json', 'cache-control': 'no-store' };
  if (!env.VIEWS) return new Response('{"n":null}', { headers });
  let n = parseInt((await env.VIEWS.get('showcase')) || '0', 10) || 0;
  if (request.method === 'POST') {
    n += 1;
    await env.VIEWS.put('showcase', String(n));
  }
  return new Response(JSON.stringify({ n }), { headers });
}
