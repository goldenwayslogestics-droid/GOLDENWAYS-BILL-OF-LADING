// ============================
  // Print Validations
  // ============================
  function clearPrintValidation() {
    document.querySelectorAll('.gw-invalid').forEach(el => el.classList.remove('gw-invalid'));
    document.querySelectorAll('.gw-field-error').forEach(el => el.remove());
  }

  function setFieldError(fieldId, message) {
    const el = document.getElementById(fieldId);
    if (!el) return null;

    el.classList.add('gw-invalid');

    // remove existing message right after the element (if any)
    const next = el.nextElementSibling;
    if (next && next.classList && next.classList.contains('gw-field-error')) {
      next.remove();
    }

    const msg = document.createElement('div');
    msg.className = 'gw-field-error';
    msg.textContent = message;

    // place message after the input/textarea
    el.insertAdjacentElement('afterend', msg);
    return el;

  }

  function setElementError(el, message) {
    if (!el) return null;
    el.classList.add('gw-invalid');

    // remove existing message right after the element (if any)
    const next = el.nextElementSibling;
    if (next && next.classList && next.classList.contains('gw-field-error')) {
      next.remove();
    }

    const msg = document.createElement('div');
    msg.className = 'gw-field-error';
    msg.textContent = message;

    el.insertAdjacentElement('afterend', msg);
    return el;
  }

  function validateBeforePrintBL() {
    clearPrintValidation();

    let firstInvalid = null;
    let isValid = true;

    const requiredFields = [
      { id: 'blNo', label: 'BL No.' },
      { id: 'portLoading', label: 'Port of Loading' },
      { id: 'portDischarge', label: 'Port of Discharge' },
      { id: 'shipper', label: 'Shipper' },
      { id: 'consignee', label: 'Consigned to the order of' },
      { id: 'notify', label: 'Notify Address' },
      { id: 'freightTerm', label: 'Freight Term (Prepaid / Collect)' },
      { id: 'vessel', label: 'Ocean Vessel / Voy No.' }
    ];

    requiredFields.forEach(f => {
      const el = document.getElementById(f.id);
      const val = (el ? el.value : '').trim();
      if (!val) {
        const bad = setFieldError(f.id, `${f.label} is required.`);
        if (!firstInvalid && bad) firstInvalid = bad;
        isValid = false;
      }
    });

    // Business rule: POL and POD cannot be the same (case-insensitive)
    const pol = (document.getElementById('portLoading')?.value || '').trim();
    const pod = (document.getElementById('portDischarge')?.value || '').trim();
    if (pol && pod && pol.toLowerCase() === pod.toLowerCase()) {
      const msg = `Port of Loading and Port of Discharge can't be the same.`;
      const bad1 = setFieldError('portLoading', msg);
      setFieldError('portDischarge', msg);
      if (!firstInvalid && bad1) firstInvalid = bad1;
      isValid = false;
    }

    // Containers validation: Container No. and Seal No. are required and must be unique (no duplicates)
    const rows = Array.from(document.querySelectorAll('#containers-form-rows tr'));
    const seenContainer = new Map(); // value(lower) -> { el, rowNum }
    const seenSeal = new Map();      // value(lower) -> { el, rowNum }

    rows.forEach((tr, idx) => {
      const rowNum = idx + 1;
      const cEl = tr.querySelector('input[name="containerNo"]');
      const sEl = tr.querySelector('input[name="sealNo"]');

      // If row has any input value, consider it an active row
      const anyVal = Array.from(tr.querySelectorAll('input')).some(inp => (inp.value || '').trim() !== '');
      if (!anyVal) return;

      const cVal = (cEl?.value || '').trim();
      const sVal = (sEl?.value || '').trim();

      if (!cVal) {
        const bad = setElementError(cEl, `CONTAINER NO is required (row ${rowNum}).`);
        if (!firstInvalid && bad) firstInvalid = bad;
        isValid = false;
      }
      if (!sVal) {
        const bad = setElementError(sEl, `SEAL NO is required (row ${rowNum}).`);
        if (!firstInvalid && bad) firstInvalid = bad;
        isValid = false;
      }

      // Uniqueness (duplicates) - case-insensitive
      if (cVal) {
        const key = cVal.toLowerCase();
        if (seenContainer.has(key)) {
          const first = seenContainer.get(key);
          const badFirst = setElementError(first.el, `CONTAINER NO is duplicated (also in row ${rowNum}).`);
          const badNow = setElementError(cEl, `CONTAINER NO is duplicated (already used in row ${first.rowNum}).`);
          if (!firstInvalid) firstInvalid = badFirst || badNow;
          isValid = false;
        } else {
          seenContainer.set(key, { el: cEl, rowNum });
        }
      }
      if (sVal) {
        const key = sVal.toLowerCase();
        if (seenSeal.has(key)) {
          const first = seenSeal.get(key);
          const badFirst = setElementError(first.el, `SEAL NO is duplicated (also in row ${rowNum}).`);
          const badNow = setElementError(sEl, `SEAL NO is duplicated (already used in row ${first.rowNum}).`);
          if (!firstInvalid) firstInvalid = badFirst || badNow;
          isValid = false;
        } else {
          seenSeal.set(key, { el: sEl, rowNum });
        }
      }
    });



    if (!isValid && firstInvalid) {
      try { firstInvalid.focus(); } catch(e) {}
      try { firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(e) {}
    }

    return isValid;
  }
