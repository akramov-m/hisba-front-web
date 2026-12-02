export function safeRedirectPath(value: unknown, fallback: string): string {
  const path = Array.isArray(value) ? value[0] : value
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? path : fallback
}
