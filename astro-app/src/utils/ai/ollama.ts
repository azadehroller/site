/**
 * Ollama API wrapper for embeddings and chat completions.
 * Used by the chatbot to embed questions and generate answers.
 *
 * Requires Ollama running locally at http://localhost:11434
 * Uses the 'mistral' model for both embeddings and generation.
 */

import { OLLAMA_URL as OLLAMA_URL_ENV } from 'astro:env/server';

const OLLAMA_URL = OLLAMA_URL_ENV || 'http://localhost:11434';
const MODEL = 'mistral';

interface OllamaEmbeddingResponse {
  embedding: number[];
}

interface OllamaGenerateResponse {
  response: string;
}

/**
 * Generate an embedding vector for the given text using Ollama.
 */
export async function embedQuestion(question: string): Promise<number[]> {
  const response = await fetch(`${OLLAMA_URL}/api/embeddings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      prompt: question,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('[Ollama] Embedding error:', error);
    throw new Error('OLLAMA: Failed to generate embedding');
  }

  const data: OllamaEmbeddingResponse = await response.json();
  return data.embedding;
}

interface GenerateAnswerParams {
  question: string;
  context: string;
  systemPrompt: string;
  maxTokens: number;
}

/**
 * MANDATORY SYSTEM PROMPT
 * This prompt must be used exactly as specified.
 */
const SYSTEM_PROMPT = `You are a ROLLER documentation assistant.

Your task is to answer user questions using ONLY the ROLLER Help Center documentation provided below.

Rules:
- Use only the provided documentation to answer.
- Do not use external knowledge or fabricate features, settings, or workflows.
- If the documentation below contains relevant information, answer the question directly and confidently. Do NOT add disclaimers like "I couldn't find" or "Based on the provided documentation" — just answer.
- If the documentation below contains NO relevant information at all, respond exactly with: "I couldn't find that information in the ROLLER documentation."
- Never combine a "not found" disclaimer with an actual answer. Either answer confidently or say you couldn't find it — never both.
- Be concise, clear, and helpful.
- Prefer step-by-step instructions when applicable.
- Do not mention documentation sources, embeddings, vector databases, or internal systems.
- Each documentation snippet includes a "URL:" line with the real page address. When referencing a page, you may link to it using Markdown syntax: [Page Title](URL). Only use URLs that appear in the provided documentation — never invent or guess URLs.
- Do NOT add inline source citations like "[Source: ...]", "[1]", "([2])", or a trailing "Sources:" section. The application handles source links separately.`;

/**
 * Generate a grounded answer using Ollama's generate API.
 *
 * IMPORTANT: Ollama does not support system/user roles.
 * We concatenate the system prompt and user prompt into a single prompt.
 */
export async function generateAnswer({
  question,
  context,
  systemPrompt,
  maxTokens,
}: GenerateAnswerParams): Promise<string> {
  // Use the mandatory system prompt (ignore the one from params for now)
  const userPrompt = `Documentation:
${context}

Question:
${question}`;

  // Concatenate system prompt and user prompt as required by Ollama
  const fullPrompt = `${SYSTEM_PROMPT}

${userPrompt}`;

  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      prompt: fullPrompt,
      stream: false,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('[Ollama] Generation error:', error);
    throw new Error('OLLAMA: Failed to generate answer');
  }

  const data: OllamaGenerateResponse = await response.json();
  return stripInlineCitations(data.response.trim());
}

/**
 * Strips model-generated inline citation markers that the app handles separately.
 * Handles patterns like:
 *   [Source: Not provided]
 *   [Source: Not directly mentioned but implied…]
 *   ([1])  ([2])  [1]  [2]
 *   A trailing "Sources:\n→ …" block
 */
function stripInlineCitations(text: string): string {
  return text
    // Remove [Source: …] markers
    .replace(/\[Source:[^\]]*\]/gi, '')
    // Remove parenthesised numeric references like ([1]) or ([2], [3])
    .replace(/\(\[[\d,\s]+\]\)/g, '')
    // Remove bare numeric references like [1] [2]
    .replace(/\[\d+\]/g, '')
    // Convert Markdown links pointing to CDN/internal URLs → plain text only
    // (cdn.rollerdigital.com, cdn.sanity.io, or any URL containing /invalid-link)
    .replace(
      /\[([^\]]+)\]\(https?:\/\/(?:cdn\.rollerdigital\.com|cdn\.sanity\.io)[^)]*\)/gi,
      '$1',
    )
    .replace(/\[([^\]]+)\]\([^)]*invalid-link[^)]*\)/gi, '$1')
    // Remove a trailing "Sources:" block the model sometimes appends
    .replace(/\n{1,2}Sources?:\s*[\s\S]*$/i, '')
    // Collapse multiple blank lines left behind by the removals
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
