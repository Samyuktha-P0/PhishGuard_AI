const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error(
      'Unable to reach the PhishGuard AI backend server. Ensure the backend is running on port 5000.'
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }

  return data;
}

export function signupRequest(payload) {
  return apiRequest('/api/auth/signup', { method: 'POST', body: payload });
}

export function signinRequest(payload) {
  return apiRequest('/api/auth/signin', { method: 'POST', body: payload });
}

export function fetchCurrentUser(token) {
  return apiRequest('/api/auth/me', { token });
}

export function fetchUserScans(token) {
  return apiRequest('/api/scans', { token });
}

export function createUserScan(token, url) {
  return apiRequest('/api/scans', { method: 'POST', token, body: { url } });
}

export function deleteUserScan(token, scanId) {
  return apiRequest(`/api/scans/${scanId}`, { method: 'DELETE', token });
}

export function clearUserScans(token) {
  return apiRequest('/api/scans', { method: 'DELETE', token });
}
