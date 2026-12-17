/* ============================================================
   Netlify Functions v2 -> Shared Node (req, res) Handler Bridge
   Allows netlify/functions/*.mjs to reuse api/*.js with zero
   duplicated business logic across Netlify and Vercel.
   ============================================================ */

export async function runNodeHandler(handler, req) {
  const url = new URL(req.url);
  const method = req.method || 'GET';
  let body;

  if (method !== 'GET' && method !== 'HEAD') {
    body = await req.text();
  }

  const nodeReq = {
    method,
    url: url.pathname + url.search,
    headers: Object.fromEntries(req.headers.entries()),
    body
  };

  return new Promise((resolve, reject) => {
    const resHeaders = new Headers();
    const nodeRes = {
      statusCode: 200,
      setHeader(name, value) {
        if (Array.isArray(value)) {
          value.forEach(v => resHeaders.append(name, String(v)));
        } else {
          resHeaders.set(name, String(value));
        }
      },
      getHeader(name) {
        return resHeaders.get(name);
      },
      end(payload = '') {
        resolve(new Response(payload, {
          status: this.statusCode,
          headers: resHeaders
        }));
      }
    };

    Promise.resolve(handler(nodeReq, nodeRes)).catch(reject);
  });
}
