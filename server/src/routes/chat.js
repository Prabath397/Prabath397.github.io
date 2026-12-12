import { getPortfolioContext } from '../services/knowledge.js';
import { generateResponse } from '../services/openrouter.js';

export async function chatRoute(req, res) {
  try {
    const { message, history } = req.body;

    // 1. Load structured portfolio context
    const context = getPortfolioContext();

    // 2. Call OpenRouter with message, history, and portfolio context
    const result = await generateResponse(message, history, context);

    // 3. Return grounded response
    res.json({
      reply: result.reply,
      sources: result.sources || ['portfolio-knowledge-base'],
      modelUsed: result.modelUsed,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const isConfigurationError = error.message?.includes('not configured');
    console.error(`[OpenRouter Chat Error] ${error.message}`);
    res.status(isConfigurationError ? 503 : 502).json({
      error: isConfigurationError
        ? 'The portfolio assistant is not configured yet. Add the OpenRouter environment variables to the server deployment.'
        : 'The portfolio assistant could not get a response from its AI provider. Please try again shortly.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}
