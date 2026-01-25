import { AssessmentResult, AIReport } from "../types";

/**
 * Claude AI Service - Using Claude Haiku 3.5 (Backend API)
 * Model: claude-3-5-haiku-20241022
 *
 * SECURITY: API calls are now routed through secure backend endpoints.
 * - API key is stored server-side (NEVER exposed to client)
 * - Rate limiting enforced (10 requests/hour per IP)
 * - Demo mode limited to 1 free test
 * - Authentication required for full access
 */

// API base URL (adjust for production)
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Verify AI Service Health
 * Checks if the backend API is online and reachable.
 * Note: In development with Vite (npm run dev), API routes don't work.
 * Use 'vercel dev' for full local testing, or deploy to Vercel.
 */
export async function verifyAIService(): Promise<boolean> {
  // In development mode (Vite), API routes aren't available
  // Return true to show "online" status, actual API calls will fail gracefully
  const isDev = import.meta.env.DEV;

  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
      // Short timeout to avoid long waits in dev mode
      signal: AbortSignal.timeout(3000)
    });
    return response.ok;
  } catch (error) {
    // In dev mode, return true (assume service is available in production)
    // In production, if health check fails, return false
    if (isDev) {
      console.warn("AI Health Check: Dev mode - assuming online (use 'vercel dev' for full testing)");
      return true;
    }
    console.error("AI Service Health Check Failed:", error);
    return false;
  }
}

/**
 * Validate Demo Mode Access
 * Checks if user can still use demo mode (1 free test limit)
 */
export async function validateDemoAccess(): Promise<{
  allowed: boolean;
  testsUsed: number;
  maxTests: number;
  remaining: number;
  message: string;
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/validate-demo`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to validate demo access');
    }

    return await response.json();
  } catch (error) {
    console.error("Demo validation failed:", error);
    return {
      allowed: false,
      testsUsed: 1,
      maxTests: 1,
      remaining: 0,
      message: 'Erro ao validar demo mode. Por favor, cria uma conta.'
    };
  }
}

/**
 * Generate Personality Report (via Backend API)
 * Calls secure backend endpoint that uses Claude Sonnet 4.5.
 *
 * SECURITY FEATURES:
 * - API key never exposed to client
 * - Rate limiting: 10 requests/hour per IP
 * - Demo mode: Limited to 1 free test
 * - Score validation on backend
 *
 * @param results - Assessment results (scores calculated client-side but validated server-side)
 * @param isPro - Whether to include advanced analysis
 * @param ageCategory - Age category for football players
 * @param isDemoMode - Whether user is in demo mode
 * @param userId - User ID (null if demo mode)
 * @returns AIReport object with personality insights
 */
export async function generatePersonaReport(
  results: AssessmentResult,
  isPro: boolean = false,
  ageCategory?: 'youth' | 'senior' | null,
  isDemoMode: boolean = false,
  userId?: string
): Promise<AIReport> {
  try {
    // Call secure backend API
    const response = await fetch(`${API_BASE_URL}/api/generate-report`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        scores: results,
        isQuick: !isPro,
        ageCategory: ageCategory || 'senior',
        isDemoMode,
        userId
      }),
    });

    // Handle rate limiting
    if (response.status === 429) {
      const error = await response.json();
      throw new Error(error.message || 'Demasiados pedidos. Tenta novamente mais tarde.');
    }

    // Handle demo limit exceeded
    if (response.status === 403) {
      const error = await response.json();
      throw new Error(error.message || 'Limite de testes em demo mode atingido. Cria uma conta para continuar.');
    }

    // Handle authentication error
    if (response.status === 401) {
      const error = await response.json();
      throw new Error(error.message || 'Autenticação obrigatória para gerar relatórios.');
    }

    // Handle general errors
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erro ao gerar relatório.');
    }

    const data = await response.json();

    // Backend now returns structured AIReport directly
    return data.report as AIReport;

  } catch (error: any) {
    console.error("AI Generation Failed:", error);
    throw new Error(error.message || "Erro ao gerar relatório. Por favor, tenta novamente.");
  }
}
