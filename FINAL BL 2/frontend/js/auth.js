// ============================
// auth.js
// Login helpers + route guard
// ============================

(function () {
  function isLoggedIn() {
    return !!(window.API && window.API.getToken && window.API.getToken());
  }

  async function login(email, password) {
    if (!window.API) throw new Error('API not loaded');
    var res = await window.API.post('/auth/login', { email: email, password: password });
    if (res && res.token) {
      window.API.setToken(res.token);
      return res;
    }
    throw new Error('Login failed');
  }

  function logout() {
    if (window.API && window.API.setToken) window.API.setToken('');
  }

  function requireAuth() {
    if (isLoggedIn()) return true;
    // Redirect to login
    var next = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.href = 'login.html?next=' + next;
    return false;
  }

  window.BLAuth = {
    isLoggedIn: isLoggedIn,
    login: login,
    logout: logout,
    requireAuth: requireAuth
  };
})();
