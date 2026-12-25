const lastActionAt = new Map();

export function sanitizeText(value = '', maxLen = 500) {
  return String(value)
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .trim()
    .slice(0, maxLen);
}

export function allowAction(key, cooldownMs = 1200) {
  const now = Date.now();
  const prev = lastActionAt.get(key) || 0;
  if (now - prev < cooldownMs) return false;
  lastActionAt.set(key, now);
  return true;
}