// ============================
// dashboard.js (FINAL BL 2)
// Render/search/open/delete B/L records from server
// ============================

(function () {
  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtIso(iso) {
    if (!iso) return '';
    return String(iso).replace('T', ' ').replace('Z', '').split('.')[0];
  }

  function summarizeContainers(r) {
    var cr = (r && r.form && r.form.carriersReceipt) ? String(r.form.carriersReceipt).trim() : '';
    if (cr) return cr;

    var list = Array.isArray(r && r.containers) ? r.containers : [];
    if (list.length === 0) return '0';
    var counts = {};
    list.forEach(function (c) {
      var t = String((c && c.type) || '').trim();
      if (!t) t = 'N/A';
      counts[t] = (counts[t] || 0) + 1;
    });
    var parts = Object.keys(counts).map(function (t) { return counts[t] + '×' + t; });
    return parts.join(' + ');
  }

  function statusInfo(r) {
    var wm = (r && r.settings && r.settings.watermark) ? String(r.settings.watermark).trim() : '';
    if (!wm) return { text: '—', cls: 'st-none' };

    var key = wm.toLowerCase();
    if (key.indexOf('original') >= 0) return { text: wm, cls: 'st-original' };
    if (key.indexOf('copy') >= 0) return { text: wm, cls: 'st-copy' };
    if (key.indexOf('draft') >= 0) return { text: wm, cls: 'st-draft' };
    if (key.indexOf('telex') >= 0 || key.indexOf('surrender') >= 0) return { text: wm, cls: 'st-info' };
    return { text: wm, cls: 'st-info' };
  }

  function render(list) {
    var tbody = document.querySelector('#blTable tbody');
    tbody.innerHTML = '';

    if (!list || list.length === 0) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="8" class="empty">No saved B/L yet. Go back and press Print to save.</td>';
      tbody.appendChild(tr);
      return;
    }

    list.forEach(function (r) {
      var tr = document.createElement('tr');

      var pol = (r.form && r.form.portLoading) ? r.form.portLoading : '';
      var pod = (r.form && r.form.portDischarge) ? r.form.portDischarge : '';

      var st = statusInfo(r);

      tr.innerHTML = ''
        + '<td><strong>' + esc(r.blNo) + '</strong></td>'
        + '<td>' + esc(fmtIso(r.updatedAt)) + '</td>'
        + '<td>' + esc((r.form && r.form.shipper) ? r.form.shipper : '').slice(0, 120) + '</td>'
        + '<td>' + esc((r.form && r.form.consignee) ? r.form.consignee : '').slice(0, 120) + '</td>'
        + '<td>' + esc(pol) + ' → ' + esc(pod) + '</td>'
        + '<td><span class="badge">' + esc(summarizeContainers(r)) + '</span></td>'
        + '<td><span class="status-badge ' + st.cls + '">' + esc(st.text) + '</span></td>'
        + '<td>'
          + '<div class="actions">'
            + '<a class="btn btn-open" href="index.html?blNo=' + encodeURIComponent(r.blNo) + '">Open</a>'
            + '<a class="btn btn-info" href="index.html?blNo=' + encodeURIComponent(r.blNo) + '&do=manifest">Export Manifest</a>'
            + '<button type="button" class="btn btn-danger" data-del="' + esc(r.blNo) + '">Delete</button>'
          + '</div>'
        + '</td>';

      tbody.appendChild(tr);
    });

    tbody.querySelectorAll('button[data-del]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var blNo = btn.getAttribute('data-del');
        if (!confirm('Delete BL ' + blNo + '?')) return;

        try {
          if (window.BLStorage && typeof window.BLStorage.deleteBLByNo === 'function') {
            await window.BLStorage.deleteBLByNo(blNo);
            await boot();
          }
        } catch (e) {
          alert('Delete failed: ' + (e && e.message ? e.message : 'Unknown error'));
        }
      });
    });
  }

  async function boot() {
    var list = [];
    try {
      list = (window.BLStorage && typeof window.BLStorage.listBL === 'function')
        ? await window.BLStorage.listBL()
        : [];
    } catch (e) {
      alert('Failed to load records. Please login again.');
      if (window.BLAuth) window.BLAuth.logout();
      if (window.BLAuth && window.BLAuth.requireAuth) window.BLAuth.requireAuth();
      return;
    }

    var q = String((document.getElementById('q') && document.getElementById('q').value) || '').toLowerCase().trim();
    if (q) {
      list = list.filter(function (r) {
        var bl = String(r.blNo || '').toLowerCase();
        var ship = String((r.form && r.form.shipper) || '').toLowerCase();
        var cons = String((r.form && r.form.consignee) || '').toLowerCase();
        return bl.indexOf(q) >= 0 || ship.indexOf(q) >= 0 || cons.indexOf(q) >= 0;
      });
    }

    render(list);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.BLAuth && typeof window.BLAuth.requireAuth === 'function') {
      if (!window.BLAuth.requireAuth()) return;
    }

    var q = document.getElementById('q');
    if (q) q.addEventListener('input', function () { boot(); });

    var btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
      btnLogout.addEventListener('click', function () {
        if (window.BLAuth) window.BLAuth.logout();
        window.location.href = 'login.html';
      });
    }

    boot();
  });
})();
