// ============================
// excel.js
// Excel import/export (manifest + master + containers)
// ============================

// Embedded Manifest Excel template (base64) so export works without fetching files
  var MANIFEST_TEMPLATE_B64 = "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";
  // ----------------------------
  // Export Manifest (based on provided template)
  // ----------------------------
  function _b64ToUint8Array(b64) {
    var binary = atob(b64);
    var len = binary.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function _excelDateFromIso(iso) {
    // iso: YYYY-MM-DD
    if (!iso) return null;
    var parts = String(iso).split('-');
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (!y || !m || !d) return null;
    // Use UTC to avoid timezone shifts
    var dt = new Date(Date.UTC(y, m - 1, d));
    var epoch = Date.UTC(1899, 11, 30); // Excel epoch (1900 system)
    return (dt.getTime() - epoch) / 86400000;
  }

  function _firstLineName(text) {
    var t = (text || '').trim();
    if (!t) return '';
    // take first non-empty line
    var lines = t.split(/\r?\n/).map(function(l){ return (l || '').trim(); }).filter(function(l){ return l !== ''; });
    if (lines.length === 0) return '';
    // if the first line contains comma-separated info, keep only the first segment
    var first = lines[0];
    var commaIdx = first.indexOf(',');
    if (commaIdx > 0) first = first.slice(0, commaIdx).trim();
    return first;
  }

  function exportManifestExcel() {
    // Helpers
    function getVal(id) {
      var el = document.getElementById(id);
      return el ? (el.value || '').trim() : '';
    }
    function firstNonEmptyLine(text) {
      var lines = String(text || '').split(/\r?\n/).map(function (s) { return s.trim(); });
      for (var i = 0; i < lines.length; i++) if (lines[i]) return lines[i];
      return '';
    }
    function parseNumberMaybe(v) {
      var s = String(v || '').trim();
      if (!s) return '';
      // Keep commas out, allow decimals
      var n = Number(String(s).replace(/,/g, ''));
      return isFinite(n) ? n : s;
    }
    function sanitizeFileName(name) {
      return String(name || '').replace(/[\\\/:*?"<>|]+/g, '_').trim();
    }

    // Main fields
    var blNo = getVal('blNo');
    var vesselVoy = getVal('vessel'); // already "Vessel / Voy"
    var shipper = getVal('shipper');
    var consignee = getVal('consignee');
    var notify = getVal('notify');
    var goodsDesc = getVal('goodsDescription');

    // Agents (per your rules)
    var agentPOL = "GOLDEN WAYS LOGISTICS";
    var agentPOD = firstNonEmptyLine(getVal('agentContact')); // name only (first non-empty line)

    // Ship on Board Date as a real Excel date (formatted mm-dd-yy)
    var shipOnBoardStr = getVal('shipOnBoardDate');
    var shipOnBoardDate = '';
    if (shipOnBoardStr) {
      // Input type="date" returns yyyy-mm-dd; Date() is fine
      shipOnBoardDate = new Date(shipOnBoardStr);
    }

    // Collect containers from form rows
    var containerRows = [];
    var rowsEls = document.querySelectorAll('#containers-form-rows tr');
    rowsEls.forEach(function (tr) {
      function v(name) {
        var inp = tr.querySelector('input[name="' + name + '"]');
        return inp ? (inp.value || '').trim() : '';
      }
      var containerNo = v('containerNo');
      var type = v('type'); // not exported in this manifest format
      var sealNo = v('sealNo');
      var packages = v('packages');
      var grossWeight = v('grossWeight');
      var netWeight = v('netWeight');
      var cbm = v('cbm');

      // Skip fully empty row
      if (!containerNo && !type && !sealNo && !packages && !grossWeight && !netWeight && !cbm) return;

      containerRows.push({
        containerNo: containerNo,
        sealNo: sealNo,
        goodsDesc: goodsDesc,
        cbm: cbm,
        grossWeight: grossWeight,
        netWeight: netWeight,
        packages: packages
      });
    });

    if (containerRows.length === 0) {
      alert('No containers to export.');
      return;
    }

    // Define columns (keep the "hide if all empty" rule)
    var baseColumns = [
      { key: 'idx', title: '#' , always: true },
      { key: 'bl', title: 'BL', always: true },
      { key: 'shipper', title: 'SHIPPER', always: true },
      { key: 'consignee', title: 'CONSIGNEE', always: true },
      { key: 'notify', title: 'NOTIFY PARTY', always: true },
      { key: 'containerNo', title: 'CONTAINERS', always: true },
      { key: 'sealNo', title: 'SEAL NO', always: false },
      { key: 'goodsDesc', title: 'PARTICULARS FURNISHED BY SHIPPER', always: true },
      { key: 'cbm', title: 'CBM', always: false },
      { key: 'grossWeight', title: 'GROSS WEIGHT', always: false },
      { key: 'netWeight', title: 'NET WEIGHT', always: false },
      { key: 'packages', title: 'PACKAGES', always: false }
    ];

    function colHasAnyValue(colKey) {
      for (var i = 0; i < containerRows.length; i++) {
        var v = containerRows[i][colKey];
        if (String(v || '').trim()) return true;
      }
      return false;
    }

    var columns = baseColumns.filter(function (c) {
      return c.always ? true : colHasAnyValue(c.key);
    });

    // Build AOA
    // Rows 1-4: info in B/C (A is blank)
    var aoa = [];
    aoa.push(['', 'VSL /VOYAGE', vesselVoy || '']);
    aoa.push(['', 'AGENT POL', agentPOL]);
    aoa.push(['', 'AGENT POD', agentPOD || '']);
    aoa.push(['', 'Ship on Board Date', shipOnBoardDate || '']);

    // Row 5: headers starting from A
    aoa.push(columns.map(function (c) { return c.title; }));

    // Data rows (one row per container)
    for (var r = 0; r < containerRows.length; r++) {
      var cr = containerRows[r];
      var row = [];
      for (var c = 0; c < columns.length; c++) {
        var key = columns[c].key;
        var val = '';
        if (key === 'idx') val = r + 1;
        else if (key === 'bl') val = blNo || '';
        else if (key === 'shipper') val = shipper || '';
        else if (key === 'consignee') val = consignee || '';
        else if (key === 'notify') val = notify || '';
        else if (key === 'containerNo') val = cr.containerNo || '';
        else if (key === 'sealNo') val = cr.sealNo || '';
        else if (key === 'goodsDesc') val = cr.goodsDesc || '';
        else if (key === 'cbm') val = parseNumberMaybe(cr.cbm);
        else if (key === 'grossWeight') val = parseNumberMaybe(cr.grossWeight);
        else if (key === 'netWeight') val = parseNumberMaybe(cr.netWeight);
        else if (key === 'packages') val = cr.packages || '';
        row.push(val);
      }
      aoa.push(row);
    }

    // Create sheet
    var ws = XLSX.utils.aoa_to_sheet(aoa);

    // Column widths to match the provided example (mapped by title)
    function widthForTitle(title) {
      // Excel-like widths from your sample (approx)
      if (title === '#') return 3.2;
      if (title === 'BL') return 20.3;
      if (title === 'SHIPPER') return 45.8;
      if (title === 'CONSIGNEE') return 59.1;
      if (title === 'NOTIFY PARTY') return 18.7;
      if (title === 'CONTAINERS') return 18.8;
      if (title === 'SEAL NO') return 13.0;
      if (title === 'Goods Description') return 45.8;
      if (title === 'CBM') return 10.8;
      if (title === 'GROSS WEIGHT') return 14.8;
      if (title === 'NET WEIGHT') return 14.8;
      if (title === 'PACKAGES') return 16.8;
      return 18;
    }

    ws['!cols'] = columns.map(function (c) { return { wch: widthForTitle(c.title) }; });

    // Styling (requires xlsx-js-style)
    var thin = { style: "thin" };
    var baseCellStyle = {
      font: { name: "Calibri", sz: 12 },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin }
    };
    var headerCellStyle = {
      font: { name: "Calibri", sz: 12, bold: true },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin }
    };
    // Force numeric/text formats to prevent Excel auto-date rendering
    var intCellStyle = {
      font: { name: "Calibri", sz: 12 },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin },
      numFmt: "0"
    };
    var num2CellStyle = {
      font: { name: "Calibri", sz: 12 },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin },
      numFmt: "0.00"
    };
    var textCellStyle = {
      font: { name: "Calibri", sz: 12 },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin },
      numFmt: "@"
    };
    var dateCellStyle = {
      font: { name: "Calibri", sz: 12 },
      alignment: { horizontal: "center" },
      border: { top: thin, bottom: thin, left: thin, right: thin },
      numFmt: "mm-dd-yy"
    };

    function setStyle(addr, style) {
      var cell = ws[addr];
      if (!cell) return;
      cell.s = style;
    }

    // Apply style to B1:C4 (info area)
    for (var rr = 0; rr < 4; rr++) {
      setStyle(XLSX.utils.encode_cell({ r: rr, c: 1 }), baseCellStyle); // B
      setStyle(XLSX.utils.encode_cell({ r: rr, c: 2 }), baseCellStyle); // C
    }

    // Date format for C4 (row index 3, col 2) - use dedicated style (do NOT use ws.z)
    var c4 = XLSX.utils.encode_cell({ r: 3, c: 2 });
    if (ws[c4]) {
      ws[c4].s = dateCellStyle;
    }

    // Apply styles to table area A5: lastCol/lastRow with per-column formats
    var lastRow = aoa.length - 1; // 0-based
    var lastCol = columns.length - 1;

    // Helper: style by column title
    function styleForTitle(title, isHeaderRow) {
      if (isHeaderRow) return headerCellStyle;
      if (title === "#") return intCellStyle;
      if (title === "CBM" || title === "GROSS WEIGHT" || title === "NET WEIGHT") return num2CellStyle;
      return textCellStyle;
    }

    for (var r0 = 4; r0 <= lastRow; r0++) { // from row 5 (index 4)
      var isHeader = (r0 === 4);
      for (var c0 = 0; c0 <= lastCol; c0++) {
        var addr = XLSX.utils.encode_cell({ r: r0, c: c0 });
        if (!ws[addr]) continue;

        var title = columns[c0].title;
        ws[addr].s = styleForTitle(title, isHeader);

        // Force correct cell types for numeric columns (avoids being treated as dates)
        if (!isHeader && (title === "#" || title === "CBM" || title === "GROSS WEIGHT" || title === "NET WEIGHT")) {
          ws[addr].t = "n";
        } else if (!isHeader) {
          ws[addr].t = "s";
        }
      }
    }

    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    var safeBl = sanitizeFileName(blNo || 'NO_BL');
    XLSX.writeFile(wb, "Manifest_" + safeBl + ".xlsx");
  }

      function exportMasterExcel() {
        // Gather main form data into an object
        var mainData = [{
          "Shipper": document.getElementById('shipper') ? document.getElementById('shipper').value : '',
          "Consignee": document.getElementById('consignee') ? document.getElementById('consignee').value : '',
          "Notify": document.getElementById('notify') ? document.getElementById('notify').value : '',
          "PreCarriage": document.getElementById('preCarriage') ? document.getElementById('preCarriage').value : '',
          "PlaceReceipt": document.getElementById('placeReceipt') ? document.getElementById('placeReceipt').value : '',
          "Vessel": document.getElementById('vessel') ? document.getElementById('vessel').value : '',
          "PortLoading": document.getElementById('portLoading') ? document.getElementById('portLoading').value : '',
          "PortDischarge": document.getElementById('portDischarge') ? document.getElementById('portDischarge').value : '',
          "PlaceDelivery": document.getElementById('placeDelivery') ? document.getElementById('placeDelivery').value : '',
          "BL No": document.getElementById('blNo') ? document.getElementById('blNo').value : '',          "CarrierReceipt": document.getElementById('carriersReceipt') ? document.getElementById('carriersReceipt').value : '',
          "FreightPayableAt": document.getElementById('freightPayableAt') ? document.getElementById('freightPayableAt').value : '',
          "NumOriginal": document.getElementById('numOriginal') ? document.getElementById('numOriginal').value : '',
          "ShipOnBoardDate": document.getElementById('shipOnBoardDate') ? document.getElementById('shipOnBoardDate').value : '',
          "PlaceIssueDate": document.getElementById('placeIssueDate') ? document.getElementById('placeIssueDate').value : '',
          "TotalFreight": document.getElementById('totalFreight') ? document.getElementById('totalFreight').value : '',
          "FreightTerm": document.getElementById('freightTerm') ? document.getElementById('freightTerm').value : '',
          "Movement": document.getElementById('movement') ? document.getElementById('movement').value : '',
          "GoodsDescription": document.getElementById('goodsDescription') ? document.getElementById('goodsDescription').value : '',
          "Remarks": document.getElementById('remarks') ? document.getElementById('remarks').value : '',
          "AgentContact": document.getElementById('agentContact') ? document.getElementById('agentContact').value : '',
          "OnBehalf": document.getElementById('onBehalf') ? document.getElementById('onBehalf').value : ''
        }];
        var wb = XLSX.utils.book_new();
        var wsMain = XLSX.utils.json_to_sheet(mainData, { skipHeader: false });
        XLSX.utils.book_append_sheet(wb, wsMain, "Main Data");
        // Gather containers data
        var contData = [];
        var rows = document.querySelectorAll('#containers-form-rows tr');
        rows.forEach(function (tr) {
          var containerNo = (tr.querySelector('input[name="containerNo"]') || {}).value || '';
          var type = (tr.querySelector('input[name="type"]') || {}).value || '';
          var sealNo = (tr.querySelector('input[name="sealNo"]') || {}).value || '';
          var packages = (tr.querySelector('input[name="packages"]') || {}).value || '';
          var gw = (tr.querySelector('input[name="grossWeight"]') || {}).value || '';
          var nw = (tr.querySelector('input[name="netWeight"]') || {}).value || '';
          var cbm = (tr.querySelector('input[name="cbm"]') || {}).value || '';
          if (
            containerNo.trim() !== '' ||
            type.trim() !== '' ||
            sealNo.trim() !== '' ||
            packages.trim() !== '' ||
            gw.trim() !== '' ||
            nw.trim() !== '' ||
            cbm.trim() !== ''
          ) {
            contData.push({
              "CONTAINER NO": containerNo,
              "TYPE": type,
              "SEAL NO": sealNo,
              "PACKAGES": packages,
              "GR. WEIGHT": gw,
              "NT. WEIGHT": nw,
              "CBM": cbm
            });
          }
        });
        var contHeaders = [
          "CONTAINER NO",
          "TYPE",
          "SEAL NO",
          "PACKAGES",
          "GR. WEIGHT",
          "NT. WEIGHT",
          "CBM"
        ];
        var wsCont;
        if (contData.length === 0) {
          // create sheet with only headers so user can fill containers in Excel
          wsCont = XLSX.utils.aoa_to_sheet([contHeaders]);
        } else {
          wsCont = XLSX.utils.json_to_sheet(contData, {
            header: contHeaders,
            skipHeader: false
          });
        }
        XLSX.utils.book_append_sheet(wb, wsCont, "Containers");
        XLSX.writeFile(wb, "BOL_Data.xlsx");
      }

      function parseExcelDate(value) {
        if (typeof value === 'number') {
          try {
            var dateObj = XLSX.SSF.parse_date_code(value);
            if (dateObj && dateObj.y) {
              var y = dateObj.y;
              var m = String(dateObj.m).padStart(2, '0');
              var d = String(dateObj.d).padStart(2, '0');
              return y + '-' + m + '-' + d;
            }
          } catch (e) {}
        }
        if (typeof value === 'string') {
          var parts = value.match(/(\d{1,4})[\/-](\d{1,2})[\/-](\d{1,4})/);
          if (parts) {
            var p1 = parseInt(parts[1], 10);
            var p2 = parseInt(parts[2], 10);
            var p3 = parseInt(parts[3], 10);
            var y, m, d;
            if (p1 > 31) {
              y = p1; m = p2; d = p3;
            } else if (p3 > 31) {
              y = p3; m = p2; d = p1;
            } else {
              y = p3; m = p1; d = p2;
            }
            m = String(m).padStart(2, '0');
            d = String(d).padStart(2, '0');
            return y + '-' + m + '-' + d;
          }
        }
        return '';
      }

      function setFieldValue(id, value, isDate) {
        var input = document.getElementById(id);
        if (!input) return;
        if (isDate) {
          var iso = parseExcelDate(value);
          input.value = iso || '';
        } else {
          input.value = value || '';
        }
        input.dispatchEvent(new Event('input'));
      }

      
      function importMasterExcel(file) {
        var reader = new FileReader();
        reader.onload = function (e) {
          var data = new Uint8Array(e.target.result);
          var workbook;
          try {
            workbook = XLSX.read(data, { type: 'array' });
          } catch (err) {
            alert('Unable to read Excel file: ' + err.message);
            return;
          }
          var sheets = workbook.SheetNames || [];
          if (!sheets || sheets.length === 0) {
            alert('No sheets found in the Excel file.');
            return;
          }

          function findSheetName(candidates, defaultIndex) {
            if (!sheets || !sheets.length) return null;
            var normalized = (candidates || []).map(function (name) {
              return String(name || '').toLowerCase().replace(/\s+/g, '');
            });
            for (var i = 0; i < sheets.length; i++) {
              var sName = sheets[i];
              var norm = String(sName || '').toLowerCase().replace(/\s+/g, '');
              for (var j = 0; j < normalized.length; j++) {
                if (norm === normalized[j]) {
                  return sName;
                }
              }
            }
            if (typeof defaultIndex === 'number' && sheets[defaultIndex]) {
              return sheets[defaultIndex];
            }
            return sheets[0];
          }

          // -------- Main data sheet ----------
          var mainSheetName = findSheetName(['Main Data','MainData','Main','Data','Sheet1'], 0);
          if (mainSheetName && workbook.Sheets[mainSheetName]) {
            var mainData = XLSX.utils.sheet_to_json(workbook.Sheets[mainSheetName], { defval: '' });
            if (mainData.length > 0) {
              var row = mainData[0];
              function getVal(keys) {
                var val = '';
                for (var i = 0; i < keys.length; i++) {
                  var key = keys[i];
                  for (var col in row) {
                    if (row.hasOwnProperty(col)) {
                      if (String(col).trim().toLowerCase() === String(key).trim().toLowerCase()) {
                        val = row[col];
                        break;
                      }
                    }
                  }
                  if (val !== '' && val != null) break;
                }
                return val;
              }
              setFieldValue('shipper', getVal(['Shipper']));
              setFieldValue('consignee', getVal(['Consignee','Consigned to the order of / Consignee']));
              setFieldValue('notify', getVal(['Notify','Notify Address']));
              setFieldValue('preCarriage', getVal(['PreCarriage','PreCarriageBy','Pre-Carriage By']));
              setFieldValue('placeReceipt', getVal(['PlaceReceipt','Place of Receipt']));
              setFieldValue('vessel', getVal(['Vessel','Ocean Vessel','Ocean Vessel Voy No.']));
              setFieldValue('portLoading', getVal(['PortLoading','Port of Loading']));
              setFieldValue('portDischarge', getVal(['PortDischarge','Port of Discharge']));
              setFieldValue('placeDelivery', getVal(['PlaceDelivery','Place of Delivery']));
              setFieldValue('blNo', getVal(['BL No','B/L No.','Bill of Lading No.']));              setFieldValue('carriersReceipt', getVal(['CarrierReceipt','CarriersReceipt','Carrier\'s Receipt']));
              setFieldValue('freightPayableAt', getVal(['FreightPayableAt','Freight payable at']));
              setFieldValue('numOriginal', getVal(['NumOriginal','Number of Original B/L']));
              setFieldValue('shipOnBoardDate', getVal(['ShipOnBoardDate','Ship on Board Date']), true);
              setFieldValue('placeIssueDate', getVal(['PlaceIssueDate','Place of Issue Date']), true);
              setFieldValue('totalFreight', getVal(['TotalFreight','Total Freight Amount']));
              setFieldValue('freightTerm', getVal(['FreightTerm','Freight Term']));
              setFieldValue('movement', getVal(['Movement']));
              setFieldValue('goodsDescription', getVal(['GoodsDescription','Main Cargo Description']));
              setFieldValue('remarks', getVal(['Remarks','Remarks / Additional Info']));
              setFieldValue('agentContact', getVal(['AgentContact','Agent to contact for release of goods']));
              setFieldValue('onBehalf', getVal(['OnBehalf','GOLDEN WAYS LOGISTICS']));
            }
          }

          // -------- Containers sheet ----------
          var contSheetName = findSheetName(['Containers','Container','ContainersData','Containers Data'], 1);
          if (contSheetName && workbook.Sheets[contSheetName]) {
            var contWS = workbook.Sheets[contSheetName];
            // Read data rows (objects keyed by header row)
            var contData = XLSX.utils.sheet_to_json(contWS, { defval: '' });

            // Detect whether NET WEIGHT / CBM columns exist in the imported file (header-based),
            // and whether they contain any non-empty values. If missing (or entirely empty),
            // auto-hide these columns in the preview without requiring manual toggles.
            var headerAoa = XLSX.utils.sheet_to_json(contWS, { header: 1, defval: '' });
            var headerRow = (headerAoa && headerAoa.length > 0) ? (headerAoa[0] || []) : [];
            function _normHdr(v){ return String(v || '').toLowerCase().replace(/[^a-z0-9]/g,''); }
            var headerSet = {};
            headerRow.forEach(function(h){ headerSet[_normHdr(h)] = true; });

            // Header presence flags (support common variants)
            var hasNWHeader = !!(headerSet['netweight'] || headerSet['ntweight'] || headerSet['nw']);
            var hasCBMHeader = !!(headerSet['cbm'] || headerSet['totalcbm']);

            var anyNWValue = false;
            var anyCBMValue = false;
            var tbody = document.getElementById('containers-form-rows');
            if (tbody) tbody.innerHTML = '';
            var importedCount = 0;
            contData.forEach(function (rowData) {
              function nkey(k) { return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
              var map = {};
              for (var key in rowData) {
                if (rowData.hasOwnProperty(key)) {
                  map[nkey(key)] = rowData[key];
                }
              }
              var containerNo = map['containerno'] || map['container'] || map['containernumber'] || '';
              var type = map['type'] || '';
              var sealNo = map['sealno'] || map['seal'] || '';
              var packages = map['numberofpackages'] || map['packages'] || map['pkg'] || '';
              var grossWeight = map['grossweight'] || map['grweight'] || map['gw'] || '';
              var netWeight = map['netweight'] || map['ntweight'] || map['nw'] || '';
              var cbm = map['cbm'] || map['totalcbm'] || '';
              if (String(netWeight).trim() !== '') anyNWValue = true;
              if (String(cbm).trim() !== '') anyCBMValue = true;
              if (
                String(containerNo).trim() === '' &&
                String(type).trim() === '' &&
                String(sealNo).trim() === '' &&
                String(packages).trim() === '' &&
                String(grossWeight).trim() === '' &&
                String(netWeight).trim() === '' &&
                String(cbm).trim() === ''
              ) {
                return;
              }
              addContainerRow();
              var tbodyRef = document.getElementById('containers-form-rows');
              var lastRow = tbodyRef ? tbodyRef.lastElementChild : null;
              if (!lastRow) return;
              lastRow.querySelector('input[name="containerNo"]').value = containerNo || '';
              lastRow.querySelector('input[name="type"]').value = type || '';
              lastRow.querySelector('input[name="sealNo"]').value = sealNo || '';
              lastRow.querySelector('input[name="packages"]').value = packages || '';
              lastRow.querySelector('input[name="grossWeight"]').value = grossWeight || '';
              lastRow.querySelector('input[name="netWeight"]').value = netWeight || '';
              lastRow.querySelector('input[name="cbm"]').value = cbm || '';
              importedCount++;
            });
            
            // Auto-hide preview columns if the imported file does NOT contain them (or they are entirely empty)
            function _setColToggle(col, checked){
              var t = document.querySelector('.col-toggle[data-col="' + col + '"]');
              if (t) t.checked = !!checked;
            }
            var showNW = hasNWHeader && anyNWValue;
            var showCBM = hasCBMHeader && anyCBMValue;

            // Only force-hide when missing/empty; do not force-show to respect user's current preference
            if (!showNW) _setColToggle('nw', false);
            if (!showCBM) _setColToggle('cbm', false);

            if (typeof applyColumnVisibility === 'function') {
              applyColumnVisibility();
            }
if (importedCount === 0) {
              addContainerRow();
            }
            if (typeof updateContainersPreview === 'function') {
              updateContainersPreview();
            }
          }
          updateGoodsDescriptionPreview();
        };
        reader.readAsArrayBuffer(file);
      }

// Wire up Excel buttons/inputs
function initExcel() {
  // Export Manifest (template-based)
  var btnExportManifest = document.getElementById('btn-export-manifest');
  if (btnExportManifest) {
    btnExportManifest.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      exportManifestExcel();
    });
  }

  // Master export/import (all data)
  var btnExportMaster = document.getElementById('btn-export-excel');
  var btnImportMaster = document.getElementById('btn-import-excel');
  var masterInput = document.getElementById('masterExcelInput');

  if (btnExportMaster) {
    btnExportMaster.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      exportMasterExcel();
    });
  }

  if (btnImportMaster && masterInput) {
    btnImportMaster.addEventListener('click', function () {
      masterInput.value = '';
      masterInput.click();
    });
    masterInput.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      importMasterExcel(file);
    });
  }

  // Containers template download
  var btnTpl = document.getElementById('btnDownloadContainerTemplate');
  if (btnTpl) {
    btnTpl.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      var templateData = [{
        "CONTAINER NO": "",
        "TYPE": "",
        "SEAL NO": "",
        "PACKAGES": "",
        "GR. WEIGHT": "",
        "NT. WEIGHT": "",
        "CBM": ""
      }];
      var ws = XLSX.utils.json_to_sheet(templateData, { skipHeader: false });
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Containers");
      XLSX.writeFile(wb, "Containers-Template.xlsx");
    });
  }

  // Import Containers from Excel
  var btnImport = document.getElementById('btnImportContainersExcel');
  var excelInput = document.getElementById('containersExcelInput');
  if (btnImport && excelInput) {
    btnImport.addEventListener('click', function () {
      excelInput.value = '';
      excelInput.click();
    });

    excelInput.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }

      var ext = (file.name.split('.').pop() || '').toLowerCase();

      function handleWorkbook(wb) {
        var firstSheetName = wb.SheetNames[0];
        var ws = wb.Sheets[firstSheetName];
        var data = XLSX.utils.sheet_to_json(ws, { defval: '' });

        // Clear current rows
        var tbody = document.getElementById('containers-form-rows');
        if (tbody) tbody.innerHTML = '';

        function normKey(k) {
          return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        }

        var importedCount = 0;

        data.forEach(function (rowObj) {
          var map = {};
          Object.keys(rowObj).forEach(function (k) {
            map[normKey(k)] = rowObj[k];
          });

          var containerNo = map['containerno'] || map['container'] || map['containernumber'] || '';
          var type        = map['type'] || '';
          var sealNo      = map['sealno'] || map['seal'] || '';
          var packages    = map['numberofpackages'] || map['packages'] || map['pkg'] || '';
          var grossWeight = map['grossweight'] || map['grweight'] || map['gw'] || '';
          var netWeight   = map['netweight'] || map['ntweight'] || map['nw'] || '';
          var cbm         = map['cbm'] || map['totalcbm'] || '';

          if (
            String(containerNo).trim() === '' &&
            String(type).trim() === '' &&
            String(sealNo).trim() === '' &&
            String(packages).trim() === '' &&
            String(grossWeight).trim() === '' &&
            String(netWeight).trim() === '' &&
            String(cbm).trim() === ''
          ) {
            return;
          }

          addContainerRow();
          var lastRow = tbody.lastElementChild;
          if (!lastRow) return;

          lastRow.querySelector('input[name="containerNo"]').value = containerNo;
          lastRow.querySelector('input[name="type"]').value = type;
          lastRow.querySelector('input[name="sealNo"]').value = sealNo;
          lastRow.querySelector('input[name="packages"]').value = packages;
          lastRow.querySelector('input[name="grossWeight"]').value = grossWeight;
          lastRow.querySelector('input[name="netWeight"]').value = netWeight;
          lastRow.querySelector('input[name="cbm"]').value = cbm;

          importedCount++;
        });

        if (importedCount === 0) addContainerRow();
        if (typeof updateContainersPreview === 'function') updateContainersPreview();
      }

      if (ext === 'csv') {
        var reader = new FileReader();
        reader.onload = function (evt) {
          var text = evt.target.result;
          var wb = XLSX.read(text, { type: 'string' });
          handleWorkbook(wb);
        };
        reader.readAsText(file);
      } else {
        var reader2 = new FileReader();
        reader2.onload = function (evt) {
          var dataArr = evt.target.result;
          var wb = XLSX.read(dataArr, { type: 'array' });
          handleWorkbook(wb);
        };
        reader2.readAsArrayBuffer(file);
      }
    });
  }
}
      function exportMasterExcel() {
        // Gather main form data into an object
        var mainData = [{
          "Shipper": document.getElementById('shipper') ? document.getElementById('shipper').value : '',
          "Consignee": document.getElementById('consignee') ? document.getElementById('consignee').value : '',
          "Notify": document.getElementById('notify') ? document.getElementById('notify').value : '',
          "PreCarriage": document.getElementById('preCarriage') ? document.getElementById('preCarriage').value : '',
          "PlaceReceipt": document.getElementById('placeReceipt') ? document.getElementById('placeReceipt').value : '',
          "Vessel": document.getElementById('vessel') ? document.getElementById('vessel').value : '',
          "PortLoading": document.getElementById('portLoading') ? document.getElementById('portLoading').value : '',
          "PortDischarge": document.getElementById('portDischarge') ? document.getElementById('portDischarge').value : '',
          "PlaceDelivery": document.getElementById('placeDelivery') ? document.getElementById('placeDelivery').value : '',
          "BL No": document.getElementById('blNo') ? document.getElementById('blNo').value : '',          "CarrierReceipt": document.getElementById('carriersReceipt') ? document.getElementById('carriersReceipt').value : '',
          "FreightPayableAt": document.getElementById('freightPayableAt') ? document.getElementById('freightPayableAt').value : '',
          "NumOriginal": document.getElementById('numOriginal') ? document.getElementById('numOriginal').value : '',
          "ShipOnBoardDate": document.getElementById('shipOnBoardDate') ? document.getElementById('shipOnBoardDate').value : '',
          "PlaceIssueDate": document.getElementById('placeIssueDate') ? document.getElementById('placeIssueDate').value : '',
          "TotalFreight": document.getElementById('totalFreight') ? document.getElementById('totalFreight').value : '',
          "FreightTerm": document.getElementById('freightTerm') ? document.getElementById('freightTerm').value : '',
          "Movement": document.getElementById('movement') ? document.getElementById('movement').value : '',
          "GoodsDescription": document.getElementById('goodsDescription') ? document.getElementById('goodsDescription').value : '',
          "Remarks": document.getElementById('remarks') ? document.getElementById('remarks').value : '',
          "AgentContact": document.getElementById('agentContact') ? document.getElementById('agentContact').value : '',
          "OnBehalf": document.getElementById('onBehalf') ? document.getElementById('onBehalf').value : ''
        }];
        var wb = XLSX.utils.book_new();
        var wsMain = XLSX.utils.json_to_sheet(mainData, { skipHeader: false });
        XLSX.utils.book_append_sheet(wb, wsMain, "Main Data");
        // Gather containers data
        var contData = [];
        var rows = document.querySelectorAll('#containers-form-rows tr');
        rows.forEach(function (tr) {
          var containerNo = (tr.querySelector('input[name="containerNo"]') || {}).value || '';
          var type = (tr.querySelector('input[name="type"]') || {}).value || '';
          var sealNo = (tr.querySelector('input[name="sealNo"]') || {}).value || '';
          var packages = (tr.querySelector('input[name="packages"]') || {}).value || '';
          var gw = (tr.querySelector('input[name="grossWeight"]') || {}).value || '';
          var nw = (tr.querySelector('input[name="netWeight"]') || {}).value || '';
          var cbm = (tr.querySelector('input[name="cbm"]') || {}).value || '';
          if (
            containerNo.trim() !== '' ||
            type.trim() !== '' ||
            sealNo.trim() !== '' ||
            packages.trim() !== '' ||
            gw.trim() !== '' ||
            nw.trim() !== '' ||
            cbm.trim() !== ''
          ) {
            contData.push({
              "CONTAINER NO": containerNo,
              "TYPE": type,
              "SEAL NO": sealNo,
              "PACKAGES": packages,
              "GR. WEIGHT": gw,
              "NT. WEIGHT": nw,
              "CBM": cbm
            });
          }
        });
        var contHeaders = [
          "CONTAINER NO",
          "TYPE",
          "SEAL NO",
          "PACKAGES",
          "GR. WEIGHT",
          "NT. WEIGHT",
          "CBM"
        ];
        var wsCont;
        if (contData.length === 0) {
          // create sheet with only headers so user can fill containers in Excel
          wsCont = XLSX.utils.aoa_to_sheet([contHeaders]);
        } else {
          wsCont = XLSX.utils.json_to_sheet(contData, {
            header: contHeaders,
            skipHeader: false
          });
        }
        XLSX.utils.book_append_sheet(wb, wsCont, "Containers");
        XLSX.writeFile(wb, "BOL_Data.xlsx");
      }

      function parseExcelDate(value) {
        if (typeof value === 'number') {
          try {
            var dateObj = XLSX.SSF.parse_date_code(value);
            if (dateObj && dateObj.y) {
              var y = dateObj.y;
              var m = String(dateObj.m).padStart(2, '0');
              var d = String(dateObj.d).padStart(2, '0');
              return y + '-' + m + '-' + d;
            }
          } catch (e) {}
        }
        if (typeof value === 'string') {
          var parts = value.match(/(\d{1,4})[\/-](\d{1,2})[\/-](\d{1,4})/);
          if (parts) {
            var p1 = parseInt(parts[1], 10);
            var p2 = parseInt(parts[2], 10);
            var p3 = parseInt(parts[3], 10);
            var y, m, d;
            if (p1 > 31) {
              y = p1; m = p2; d = p3;
            } else if (p3 > 31) {
              y = p3; m = p2; d = p1;
            } else {
              y = p3; m = p1; d = p2;
            }
            m = String(m).padStart(2, '0');
            d = String(d).padStart(2, '0');
            return y + '-' + m + '-' + d;
          }
        }
        return '';
      }

      function setFieldValue(id, value, isDate) {
        var input = document.getElementById(id);
        if (!input) return;
        if (isDate) {
          var iso = parseExcelDate(value);
          input.value = iso || '';
        } else {
          input.value = value || '';
        }
        input.dispatchEvent(new Event('input'));
      }

      
      function importMasterExcel(file) {
        var reader = new FileReader();
        reader.onload = function (e) {
          var data = new Uint8Array(e.target.result);
          var workbook;
          try {
            workbook = XLSX.read(data, { type: 'array' });
          } catch (err) {
            alert('Unable to read Excel file: ' + err.message);
            return;
          }
          var sheets = workbook.SheetNames || [];
          if (!sheets || sheets.length === 0) {
            alert('No sheets found in the Excel file.');
            return;
          }

          function findSheetName(candidates, defaultIndex) {
            if (!sheets || !sheets.length) return null;
            var normalized = (candidates || []).map(function (name) {
              return String(name || '').toLowerCase().replace(/\s+/g, '');
            });
            for (var i = 0; i < sheets.length; i++) {
              var sName = sheets[i];
              var norm = String(sName || '').toLowerCase().replace(/\s+/g, '');
              for (var j = 0; j < normalized.length; j++) {
                if (norm === normalized[j]) {
                  return sName;
                }
              }
            }
            if (typeof defaultIndex === 'number' && sheets[defaultIndex]) {
              return sheets[defaultIndex];
            }
            return sheets[0];
          }

          // -------- Main data sheet ----------
          var mainSheetName = findSheetName(['Main Data','MainData','Main','Data','Sheet1'], 0);
          if (mainSheetName && workbook.Sheets[mainSheetName]) {
            var mainData = XLSX.utils.sheet_to_json(workbook.Sheets[mainSheetName], { defval: '' });
            if (mainData.length > 0) {
              var row = mainData[0];
              function getVal(keys) {
                var val = '';
                for (var i = 0; i < keys.length; i++) {
                  var key = keys[i];
                  for (var col in row) {
                    if (row.hasOwnProperty(col)) {
                      if (String(col).trim().toLowerCase() === String(key).trim().toLowerCase()) {
                        val = row[col];
                        break;
                      }
                    }
                  }
                  if (val !== '' && val != null) break;
                }
                return val;
              }
              setFieldValue('shipper', getVal(['Shipper']));
              setFieldValue('consignee', getVal(['Consignee','Consigned to the order of / Consignee']));
              setFieldValue('notify', getVal(['Notify','Notify Address']));
              setFieldValue('preCarriage', getVal(['PreCarriage','PreCarriageBy','Pre-Carriage By']));
              setFieldValue('placeReceipt', getVal(['PlaceReceipt','Place of Receipt']));
              setFieldValue('vessel', getVal(['Vessel','Ocean Vessel','Ocean Vessel Voy No.']));
              setFieldValue('portLoading', getVal(['PortLoading','Port of Loading']));
              setFieldValue('portDischarge', getVal(['PortDischarge','Port of Discharge']));
              setFieldValue('placeDelivery', getVal(['PlaceDelivery','Place of Delivery']));
              setFieldValue('blNo', getVal(['BL No','B/L No.','Bill of Lading No.']));              setFieldValue('carriersReceipt', getVal(['CarrierReceipt','CarriersReceipt','Carrier\'s Receipt']));
              setFieldValue('freightPayableAt', getVal(['FreightPayableAt','Freight payable at']));
              setFieldValue('numOriginal', getVal(['NumOriginal','Number of Original B/L']));
              setFieldValue('shipOnBoardDate', getVal(['ShipOnBoardDate','Ship on Board Date']), true);
              setFieldValue('placeIssueDate', getVal(['PlaceIssueDate','Place of Issue Date']), true);
              setFieldValue('totalFreight', getVal(['TotalFreight','Total Freight Amount']));
              setFieldValue('freightTerm', getVal(['FreightTerm','Freight Term']));
              setFieldValue('movement', getVal(['Movement']));
              setFieldValue('goodsDescription', getVal(['GoodsDescription','Main Cargo Description']));
              setFieldValue('remarks', getVal(['Remarks','Remarks / Additional Info']));
              setFieldValue('agentContact', getVal(['AgentContact','Agent to contact for release of goods']));
              setFieldValue('onBehalf', getVal(['OnBehalf','GOLDEN WAYS LOGISTICS']));
            }
          }

          // -------- Containers sheet ----------
          var contSheetName = findSheetName(['Containers','Container','ContainersData','Containers Data'], 1);
          if (contSheetName && workbook.Sheets[contSheetName]) {
            var contWS = workbook.Sheets[contSheetName];
            // Read data rows (objects keyed by header row)
            var contData = XLSX.utils.sheet_to_json(contWS, { defval: '' });

            // Detect whether NET WEIGHT / CBM columns exist in the imported file (header-based),
            // and whether they contain any non-empty values. If missing (or entirely empty),
            // auto-hide these columns in the preview without requiring manual toggles.
            var headerAoa = XLSX.utils.sheet_to_json(contWS, { header: 1, defval: '' });
            var headerRow = (headerAoa && headerAoa.length > 0) ? (headerAoa[0] || []) : [];
            function _normHdr(v){ return String(v || '').toLowerCase().replace(/[^a-z0-9]/g,''); }
            var headerSet = {};
            headerRow.forEach(function(h){ headerSet[_normHdr(h)] = true; });

            // Header presence flags (support common variants)
            var hasNWHeader = !!(headerSet['netweight'] || headerSet['ntweight'] || headerSet['nw']);
            var hasCBMHeader = !!(headerSet['cbm'] || headerSet['totalcbm']);

            var anyNWValue = false;
            var anyCBMValue = false;
            var tbody = document.getElementById('containers-form-rows');
            if (tbody) tbody.innerHTML = '';
            var importedCount = 0;
            contData.forEach(function (rowData) {
              function nkey(k) { return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
              var map = {};
              for (var key in rowData) {
                if (rowData.hasOwnProperty(key)) {
                  map[nkey(key)] = rowData[key];
                }
              }
              var containerNo = map['containerno'] || map['container'] || map['containernumber'] || '';
              var type = map['type'] || '';
              var sealNo = map['sealno'] || map['seal'] || '';
              var packages = map['numberofpackages'] || map['packages'] || map['pkg'] || '';
              var grossWeight = map['grossweight'] || map['grweight'] || map['gw'] || '';
              var netWeight = map['netweight'] || map['ntweight'] || map['nw'] || '';
              var cbm = map['cbm'] || map['totalcbm'] || '';
              if (String(netWeight).trim() !== '') anyNWValue = true;
              if (String(cbm).trim() !== '') anyCBMValue = true;
              if (
                String(containerNo).trim() === '' &&
                String(type).trim() === '' &&
                String(sealNo).trim() === '' &&
                String(packages).trim() === '' &&
                String(grossWeight).trim() === '' &&
                String(netWeight).trim() === '' &&
                String(cbm).trim() === ''
              ) {
                return;
              }
              addContainerRow();
              var tbodyRef = document.getElementById('containers-form-rows');
              var lastRow = tbodyRef ? tbodyRef.lastElementChild : null;
              if (!lastRow) return;
              lastRow.querySelector('input[name="containerNo"]').value = containerNo || '';
              lastRow.querySelector('input[name="type"]').value = type || '';
              lastRow.querySelector('input[name="sealNo"]').value = sealNo || '';
              lastRow.querySelector('input[name="packages"]').value = packages || '';
              lastRow.querySelector('input[name="grossWeight"]').value = grossWeight || '';
              lastRow.querySelector('input[name="netWeight"]').value = netWeight || '';
              lastRow.querySelector('input[name="cbm"]').value = cbm || '';
              importedCount++;
            });
            
            // Auto-hide preview columns if the imported file does NOT contain them (or they are entirely empty)
            function _setColToggle(col, checked){
              var t = document.querySelector('.col-toggle[data-col="' + col + '"]');
              if (t) t.checked = !!checked;
            }
            var showNW = hasNWHeader && anyNWValue;
            var showCBM = hasCBMHeader && anyCBMValue;

            // Only force-hide when missing/empty; do not force-show to respect user's current preference
            if (!showNW) _setColToggle('nw', false);
            if (!showCBM) _setColToggle('cbm', false);

            if (typeof applyColumnVisibility === 'function') {
              applyColumnVisibility();
            }
if (importedCount === 0) {
              addContainerRow();
            }
            if (typeof updateContainersPreview === 'function') {
              updateContainersPreview();
            }
          }
          updateGoodsDescriptionPreview();
        };
        reader.readAsArrayBuffer(file);
      }

// ============================
// Wiring / UI hooks
// ============================
function initExcel() {
  // Download Containers template
  var btnTpl = document.getElementById('btnDownloadContainerTemplate');
  if (btnTpl) {
    btnTpl.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      var templateData = [{
        "CONTAINER NO": "",
        "TYPE": "",
        "SEAL NO": "",
        "PACKAGES": "",
        "GR. WEIGHT": "",
        "NT. WEIGHT": "",
        "CBM": ""
      }];
      var ws = XLSX.utils.json_to_sheet(templateData, { skipHeader: false });
      var wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Containers");
      XLSX.writeFile(wb, "Containers-Template.xlsx");
    });
  }

  // Import Containers from Excel
  var btnImport = document.getElementById('btnImportContainersExcel');
  var excelInput = document.getElementById('containersExcelInput');
  if (btnImport && excelInput) {
    btnImport.addEventListener('click', function () {
      excelInput.value = '';
      excelInput.click();
    });

    excelInput.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }

      var ext = (file.name.split('.').pop() || '').toLowerCase();

      function normKey(k) {
        return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      }

      function handleWorkbook(wb) {
        var firstSheetName = wb.SheetNames[0];
        var ws = wb.Sheets[firstSheetName];
        var data = XLSX.utils.sheet_to_json(ws, { defval: '' });

        var tbody = document.getElementById('containers-form-rows');
        if (tbody) tbody.innerHTML = '';

        var importedCount = 0;

        data.forEach(function (rowObj) {
          var map = {};
          Object.keys(rowObj).forEach(function (k) {
            map[normKey(k)] = rowObj[k];
          });

          var containerNo = map['containerno'] || map['container'] || map['containernumber'] || '';
          var type        = map['type'] || '';
          var sealNo      = map['sealno'] || map['seal'] || '';
          var packages    = map['numberofpackages'] || map['packages'] || map['pkg'] || '';
          var grossWeight = map['grossweight'] || map['grweight'] || map['gw'] || '';
          var netWeight   = map['netweight'] || map['ntweight'] || map['nw'] || '';
          var cbm         = map['cbm'] || map['totalcbm'] || '';

          if (
            String(containerNo).trim() === '' &&
            String(type).trim() === '' &&
            String(sealNo).trim() === '' &&
            String(packages).trim() === '' &&
            String(grossWeight).trim() === '' &&
            String(netWeight).trim() === '' &&
            String(cbm).trim() === ''
          ) {
            return;
          }

          if (typeof addContainerRow === 'function') addContainerRow();
          var lastRow = tbody ? tbody.lastElementChild : null;
          if (!lastRow) return;

          lastRow.querySelector('input[name="containerNo"]').value = containerNo;
          lastRow.querySelector('input[name="type"]').value = type;
          lastRow.querySelector('input[name="sealNo"]').value = sealNo;
          lastRow.querySelector('input[name="packages"]').value = packages;
          lastRow.querySelector('input[name="grossWeight"]').value = grossWeight;
          lastRow.querySelector('input[name="netWeight"]').value = netWeight;
          lastRow.querySelector('input[name="cbm"]').value = cbm;

          importedCount++;
        });

        if (importedCount === 0 && typeof addContainerRow === 'function') {
          addContainerRow();
        }

        if (typeof updateContainersPreview === 'function') updateContainersPreview();
      }

      if (ext === 'csv') {
        var reader = new FileReader();
        reader.onload = function (evt) {
          var text = evt.target.result;
          var wb = XLSX.read(text, { type: 'string' });
          handleWorkbook(wb);
        };
        reader.readAsText(file);
      } else {
        var reader2 = new FileReader();
        reader2.onload = function (evt) {
          var dataArr = evt.target.result;
          var wb = XLSX.read(dataArr, { type: 'array' });
          handleWorkbook(wb);
        };
        reader2.readAsArrayBuffer(file);
      }
    });
  }

  // Export Manifest (template-based)
  var btnExportManifest = document.getElementById('btn-export-manifest');
  if (btnExportManifest) {
    btnExportManifest.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      exportManifestExcel();
    });
  }

  // Master Export/Import
  var btnExportMaster = document.getElementById('btn-export-excel');
  var btnImportMaster = document.getElementById('btn-import-excel');
  var masterInput = document.getElementById('masterExcelInput');

  if (btnExportMaster) {
    btnExportMaster.addEventListener('click', function () {
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      exportMasterExcel();
    });
  }

  if (btnImportMaster && masterInput) {
    btnImportMaster.addEventListener('click', function () {
      masterInput.value = '';
      masterInput.click();
    });

    masterInput.addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      if (typeof XLSX === 'undefined') {
        alert('Excel library not loaded. Please check your internet connection.');
        return;
      }
      importMasterExcel(file);

      // refresh derived previews
      if (typeof updateGoodsDescriptionPreview === 'function') updateGoodsDescriptionPreview();
      if (typeof updateContainersPreview === 'function') updateContainersPreview();
    });
  }
}
