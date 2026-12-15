const KEYS = { users: 'skillswap_users', profiles: 'skillswap_profiles', requests: 'skillswap_requests', exchanges: 'skillswap_exchanges', session: 'skillswap_session' }

function read(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback }
  catch { return fallback }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true }
  catch { throw new Error('Your browser could not save this change. Check available storage and try again.') }
}
export const store = {
  users: () => read(KEYS.users, []), profiles: () => read(KEYS.profiles, []), requests: () => read(KEYS.requests, []), exchanges: () => read(KEYS.exchanges, []),
  saveUsers: value => write(KEYS.users, value), saveProfiles: value => write(KEYS.profiles, value), saveRequests: value => write(KEYS.requests, value), saveExchanges: value => write(KEYS.exchanges, value),
  session: () => read(KEYS.session, null), setSession: value => write(KEYS.session, value), clearSession: () => localStorage.removeItem(KEYS.session),
}
export const makeId = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
