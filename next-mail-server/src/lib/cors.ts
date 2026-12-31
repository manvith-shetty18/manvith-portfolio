const DEFAULT_ORIGINS = [
  'https://manvithshetty.pages.dev',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

export function getCorsHeaders(requestOrigin: string | null): Record<string, string> {
  const configured = process.env.ALLOWED_ORIGIN
    ? process.env.ALLOWED_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean)
    : DEFAULT_ORIGINS;

  let allowOrigin = configured[0] || '*';
  if (configured.includes('*')) {
    allowOrigin = '*';
  } else if (requestOrigin && configured.includes(requestOrigin)) {
    allowOrigin = requestOrigin;
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    Vary: 'Origin',
  };
}
