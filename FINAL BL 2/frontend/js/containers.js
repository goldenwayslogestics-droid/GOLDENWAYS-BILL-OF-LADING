// ============================
// containers.js
// Containers table + preview pagination
// ============================
    function updateContainersPreview() {
      var formRows = document.querySelectorAll('#containers-form-rows tr');
      var body1 = document.getElementById('pv-containers-body-1');
      var body2 = document.getElementById('pv-containers-body-2');
      var page1 = document.getElementById('bl-page-1');
      var page2 = document.getElementById('bl-page-2');
      var totalSpan = document.getElementById('pv-total-gw');
      var totalSideGw = document.getElementById('pv-total-gw-side');
      var totalPackagesSpan = document.getElementById('pv-total-packages-side');
      var totalCbmSpan = document.getElementById('pv-total-cbm-side');
      var totalNetSpan = document.getElementById('pv-netWeight-side');

      if (!body1 || !body2 || !page1 || !page2) return;

      body1.innerHTML = '';
      body2.innerHTML = '';
      page2.style.display = 'none';

      var totalGross = 0;
      var totalPackages = 0;
      var totalCbm = 0;
      var totalNet = 0;
      var rows = [];
      var pkgTypes = [];
      var typeCounts = {};

      formRows.forEach(function (tr) {
        var container = (tr.querySelector('input[name="containerNo"]') || {}).value || '';
        var type = (tr.querySelector('input[name="type"]') || {}).value || '';
        var seal = (tr.querySelector('input[name="sealNo"]') || {}).value || '';
        var pkgs = (tr.querySelector('input[name="packages"]') || {}).value || '';
        var gw = (tr.querySelector('input[name="grossWeight"]') || {}).value || '';
        var nw = (tr.querySelector('input[name="netWeight"]') || {}).value || '';
        var cbm = (tr.querySelector('input[name="cbm"]') || {}).value || '';

        if (
          container.trim() === '' &&
          type.trim() === '' &&
          seal.trim() === '' &&
          pkgs.trim() === '' &&
          gw.trim() === '' &&
          nw.trim() === '' &&
          cbm.trim() === ''
        ) {
          return;
        }

        var row = document.createElement('tr');

        function tdWithClass(text, colClass) {
          var td = document.createElement('td');
          td.textContent = text;
          td.className = colClass;
          td.style.textAlign = 'center';
          return td;
        }

        row.appendChild(tdWithClass(container, 'col-container'));
        row.appendChild(tdWithClass(type, 'col-type'));
        row.appendChild(tdWithClass(seal, 'col-seal'));
        row.appendChild(tdWithClass(pkgs, 'col-packages'));
        row.appendChild(tdWithClass(gw, 'col-gw'));
        row.appendChild(tdWithClass(nw, 'col-nw'));
        row.appendChild(tdWithClass(cbm, 'col-cbm'));
rows.push(row);


        // Count container sizes (20'/40'/45') from the Type field
        var sizeMatch = String(type || '').match(/(20|40|45)/);
        if (sizeMatch && sizeMatch[1]) {
          var sz = sizeMatch[1];
          typeCounts[sz] = (typeCounts[sz] || 0) + 1;
        }

        var gwNum = parseFloat(String(gw).replace(/,/g, ''));
        if (!isNaN(gwNum)) totalGross += gwNum;

        
        // Extract package kind/type if possible
        var pkgTypeNorm = '';
        if (pkgs && String(pkgs).trim() !== '') {
          var mType = String(pkgs).trim().match(/^[\d,\.\s]+\s*(.*)$/);
          var typeRaw = mType ? mType[1].trim() : '';
          pkgTypeNorm = typeRaw.toLowerCase();
          if (pkgTypeNorm === 'bag') pkgTypeNorm = 'bags';
          if (pkgTypeNorm === 'package' || pkgTypeNorm === 'pkg') pkgTypeNorm = 'packages';
        }
        if (pkgs && String(pkgs).trim() !== '') {
          pkgTypes.push(pkgTypeNorm);
        }

var pkNum = parseFloat(String(pkgs).replace(/,/g, ''));
        if (!isNaN(pkNum)) totalPackages += pkNum;

        var cbmNum = parseFloat(String(cbm).replace(/,/g, ''));
        if (!isNaN(cbmNum)) totalCbm += cbmNum;

        var nwNum = parseFloat(String(nw).replace(/,/g, ''));
        if (!isNaN(nwNum)) totalNet += nwNum;
      });

      // توزيع الحاويات بين الصفحة الأولى والثانية بناءً على مساحة ثابتة بين الوصف والملاحظات
      // الفكرة: نقيس المسافة المتاحة (capacity) بين نهاية بلوك الوصف وبداية بلوك
      // الملاحظات عندما لا يكون هناك أي صفوف حاويات، ثم نضيف الصفوف واحداً
      // تلو الآخر حتى نستهلك هذه المسافة. أي صف يتجاوز السعة ينتقل للصفحة الثانية.
      var remarks = document.querySelector('#bl-page-1 .bl-remarks-block');
      // نستخدم صف الهيدر لجدول الحاويات كنقطة بداية، لأن المسافة الفعلية المتاحة
      // هي من أسفل الهيدر حتى بداية بلوك الملاحظات (الصفوف فقط).
      var containersTable = document.querySelector('#bl-page-1 .bl-goods-main .bl-table');
      var headerRow = containersTable ? containersTable.querySelector('thead tr') : null;
      var capacity = null;

      if (remarks && headerRow && rows.length > 0) {
        // تأكد أن جسم جدول الحاويات في الصفحة الأولى فارغ أثناء حساب المسافة المتاحة
        body1.innerHTML = '';
        // إجبار المتصفّح على إعادة حساب الـ layout قبل أخذ القياسات
        void page1.offsetHeight;

        var headerRect0 = headerRow.getBoundingClientRect();
        var remarksRect0 = remarks.getBoundingClientRect();
        var safety = 4; // مسافة أمان بسيطة بين آخر صف وبداية بلوك الملاحظات
        // السعة المتاحة للصفوف فقط = المسافة من أسفل الهيدر حتى أعلى الملاحظات
        capacity = remarksRect0.top - headerRect0.bottom - safety;
        if (capacity < 0) capacity = 0;
      }

      var usedHeight = 0;

      rows.forEach(function (row) {
        body1.appendChild(row);
        if (capacity === null) {
          // في حال لم نتمكن من حساب المسافة المتاحة نترك جميع الصفوف في الصفحة الأولى
          return;
        }
        var rect = row.getBoundingClientRect();
        var rowHeight = rect.height || 0;

        if (usedHeight + rowHeight <= capacity) {
          usedHeight += rowHeight;
        } else {
          // لا توجد مساحة كافية لهذا الصف على الصفحة الأولى؛ ننقله للثانية
          body1.removeChild(row);
          body2.appendChild(row);
        }
      });

      // After moving rows based on the remarks area, perform an additional
      // overflow check based on the actual visual bottom of the first page.
      // Increasing font sizes or long content in the top sections (e.g. shipper
      // or header) can push the bottom blocks (agent/meta/signature) beyond
      // the height of the A4 page. Instead of using scrollHeight, which can
      // behave unexpectedly with flexbox layouts, we measure the bottom
      // coordinate of the bottom container (.bl-bottom) relative to the
      // page itself. If the bottom overflows the page's height, we move
      // container rows to the second page one by one until the bottom fits.
      if (body1.rows.length > 0) {
        var bottomBlock = page1.querySelector('.bl-bottom');
        if (bottomBlock) {
          var safetyBottom = 4; // px margin to avoid clipping
          var pageRect = page1.getBoundingClientRect();
          var bottomRect = bottomBlock.getBoundingClientRect();
          var guardCounter = 0;
          while (
            body1.rows.length > 0 &&
            bottomRect.bottom > (pageRect.bottom - safetyBottom) &&
            guardCounter < 500
          ) {
            var overflowRow = body1.rows[body1.rows.length - 1];
            body2.insertBefore(overflowRow, body2.firstChild);
            // recalc bottomRect after moving a row
            bottomRect = bottomBlock.getBoundingClientRect();
            guardCounter++;
          }
        }
      }

      
      // توزيع صفوف الحاويات المتبقية على عدد غير محدود من الصفحات (تكملة)
      (function distributeContinuationPages() {
        // إزالة أي صفحات تكملة تم إنشاؤها سابقاً (Page 3+)
        var extraPages = document.querySelectorAll('.bl-page.bl-continuation-extra');
        extraPages.forEach(function(p){ p.parentNode && p.parentNode.removeChild(p); });

        // إذا لم يكن هناك أي صفوف في الصفحة الثانية، اخفِها وانهِ
        var overflowRows = Array.prototype.slice.call(body2.querySelectorAll('tr'));
        if (!overflowRows.length) {
          page2.style.display = 'none';
          return;
        }

        // جهّز الصفحة الثانية كصفحة تكملة أولى
        page2.style.display = '';
        body2.innerHTML = '';

        // نستخدم الصفحة الثانية كقالب لصفحات التكملة الإضافية
        var templatePage = page2;

        function ensureContinuationPage(pageIndex) {
          // pageIndex: 0 => الصفحة الثانية (الموجودة مسبقاً)
          if (pageIndex === 0) {
            return { page: templatePage, body: body2, blNoSpan: document.getElementById('pv2-blNo') };
          }

          var newPage = templatePage.cloneNode(true);
          newPage.classList.add('bl-continuation-extra');
          newPage.style.display = '';

          var newPageNo = pageIndex + 2; // 3,4,5...
          newPage.id = 'bl-page-' + newPageNo;

          // تحديث معرف رقم البوليصة في ترويسة التكملة
          var blNo = newPage.querySelector('#pv2-blNo');
          if (blNo) blNo.id = 'pv' + newPageNo + '-blNo';

          // تحديث معرف tbody
          var tb = newPage.querySelector('#pv-containers-body-2');
          if (tb) tb.id = 'pv-containers-body-' + newPageNo;

          // تنظيف أي صفوف قد تكون منسوخة
          var realBody = newPage.querySelector('tbody');
          if (realBody) realBody.innerHTML = '';

          // إدراج الصفحة بعد آخر صفحة موجودة
          templatePage.parentNode.insertBefore(newPage, null);

          return { page: newPage, body: realBody, blNoSpan: blNo };
        }

        // توزيع الصفوف مع القياس الفعلي للارتفاع داخل كل صفحة
        var safety = 6; // px
        var currentIndex = 0;
        var current = ensureContinuationPage(currentIndex);

        overflowRows.forEach(function(row){
          // أضف الصف ثم افحص إن كان يتجاوز أسفل الصفحة
          current.body.appendChild(row);

          // إجبار إعادة حساب layout قبل القياس
          void current.page.offsetHeight;

          var pageRect = current.page.getBoundingClientRect();
          var rowRect = row.getBoundingClientRect();

          if (rowRect.bottom > (pageRect.bottom - safety)) {
            // الصف تجاوز الصفحة: انقله لصفحة جديدة
            current.body.removeChild(row);
            currentIndex += 1;
            current = ensureContinuationPage(currentIndex);
            current.body.appendChild(row);
          }
        });

        // تحديث رقم البوليصة في جميع صفحات التكملة
        var blNoValue = (document.getElementById('pv-blNo') || {}).textContent || '';
        var spans = document.querySelectorAll('[id^="pv"][id$="-blNo"], #pv2-blNo');
        spans.forEach(function(sp){
          if (!sp) return;
          sp.textContent = blNoValue;
        });

      })();
// تحديث المجاميع في العمود الجانبي
      if (totalGross > 0) {
        var formattedGw = totalGross.toLocaleString(undefined, { maximumFractionDigits: 3 });
        var formattedGwWithUnit = formattedGw + " (KGS)";
        if (totalSpan) totalSpan.textContent = formattedGwWithUnit;
        if (totalSideGw) totalSideGw.textContent = formattedGwWithUnit;
      } else {
        if (totalSpan) totalSpan.textContent = '';
        if (totalSideGw) totalSideGw.textContent = '';
      }

      if (totalPackagesSpan) {
        var formattedPkgs = totalPackages > 0
          ? totalPackages.toLocaleString(undefined, { maximumFractionDigits: 0 })
          : '';

        var pkgTypeSuffix = '';
        if (pkgTypes && pkgTypes.length > 0) {
          var firstType = pkgTypes[0];
          var allSame = firstType && pkgTypes.every(function(t){ return t === firstType; });
          if (allSame) {
            pkgTypeSuffix = ' (' + String(firstType).toUpperCase() + ')';
          }
        }

        totalPackagesSpan.textContent = formattedPkgs ? (formattedPkgs + pkgTypeSuffix) : '';
      }

      if (totalCbmSpan) {
        totalCbmSpan.textContent = totalCbm > 0
          ? totalCbm.toLocaleString(undefined, { maximumFractionDigits: 3 })
          : '';
      }

      if (totalNetSpan) {
        totalNetSpan.textContent = totalNet > 0
          ? (totalNet.toLocaleString(undefined, { maximumFractionDigits: 3 }) + " (KGS)")
          : '';
      }

      // Ensure the second page visibility reflects whether it actually has rows. If
      // no rows were moved to the second page, hide it; otherwise show it.
      if (page2) {
        page2.style.display = (body2 && body2.rows && body2.rows.length > 0) ? 'block' : 'none';
      }

      // Auto-calculate Carrier's Receipt based on container types (e.g., 5X20' 1X40')
      (function(){
        var parts = [];
        ['20','40','45'].forEach(function(sz){
          var cnt = typeCounts[sz] || 0;
          if (cnt > 0) parts.push(cnt + "X" + sz + "'");
        });
        var receiptStr = parts.join(' ');
        var crInput = document.getElementById('carriersReceipt');
        if (crInput) {
          crInput.value = receiptStr;
          crInput.dispatchEvent(new Event('input'));
        }
      })();

      applyColumnVisibility();
    }


    function applyColumnVisibility() {
      var toggles = document.querySelectorAll('.col-toggle');
      if (!toggles || toggles.length === 0) return;

      function setHidden(selector, hidden) {
        document.querySelectorAll(selector).forEach(function (el) {
          el.classList.toggle('col-hidden', hidden);
        });
      }

      toggles.forEach(function (chk) {
        var col = chk.getAttribute('data-col');
        var hidden = !chk.checked;
        if (!col) return;
        setHidden('.col-' + col, hidden);
      });

      function toggleSummary(col, id) {
        var chk = document.querySelector('.col-toggle[data-col="' + col + '"]');
        var el = document.getElementById(id);
        if (chk && el) el.style.display = chk.checked ? '' : 'none';
      }
      toggleSummary('gw', 'sum-gw');
      toggleSummary('packages', 'sum-packages');
      toggleSummary('nw', 'sum-nw');
      toggleSummary('cbm', 'sum-cbm');
    }

function addContainerRow() {
      var tbody = document.getElementById('containers-form-rows');
      var tr = document.createElement('tr');
      tr.innerHTML = `
        <td><input type="text" name="containerNo" /></td>
        <td><input type="text" name="type" /></td>
        <td><input type="text" name="sealNo" /></td>
        <td><input type="text" name="packages" /></td>
        <td><input type="text" name="grossWeight" /></td>
        <td><input type="text" name="netWeight" /></td>
        <td><input type="text" name="cbm" /></td>
        <td class="text-center">
          <button type="button" class="btn btn-danger btn-remove-row">&times;</button>
        </td>
      `;
      tbody.appendChild(tr);

      var inputs = tr.querySelectorAll('input, textarea');
      inputs.forEach(function (el) {
        el.addEventListener('input', updateContainersPreview);
      });

      var btnRemove = tr.querySelector('.btn-remove-row');
      btnRemove.addEventListener('click', function () {
        tr.remove();
        updateContainersPreview();
      });

      updateContainersPreview();
    }

// Initialize container UI (add row button, column toggles, first row)
function initContainers() {
  // Re-split on window changes / printing
  window.addEventListener('resize', function () {
    if (typeof updateContainersPreview === 'function') updateContainersPreview();
  });
  window.addEventListener('beforeprint', function () {
    if (typeof updateContainersPreview === 'function') updateContainersPreview();
  });

  // Column toggles
  document.querySelectorAll('.col-toggle').forEach(function (chk) {
    chk.addEventListener('change', function () {
      applyColumnVisibility();
      // Pagination may change due to column widths
      if (typeof updateContainersPreview === 'function') updateContainersPreview();
    });
  });

  // Add container row button
  var addBtn = document.getElementById('btn-add-container');
  if (addBtn) addBtn.addEventListener('click', addContainerRow);

  // Ensure at least one row exists
  var tbody = document.getElementById('containers-form-rows');
  if (tbody && tbody.children.length === 0) addContainerRow();

  // Initial visibility
  applyColumnVisibility();
}
