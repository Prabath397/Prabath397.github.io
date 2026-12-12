import { buildSystemPrompt } from '../prompts/system.js';

const DEFAULT_BASE_URL = 'https://openrouter.ai/api/v1';
const DEFAULT_MODEL = 'openai/gpt-oss-120b';

function getConversationMessages(systemPrompt, history, message) {
  const priorMessages = (Array.isArray(history) ? history : [])
    .filter((item) => ['user', 'assistant'].includes(item?.role))
    .map((item) => ({
      role: item.role,
      content: String(item.content || item.text || ''),
    }))
    .filter((item) => item.content.trim());

  return [
    { role: 'system', content: systemPrompt },
    ...priorMessages,
    { role: 'user', content: message },
  ];
}

/** Generate a portfolio-grounded response using OpenRouter's chat completions API. */
export async function generateResponse(message, history = [], portfolioContext = '') {
  const provider = (process.env.AI_PROVIDER || 'openrouter').toLowerCase();
  if (provider !== 'openrouter') {
    throw new Error(`Unsupported AI_PROVIDER "${provider}". This service is configured for OpenRouter.`);
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    throw new Error('OpenRouter is not configured. Set AI_API_KEY in the server environment.');
  }

  const baseUrl = (process.env.AI_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const model = process.env.AI_MODEL || DEFAULT_MODEL;
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.AI_SITE_URL || 'https://prabath397.github.io',
      'X-Title': process.env.AI_SITE_NAME || 'Prabath Portfolio Assistant',
    },
    body: JSON.stringify({
      model,
      messages: getConversationMessages(
        buildSystemPrompt(portfolioContext),
        history,
        message,
      ),
      temperature: 0.2,
      max_tokens: 1024,
    }),
    signal: AbortSignal.timeout(60000),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const providerMessage = result?.error?.message || response.statusText || 'Request failed';
    throw new Error(`OpenRouter request failed (${response.status}): ${providerMessage}`);
  }

  const reply = result?.choices?.[0]?.message?.content;
  if (typeof reply !== 'string' || !reply.trim()) {
    throw new Error('OpenRouter returned an empty response.');
  }

  return {
    reply: reply.trim(),
    sources: ['portfolio-knowledge-base'],
    modelUsed: model,
  };
}
