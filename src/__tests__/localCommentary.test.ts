import { defaultCommentaryProvider, isAiCommentaryEnabled } from '../services/penney';
import { fallbackCommentaryProvider } from '../services/penney/fallbackCommentary';

test('shipping commentary uses only the local provider', () => {
  expect(defaultCommentaryProvider).toBe(fallbackCommentaryProvider);
  expect(isAiCommentaryEnabled).toBe(false);
});
