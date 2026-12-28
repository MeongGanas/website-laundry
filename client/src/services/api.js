import { getAuthToken, clearAuthCookies } from '@/lib/cookies';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Small fetch client. Resolves to `{ data, status }`. On a non-2xx answer it rejects
// with an Error carrying `error.response = { data, status }`; on a network failure
// `error.response` is undefined.
async function request(method, path, body) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  // Attach Bearer Token automatically from Cookies
  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  let data = text;
  try {
    data = JSON.parse(text);
  } catch {
    // Not JSON: keep the raw text
  }
  const response = { data, status: res.status };
  if (res.ok) return response;

  // Unauthenticated
  if (res.status === 401) {
    clearAuthCookies();
    if (window.location.pathname.startsWith('/admin')) {
      window.location.href = '/login';
    }
  }
  const error = new Error(`Request failed with status code ${res.status}`);
  error.response = response;
  throw error;
}

const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  patch: (path, body) => request('PATCH', path, body),
  delete: (path) => request('DELETE', path),
};

export default api;
