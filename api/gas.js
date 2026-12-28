export default async function handler(req, res) {
  const GAS_URL =
    'https://script.google.com/macros/s/AKfycbxCqel9Zc_6gTDAV-T0j6PRjLuGtgs5HH4t-Z6YCCRLOe1wZIh7EPv0Wpo1PUZ5fRht0w/exec';

  try {
    const params = new URLSearchParams(req.query || {});
    const target = params.toString() ? `${GAS_URL}?${params.toString()}` : GAS_URL;

    const init = {
      method: req.method,
      redirect: 'follow'
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      init.headers = { 'Content-Type': 'text/plain;charset=utf-8' };
      init.body =
        typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    }

    const response = await fetch(target, init);
    const text = await response.text();

    res.status(response.status);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.send(text);
  } catch (err) {
    return res.status(502).json({ ok: false, error: err.message });
  }
}
