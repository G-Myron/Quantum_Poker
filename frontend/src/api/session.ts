import { ApiRoutes } from "./apiRoutes";

// StrictMode can start two connections at once; share one request so only one session is created.
let pending: Promise<void> | null = null;

export function ensureSession(): Promise<void> {
  if (!pending) {
    pending = fetch(ApiRoutes.SESSION, {
      method: "POST",
      credentials: "same-origin",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not start a session.");
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}
