// Netlify serverless function: proxies chat requests to Anthropic's API.
// Keeps ANTHROPIC_API_KEY safely on the server; the public site never sees it.
//
// Setup:
//   1. In your Netlify site dashboard: Site configuration -> Environment variables
//   2. Add a variable named ANTHROPIC_API_KEY with your key from console.anthropic.com
//   3. Redeploy. The app will call /.netlify/functions/claude-proxy automatically.

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Server is missing ANTHROPIC_API_KEY. Set it in Netlify environment variables.' })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');

    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });

    const data = await resp.text();
    return {
      statusCode: resp.status,
      headers: { 'Content-Type': 'application/json' },
      body: data
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Proxy request failed', detail: String(err) })
    };
  }
};
