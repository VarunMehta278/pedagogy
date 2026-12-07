/*
 * Turns anything a fetch can throw into a sentence a user can act on.
 *
 * Pages used to show `err.message` directly, so a stopped API showed
 * "Failed to fetch", and a proxy error page (HTML instead of JSON)
 * showed "Unexpected token '<'…". Messages our own code threw — the
 * API's `message` field re-thrown as an Error — are already written
 * for people and pass through unchanged.
 */
export function friendlyError(error: unknown, fallback: string): string {
  if (error instanceof TypeError) {
    // fetch() rejects with a TypeError when no response arrived at all.
    return "We couldn't reach the server. Check your connection and try again.";
  }

  if (error instanceof SyntaxError) {
    // response.json() on a non-JSON body.
    return "The server sent an unexpected response. Please try again in a moment.";
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

/* True when the failure was the network, not the server's answer. */
export function isNetworkError(error: unknown): boolean {
  return error instanceof TypeError;
}
