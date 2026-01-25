import type { VercelRequest, VercelResponse } from '@vercel/node';
import Anthropic from '@anthropic-ai/sdk';

// Rate limiting: Map de IP -> { count, resetTime }
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 10; // 10 requests por hora
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hora em ms

// Demo mode tracking: Map de IP -> testes usados
const demoTestsStore = new Map<string, number>();
const DEMO_MAX_TESTS = 1; // Apenas 1 teste em demo mode

interface RequestBody {
  scores: Record<string, Record<string, number>>;
  isQuick: boolean;
  ageCategory: string;
  isDemoMode?: boolean;
  userId?: string;
}

// Função para obter IP do cliente
function getClientIP(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string'
    ? forwarded.split(',')[0]
    : req.socket?.remoteAddress || 'unknown';
  return ip;
}

// Função para verificar rate limit
function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    // Reset ou primeiro acesso
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  rateLimitStore.set(ip, record);
  return { allowed: true, remaining: RATE_LIMIT_MAX - record.count };
}

// Função para verificar limite de testes em demo mode
function checkDemoLimit(ip: string): { allowed: boolean; testsUsed: number } {
  const testsUsed = demoTestsStore.get(ip) || 0;

  if (testsUsed >= DEMO_MAX_TESTS) {
    return { allowed: false, testsUsed };
  }

  return { allowed: true, testsUsed };
}

// Função para incrementar contador de testes demo
function incrementDemoTests(ip: string): void {
  const current = demoTestsStore.get(ip) || 0;
  demoTestsStore.set(ip, current + 1);
}

// Validar scores do cliente
function validateScores(scores: Record<string, Record<string, number>>): boolean {
  // Verificar se todos os valores estão entre 0-100 (scores normalizados)
  for (const category in scores) {
    for (const trait in scores[category]) {
      const value = scores[category][trait];
      if (typeof value !== 'number' || value < 0 || value > 100) {
        return false;
      }
    }
  }
  return true;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const clientIP = getClientIP(req);
    const body = req.body as RequestBody;

    // 1. Validar autenticação
    if (!body.userId && !body.isDemoMode) {
      return res.status(401).json({
        error: 'Autenticação obrigatória',
        message: 'É necessário estar autenticado para gerar relatórios'
      });
    }

    // 2. Verificar rate limiting
    const rateLimit = checkRateLimit(clientIP);
    res.setHeader('X-RateLimit-Remaining', rateLimit.remaining.toString());

    if (!rateLimit.allowed) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Demasiados pedidos. Tenta novamente mais tarde.',
        retryAfter: 3600 // 1 hora em segundos
      });
    }

    // 3. Se demo mode, verificar limite de 1 teste
    if (body.isDemoMode) {
      const demoLimit = checkDemoLimit(clientIP);

      if (!demoLimit.allowed) {
        return res.status(403).json({
          error: 'Demo limit exceeded',
          message: 'Limite de testes em demo mode atingido. Cria uma conta para continuar.',
          testsUsed: demoLimit.testsUsed,
          maxTests: DEMO_MAX_TESTS
        });
      }
    }

    // 4. Validar scores
    if (!validateScores(body.scores)) {
      return res.status(400).json({
        error: 'Invalid scores',
        message: 'Scores inválidos. Todos os valores devem estar entre 0 e 100.'
      });
    }

    // 5. Verificar se API key existe
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error('ANTHROPIC_API_KEY não configurada');
      return res.status(500).json({
        error: 'Server configuration error',
        message: 'Serviço temporariamente indisponível'
      });
    }

    // 6. Criar cliente Claude (NO BACKEND - SEGURO!)
    const client = new Anthropic({
      apiKey: apiKey
    });

    // 7. Gerar prompt baseado nos scores
    const prompt = generatePromptFromScores(body.scores, body.ageCategory);

    // 8. Chamar Claude API
    const response = await client.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: body.isQuick ? 2000 : 8000,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    // 9. Se demo mode, incrementar contador
    if (body.isDemoMode) {
      incrementDemoTests(clientIP);
    }

    // 10. Extrair texto da resposta
    const reportText = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === 'text')
      .map(block => block.text)
      .join('\n');

    // 11. Parse JSON from response (Claude sometimes wraps in markdown)
    const jsonMatch = reportText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/) || reportText.match(/(\{[\s\S]*\})/);
    const jsonText = jsonMatch ? jsonMatch[1] : reportText;

    let parsedReport;
    try {
      parsedReport = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('Failed to parse JSON from Claude:', parseError);
      // Return raw text if parsing fails
      parsedReport = {
        title: "Assessment Complete",
        summary: reportText.substring(0, 100),
        cryptoPersona: "Analysis provided",
        strengths: ["See full report"],
        risks: ["Review details"],
        recommendations: ["Analysis complete"],
        tradingStyle: "Strategic",
        analysis: []
      };
    }

    // 12. Retornar relatório estruturado
    return res.status(200).json({
      report: parsedReport,
      metadata: {
        model: response.model,
        usage: response.usage,
        demoMode: body.isDemoMode,
        rateLimitRemaining: rateLimit.remaining
      }
    });

  } catch (error: any) {
    console.error('Error generating report:', error);

    // Tratamento de erros específicos do Claude
    if (error?.status === 429) {
      return res.status(429).json({
        error: 'API rate limit',
        message: 'Serviço temporariamente sobrecarregado. Tenta novamente em alguns minutos.'
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      message: 'Erro ao gerar relatório. Por favor, tenta novamente.'
    });
  }
}

// Helper para gerar prompt baseado nos scores
function generatePromptFromScores(
  scores: Record<string, Record<string, number>>,
  ageCategory: string
): string {
  // Determine context based on scores structure
  const hasFootballContext = ageCategory === 'youth' || ageCategory === 'senior';

  let contextDescription = '';
  if (hasFootballContext) {
    if (ageCategory === 'youth') {
      contextDescription = 'This assessment is for a YOUTH football/soccer player (ages 13-18). Focus on development potential, learning mindset, coachability, and traits relevant to a player still developing.';
    } else {
      contextDescription = 'This assessment is for a SENIOR/PROFESSIONAL football/soccer player (ages 19+). Focus on professional traits like performance under pressure, tactical maturity, and leadership.';
    }
  } else {
    contextDescription = 'This assessment is for a Web3 professional. Focus on tech industry traits like innovation, risk tolerance, and digital collaboration.';
  }

  const personaFieldLabel = hasFootballContext ? 'footballPersona' : 'cryptoPersona';
  const personaDescription = hasFootballContext
    ? 'Short professional catchphrase relevant to football/soccer (e.g., "Lê o jogo como ninguém") (max 50 chars)'
    : 'Short professional catchphrase relevant to Web3/crypto (max 50 chars)';

  return `Generate a professional personality assessment report in valid JSON format.

CONTEXT: ${contextDescription}

Input data: ${JSON.stringify(scores)}

Output MUST be valid JSON with this exact structure:
{
  "title": "2-3 word professional archetype (e.g., The Strategist, The Innovator, The Leader)",
  "summary": "Brief 2 sentence summary (max 100 chars)",
  "${personaFieldLabel}": "${personaDescription}",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "risks": ["risk 1", "risk 2", "risk 3"],
  "recommendations": ["actionable recommendation 1", "actionable recommendation 2", "actionable recommendation 3"],
  "tradingStyle": "Brief decision-making style description",
  "analysis": [
    {
      "category": "Cognitive",
      "result": "Brief result",
      "summary": "Brief summary (max 80 chars)",
      "dimensions": [
        {"label": "Label1", "value": 65, "implication": "Brief implication"},
        {"label": "Label2", "value": 48, "implication": "Brief implication"}
      ]
    },
    {
      "category": "Behavioral",
      "result": "Brief result",
      "summary": "Brief summary (max 80 chars)",
      "dimensions": [
        {"label": "Label1", "value": 58, "implication": "Brief implication"},
        {"label": "Label2", "value": 71, "implication": "Brief implication"}
      ]
    }
  ]
}

IMPORTANT:
- Title must be professional archetype terminology
- NO pop culture or meme references
- Keep all text brief and professional
- Scores should be balanced (45-70 range mostly)

CRITICAL: Output ONLY valid JSON. No markdown, no explanations.`;
}
