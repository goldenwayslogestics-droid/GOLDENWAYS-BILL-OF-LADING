// ============================
// api.js
// Minimal API helper for FINAL BL 2
// ============================

(function () {
  var BASE = (window.API_BASE || '').trim();
  if (!BASE) BASE = '/api';

  function getToken() {
    try { return localStorage.getItem('auth_token') || ''; } catch (e) { return ''; }
  }

  function setToken(t) {
    try {
      if (!t) localStorage.removeItem('auth_token');
      else localStorage.setItem('auth_token', t);
    } catch (e) {}
  }

  async function request(method, path, body) {
    var headers = { 'Content-Type': 'application/json' };
    var token = getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;

    var res = await fetch(BASE + path, {
      method: method,
      headers: headers,
      body: body ? JSON.stringify(body) : undefined
    });

    // Auto-logout on 401
    if (res.status === 401) {
      setToken('');
    }

    var text = await res.text();
    var json = null;
    try { json = text ? JSON.parse(text) : null; } catch (e) {}

    if (!res.ok) {
      var msg = (json && (json.error || json.message)) ? (json.error || json.message) : ('HTTP ' + res.status);
      var err = new Error(msg);
      err.status = res.status;
      err.body = json;
      throw err;
    }

    return json;
  }

  window.API = {
    base: BASE,
    getToken: getToken,
    setToken: setToken,
    get: function (path) { return request('GET', path); },
    post: function (path, body) { return request('POST', path, body); },
    patch: function (path, body) { return request('PATCH', path, body); },
    del: function (path) { return request('DELETE', path); }
  };
})();
