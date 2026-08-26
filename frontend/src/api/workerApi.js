const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const API_BASE = `${API_BASE_URL}/api/workers`;

const getToken = () => localStorage.getItem('token');

export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string' && error.trim()) return error.trim();
  if (error?.message) return getErrorMessage(error.message, fallback);
  if (error?.errors) {
    const messages = Array.isArray(error.errors)
      ? error.errors
      : Object.values(error.errors).flat();
    const message = messages.filter(Boolean).join(', ');
    if (message) return message;
  }
  return fallback;
};

const request = async (path, options = {}, notFoundValue) => {
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    ...options.headers,
  };
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error('Unable to connect to the server. Please check your connection and try again.');
  }
  const text = await response.text();
  let data = text;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (response.status === 404 && notFoundValue !== undefined) return notFoundValue;
  if (!response.ok) {
    throw new Error(getErrorMessage(data, `Request failed (${response.status}).`));
  }
  return data;
};

export const workerApi = {
  getAll: () => request('/', {}, []),
  getProfile: () => request('/me'),
  getJobs: () => request('/jobs', {}, []),
  getAcceptedJobs: (id) => request(`/accepted/job/${id}`, {}, []),
  getReviews: (id) => request(`/reviews/${id}`, {}, []),
  acceptJob: (workerId, jobId) => request(`/accept/job/${workerId}`, { method: 'PUT', body: JSON.stringify({ id: jobId, status: 'accepted' }) }),
  update: (id, profile) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(profile) }),
  softDelete: (id) => request(`/softDelete/${id}`, { method: 'PUT' }),
  remove: (id) => request(`/${id}`, { method: 'DELETE' }),
};

export const getWorkerId = () => {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload?.user?.id || null;
  } catch { return null; }
};

export const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);