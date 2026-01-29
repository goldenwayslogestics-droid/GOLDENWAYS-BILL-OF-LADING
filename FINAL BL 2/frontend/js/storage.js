// ============================
// storage.js (FINAL BL 2)
// Server persistence via /api (replaces LocalStorage)
// NOTE: All functions return Promises.
// ============================

(function () {
  function ensureApi() {
    if (!window.API) throw new Error('API not loaded');
  }

  function norm(s) { return String(s || '').trim(); }

  async function upsert(record) {
    ensureApi();
    record = record || {};
    var blNo = norm(record.blNo);

    var payload = {
      form: record.form || {},
      containers: record.containers || [],
      settings: record.settings || {},
      status: record.status || 'saved'
    };

    if (!blNo) {
      // Create new BL (server generates BL No)
      var created = await window.API.post('/bl', payload);
      return { ok: true, blNo: created.blNo, id: created.id };
    }

    await window.API.patch('/bl/by-number/' + encodeURIComponent(blNo), payload);
    return { ok: true, blNo: blNo };
  }

    async function list() {
    ensureApi();
    var res = await window.API.get('/bl?page=1&pageSize=100');
    var items = (res && res.items) ? res.items : [];
    return items.map(function (it) {
      return {
        blNo: it.blNumber,
        status: it.status,
        createdAt: it.createdAt,
        updatedAt: it.updatedAt,
        form: it.form || {},
        settings: it.settings || {},
        containers: (it.containers || []).map(function(c){
          return {
            containerNo: c.containerNo,
            type: c.type,
            sealNo: c.sealNo,
            packages: c.packages,
            grossWeight: c.grossWeight,
            netWeight: c.netWeight,
            cbm: c.cbm
          };
        })
      };
    });
  }

  async function getByNo(blNo) {
    ensureApi();
    blNo = norm(blNo);
    if (!blNo) return null;
    var rec = await window.API.get('/bl/by-number/' + encodeURIComponent(blNo));
    return {
      blNo: rec.blNo,
      form: rec.form || {},
      containers: rec.containers || [],
      settings: rec.settings || {},
      status: rec.status || 'saved',
      createdAt: rec.createdAt,
      updatedAt: rec.updatedAt
    };
  }

  async function removeByNo(blNo) {
    ensureApi();
    blNo = norm(blNo);
    if (!blNo) return;
    await window.API.del('/bl/by-number/' + encodeURIComponent(blNo));
  }

  window.BLStorage = {
    upsertBL: upsert,
    listBL: list,
    getBLByNo: getByNo,
    deleteBLByNo: removeByNo
  };
})();
