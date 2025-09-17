const tokenStore = new Map<string, string>();

export function saveOtpToken(email: string, token: string) {
  tokenStore.set(email, token);
}

export function getOtpToken(email: string): string | null {
  return tokenStore.get(email) || null;
}

export function deleteOtpToken(email: string) {
  tokenStore.delete(email);
}
