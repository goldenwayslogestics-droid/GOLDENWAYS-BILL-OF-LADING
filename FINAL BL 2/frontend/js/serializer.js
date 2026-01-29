// ============================
// serializer.js
// Collect/apply B/L form + containers + settings
// ============================

(function () {
  function $id(id) { return document.getElementById(id); }

  function getQueryParam(name) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(name);
    } catch (e) {
      // Older browsers fallback
      var m = new RegExp('[?&]' + name + '=([^&]+)').exec(location.search);
      return m ? decodeURIComponent(m[1]) : null;
    }
  }

  function collectFormData() {
    var data = {};
    var fields = document.querySelectorAll('input[id], textarea[id], select[id]');
    fields.forEach(function (el) {
      if (!el || !el.id) return;
      // Skip file inputs
      if (el.type === 'file') return;
      if (el.type === 'checkbox') data[el.id] = !!el.checked;
      else data[el.id] = (el.value == null ? '' : String(el.value));
    });
    return data;
  }

  function collectContainers() {
    var rows = document.querySelectorAll('#containers-form-rows tr');
    var out = [];
    rows.forEach(function (tr) {
      var get = function (name) {
        var el = tr.querySelector('[name="' + name + '"]');
        return el ? String(el.value || '') : '';
      };
      // Based on containers.js addContainerRow() template
      out.push({
        containerNo: get('containerNo'),
        type: get('type'),
        sealNo: get('sealNo'),
        packages: get('packages'),
        grossWeight: get('grossWeight'),
        netWeight: get('netWeight'),
        cbm: get('cbm')
      });
    });
    // remove completely empty trailing rows
    out = out.filter(function (r) {
      return Object.keys(r).some(function (k) { return String(r[k] || '').trim() !== ''; });
    });
    return out;
  }

  function collectSettings() {
    // watermark from preview
    var wmEl = document.querySelector('.bl-watermark');
    var watermark = wmEl ? String(wmEl.textContent || '').trim() : '';

    // logo variant
    var logoVariant = ($id('logoVariant') && $id('logoVariant').value) ? $id('logoVariant').value : '';

    // hidden columns (unchecked toggles)
    var hiddenColumns = [];
    document.querySelectorAll('.col-toggle').forEach(function (chk) {
      var col = chk.getAttribute('data-col') || '';
      if (col && chk.checked === false) hiddenColumns.push(col);
    });

    // font settings (if present as inputs with ids like font-*)
    var fontSettings = {};
    document.querySelectorAll('input[id^="font-"], select[id^="font-"]').forEach(function (el) {
      fontSettings[el.id] = (el.type === 'checkbox') ? !!el.checked : String(el.value || '');
    });

    return { watermark: watermark, logoVariant: logoVariant, hiddenColumns: hiddenColumns, fontSettings: fontSettings };
  }

  function applyFormData(formData) {
    if (!formData) return;
    Object.keys(formData).forEach(function (id) {
      var el = $id(id);
      if (!el) return;
      var val = formData[id];
      if (el.type === 'checkbox') el.checked = !!val;
      else el.value = (val == null ? '' : String(val));

      // trigger bindings
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  function applyContainers(containers) {
    var tbody = $id('containers-form-rows');
    if (!tbody) return;

    // Clear existing rows
    tbody.innerHTML = '';

    var list = Array.isArray(containers) ? containers : [];
    if (list.length === 0) {
      if (typeof addContainerRow === 'function') addContainerRow();
      return;
    }

    list.forEach(function (row) {
      if (typeof addContainerRow === 'function') addContainerRow();
      var tr = tbody.lastElementChild;
      if (!tr) return;

      function set(name, value) {
        var el = tr.querySelector('[name="' + name + '"]');
        if (!el) return;
        el.value = (value == null ? '' : String(value));
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }

      set('containerNo', row.containerNo);
      set('type', row.type);
      set('sealNo', row.sealNo);
      set('packages', row.packages);
      set('grossWeight', row.grossWeight);
      set('netWeight', row.netWeight);
      set('cbm', row.cbm);
    });

    if (typeof updateContainersPreview === 'function') updateContainersPreview();
  }

  function applySettings(settings) {
    settings = settings || {};
    // watermark
    if (typeof setWatermark === 'function') {
      setWatermark(settings.watermark || '');
    }

    // logo
    if ($id('logoVariant') && settings.logoVariant) {
      $id('logoVariant').value = settings.logoVariant;
      if (typeof applyLogoVariant === 'function') applyLogoVariant();
    }

    // column toggles
    if (Array.isArray(settings.hiddenColumns)) {
      document.querySelectorAll('.col-toggle').forEach(function (chk) {
        var col = chk.getAttribute('data-col') || '';
        chk.checked = settings.hiddenColumns.indexOf(col) === -1;
      });
      if (typeof applyColumnVisibility === 'function') applyColumnVisibility();
      if (typeof updateContainersPreview === 'function') updateContainersPreview();
    }

    // font settings
    if (settings.fontSettings) {
      Object.keys(settings.fontSettings).forEach(function (id) {
        var el = $id(id);
        if (!el) return;
        var val = settings.fontSettings[id];
        if (el.type === 'checkbox') el.checked = !!val;
        else el.value = (val == null ? '' : String(val));
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
    }
  }

  function loadFromQueryAsync() {
    var blNo = getQueryParam('blNo');
    if (!blNo) return Promise.resolve(false);
    if (!window.BLStorage || typeof window.BLStorage.getBLByNo !== 'function') return Promise.resolve(false);

    return window.BLStorage.getBLByNo(blNo).then(function (rec) {
      if (!rec) return false;
      applyFormData(rec.form || {});
      applyContainers(rec.containers || []);
      applySettings(rec.settings || {});
      return true;
    }).catch(function () {
      return false;
    });
  }

  // Backward compatible wrapper (non-async callers). Kicks off async load.
  function loadFromQuery() {
    loadFromQueryAsync();
    return false;
  }

  window.BLSerializer = {
    getQueryParam: getQueryParam,
    collectFormData: collectFormData,
    collectContainers: collectContainers,
    collectSettings: collectSettings,
    applyFormData: applyFormData,
    applyContainers: applyContainers,
    applySettings: applySettings,
    loadFromQuery: loadFromQuery,
    loadFromQueryAsync: loadFromQueryAsync
  };
})();
