const API_BASE = '/api';

export function getStoredToken() {
  try {
    return localStorage.getItem('hqx_admin_token') || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem('hqx_admin_token', token);
    else localStorage.removeItem('hqx_admin_token');
  } catch {
    // ignore storage errors
  }
}

async function request(path, options = {}) {
  const token = options.token ?? getStoredToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const cmsApi = {
  bootstrap: () => request('/bootstrap.php'),
  login: (email, password) =>
    request('/auth.php?action=login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => request('/auth.php?action=me'),
  logout: () => request('/auth.php?action=logout', { method: 'POST' }),
  changePassword: (current_password, new_password) =>
    request('/auth.php?action=change_password', {
      method: 'POST',
      body: JSON.stringify({ current_password, new_password }),
    }),

  saveSettings: (settings) =>
    request('/admin.php?resource=settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),

  saveHero: (hero) =>
    request('/admin.php?resource=hero', {
      method: 'PUT',
      body: JSON.stringify(hero),
    }),

  saveContent: (content) =>
    request('/admin.php?resource=content', {
      method: 'POST',
      body: JSON.stringify(content),
    }),

  deleteContent: (id) =>
    request(`/admin.php?resource=content&id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  saveIcon: (icon) =>
    request('/admin.php?resource=icon', {
      method: 'POST',
      body: JSON.stringify(icon),
    }),

  deleteIcon: (id) =>
    request(`/admin.php?resource=icon&id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  syncCollection: (collection_key, items) =>
    request('/admin.php?resource=collection', {
      method: 'POST',
      body: JSON.stringify({ collection_key, items }),
    }),

  listMedia: (folder = 'all') =>
    request(`/media.php?folder=${encodeURIComponent(folder)}`),

  uploadMedia: (file, folder = 'general', altText = '') => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);
    fd.append('alt_text', altText);
    return request('/media.php', {
      method: 'POST',
      body: fd,
    });
  },

  deleteMedia: (id) =>
    request(`/media.php?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  submitEnquiry: (enquiry) =>
    request('/enquiries.php', {
      method: 'POST',
      body: JSON.stringify(enquiry),
    }),

  listEnquiries: (status = 'All', q = '') =>
    request(`/enquiries.php?status=${encodeURIComponent(status)}&q=${encodeURIComponent(q)}`),

  updateEnquiry: (payload) =>
    request('/enquiries.php', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteEnquiry: (id) =>
    request(`/enquiries.php?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
};
