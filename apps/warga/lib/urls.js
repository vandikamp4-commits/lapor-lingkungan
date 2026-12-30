// URL helper for the warga portal.
// Development: Vite 5173 (warga) & 5174 (petugas).
// Production: petugas app runs on its own host/port.
const isProd = process.env.NODE_ENV === 'production';

const staffBase =
  process.env.NEXT_PUBLIC_STAFF_APP_URL ||
  (isProd ? 'http://127.0.0.1:8081' : 'http://127.0.0.1:5174');

export const PUBLIC_APP_URL = isProd
  ? (process.env.NEXT_PUBLIC_WARGA_APP_URL || 'http://127.0.0.1:8080')
  : 'http://127.0.0.1:5173';

export const PUBLIC_HOME_URL = `${PUBLIC_APP_URL}/`;
export const STAFF_APP_URL = staffBase;
export const STAFF_LOGIN_URL = `${staffBase}/login`;

export function staffDashboardUrl(role) {
  return `${staffBase}${role === 'admin' ? '/dashboard' : '/dashboard/teknisi'}`;
}
