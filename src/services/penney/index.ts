import { fallbackCommentaryProvider } from './fallbackCommentary';

export { buildCommentaryContext } from './buildCommentaryContext';
export { buildPenneyPrompt, buildPenneySystemPrompt, buildPenneyUserPrompt } from './buildPenneyPrompt';
export { fallbackCommentaryProvider, FallbackCommentaryProvider } from './fallbackCommentary';
export { ResilientCommentaryProvider } from './resilientCommentaryProvider';
export { sanitizeCommentary } from './sanitizeCommentary';

/** Cloud commentary is intentionally unavailable until a secure, authenticated service exists. */
export const defaultCommentaryProvider = fallbackCommentaryProvider;
export const isAiCommentaryEnabled = false;
