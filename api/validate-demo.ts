import type { VercelRequest, VercelResponse } from '@vercel/node';

// Demo mode tracking (compartilhado com generate-report via IP)
const demoTestsStore = new Map<string, number>();
const DEMO_MAX_TESTS = 1;

function getClientIP(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string'
    ? forwarded.split(',')[0]
    : req.socket?.remoteAddress || 'unknown';
  return ip;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const clientIP = getClientIP(req);
    const testsUsed = demoTestsStore.get(clientIP) || 0;
    const canUseDemo = testsUsed < DEMO_MAX_TESTS;

    return res.status(200).json({
      allowed: canUseDemo,
      testsUsed,
      maxTests: DEMO_MAX_TESTS,
      remaining: Math.max(0, DEMO_MAX_TESTS - testsUsed),
      message: canUseDemo
        ? 'Podes usar o modo demo'
        : 'Limite de testes em demo mode atingido. Cria uma conta para continuar.'
    });
  } catch (error) {
    console.error('Error validating demo:', error);
    return res.status(500).json({
      error: 'Internal server error',
      message: 'Erro ao validar demo mode'
    });
  }
}
