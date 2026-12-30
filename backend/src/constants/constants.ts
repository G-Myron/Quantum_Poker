// App-wide settings that are useful to tweak in one place.

export const DEFAULT_PORT = 3000;
export const TRUST_PROXY_HOPS = 1;

// How long a disconnected player keeps their seat before the game treats them as gone.
export const LEAVE_GRACE_MS = 30_000; // 30 seconds

export const SESSION_COOKIE = "qp_session";
export const SESSION_TOKEN_BYTES = 32;

export const ROOM_ID_BYTES = 4;
