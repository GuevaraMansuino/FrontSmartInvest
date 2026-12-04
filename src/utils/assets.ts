const CRYPTO_SYMBOLS = new Set([
  "BTC",
  "ETH",
  "SOL",
  "USDC",
  "USDT",
  "ADA",
  "DOT",
  "MATIC",
  "AVAX",
  "XRP",
  "BNB",
  "DOGE",
  "LTC",
  "LINK",
  "UNI",
  "ARB",
  "OP",
  "SUI",
  "TON",
  "TRX",
]);

export function isCryptoSymbol(symbol?: string | null): boolean {
  if (!symbol) return false;
  return CRYPTO_SYMBOLS.has(symbol.trim().toUpperCase());
}

/**
 * Normaliza entradas decimales aceptando tanto coma (es-AR) como punto.
 */
export function sanitizeDecimalInput(raw: string): string {
  const normalized = raw.replace(/,/g, ".");
  let seenDot = false;
  let result = "";
  for (const ch of normalized) {
    if (ch >= "0" && ch <= "9") {
      result += ch;
    } else if (ch === "." && !seenDot) {
      seenDot = true;
      result += ".";
    }
  }
  return result;
}

export function parseDecimalInput(raw: string): number {
  if (!raw) return NaN;
  const cleaned = raw.trim().replace(/,/g, ".");
  return Number(cleaned);
}

export function formatQuantity(qty: number): string {
  if (!Number.isFinite(qty)) return "0";
  return parseFloat(qty.toFixed(8)).toString();
}
