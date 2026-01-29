// ============================
// preview.js
// Preview bindings, layout helpers, font/logo/watermark
// ============================

// ثابت أعلى الوصف + تحديث النص المتغيّر
    function updateGoodsDescriptionPreview(){
      var input = document.getElementById('goodsDescription');
      var dyn = document.getElementById('pv-goodsDescription-dynamic');
      if (!input || !dyn) return;
      dyn.textContent = input.value || '';
      if (typeof updateContainersPreview === 'function'){
        updateContainersPreview();
      }
    }

function updateIssueDateBottom() {
      var spanTop = document.getElementById('pv-issueDate');
      var spanBottom = document.getElementById('pv-issueDate-btm');
      if (spanTop && spanBottom) {
        spanBottom.textContent = spanTop.textContent;
      }
    }

    function fitCarriersLabel() {
      var el = document.getElementById('pv-carriersLabel');
      if (!el) return;

      var startFont = 9;   // px
      var minFont = 6;     // px (fallback minimum)
      var font = startFont;

      el.style.fontSize = startFont + 'px';
      el.style.lineHeight = '1.15';
      el.style.whiteSpace = 'normal';
      el.style.overflow = 'visible';
      el.style.maxHeight = 'none';

      function getLineHeightPx() {
        var lh = window.getComputedStyle(el).lineHeight;
        var v = parseFloat(lh);
        if (isNaN(v)) return font * 1.15;
        return v;
      }

      var lhPx = getLineHeightPx();
      var maxH = Math.ceil(lhPx * 2) + 4; // safety (avoid clipping last word)

      while (el.scrollHeight > maxH && font > minFont) {
        font -= 0.5;
        el.style.fontSize = font + 'px';
        lhPx = getLineHeightPx();
        maxH = Math.ceil(lhPx * 2) + 4;
      }

      // final clamp as safety (should rarely trigger)
      el.style.maxHeight = maxH + 'px';
      el.style.overflow = 'hidden';
    }

    function applyFontSettings() {
      // Each section now defines a separate bold toggle for titles via `titleBoldId`.
      // `boldId` controls content weight, while `titleBoldId` controls label/title weight only.
      var configs = [
        {
          key: 'parties',
          sizeId: 'fs-parties-size',
          boldId: 'fs-parties-bold',
          titleBoldId: 'fs-parties-title-bold'
        },
        {
          key: 'header',
          sizeId: 'fs-header-size',
          boldId: 'fs-header-bold',
          titleBoldId: 'fs-header-title-bold'
        },
        {
          key: 'goods',
          sizeId: 'fs-goods-size',
          boldId: 'fs-goods-bold',
          titleBoldId: 'fs-goods-title-bold'
        },
        {
          key: 'containers',
          sizeId: 'fs-cont-size',
          boldId: 'fs-cont-bold',
          titleBoldId: 'fs-cont-title-bold'
        },
        {
          key: 'summary',
          sizeId: 'fs-summary-size',
          boldId: 'fs-summary-bold',
          titleBoldId: 'fs-summary-title-bold'
        },
        {
          key: 'remarks',
          sizeId: 'fs-remarks-size',
          boldId: 'fs-remarks-bold',
          titleBoldId: 'fs-remarks-title-bold'
        },
        {
          key: 'agent',
          sizeId: 'fs-agent-size',
          boldId: 'fs-agent-bold',
          titleBoldId: 'fs-agent-title-bold'
        },
        {
          key: 'meta',
          sizeId: 'fs-meta-size',
          boldId: 'fs-meta-bold',
          titleBoldId: 'fs-meta-title-bold'
        },
        {
          key: 'signature',
          sizeId: 'fs-signature-size',
          boldId: 'fs-signature-bold',
          titleBoldId: 'fs-signature-title-bold'
        }
      ];

      configs.forEach(function (cfg) {
        var sizeEl = document.getElementById(cfg.sizeId);
        var boldEl = document.getElementById(cfg.boldId);
        // Separate bold control for titles (labels)
        var titleBoldEl = cfg.titleBoldId ? document.getElementById(cfg.titleBoldId) : null;
        if (!sizeEl || !boldEl) return;

        var sizeVal = sizeEl.value;
        var isBold = !!boldEl.checked;
        // Default titles are not bold unless the dedicated toggle is checked
        var isTitleBold = titleBoldEl ? !!titleBoldEl.checked : false;

        // Apply size as PT units
        var sizeCss = sizeVal ? (sizeVal + 'pt') : '';

        var sectionNodes = document.querySelectorAll('[data-font-section="' + cfg.key + '"]');
        sectionNodes.forEach(function (sectionEl) {
          var targets = [sectionEl].concat(Array.from(sectionEl.querySelectorAll('*')));
          targets.forEach(function (el) {
            // Always apply the font size to all elements
            el.style.fontSize = sizeCss;
            // Determine if the element should use title bold or content bold
            var tag = el.tagName ? el.tagName.toLowerCase() : '';
            var parent = el.parentElement;
            var isLabel = false;
            if (el.classList) {
              // A variety of classes are considered title/label elements. These
              // should not be affected by the general bold setting. Extend
              // detection to include long labels, the carrier receipt label,
              // and the fixed "SHIPPER LOAD AND COUNT S.T.C." line.
              isLabel = el.classList.contains('bl-label') ||
                        el.classList.contains('bl-label-long') ||
                        el.classList.contains('title') ||
                        el.classList.contains('bl-remarks-title') ||
                        el.classList.contains('bl-marks-left') ||
                        el.classList.contains('bl-marks-right') ||
                        el.classList.contains('bl-bill-no-label') ||
                        el.classList.contains('meta-carriers-label') ||
                        el.classList.contains('bl-desc-fixed');
            }
            // Table header cells are considered titles
            if (!isLabel && tag === 'th') {
              isLabel = true;
            }
            // first span in summary-row is considered a label
            if (!isLabel && parent && parent.classList && parent.classList.contains('summary-row')) {
              // check if it's the first child of parent
              if (parent.firstElementChild === el) {
                isLabel = true;
              }
            }
            // In the meta table, treat the first cell of each row as a label
            if (!isLabel && parent && parent.tagName && parent.tagName.toLowerCase() === 'tr') {
              var tableEl = parent.parentElement;
              if (tableEl && tableEl.classList && tableEl.classList.contains('bl-meta-table')) {
                if (parent.firstElementChild === el) {
                  isLabel = true;
                }
              }
            }

            // Apply bold weight based on whether this is a label/title or not
            if (isLabel) {
              el.style.fontWeight = isTitleBold ? 'bold' : 'normal';
            } else {
              el.style.fontWeight = isBold ? 'bold' : 'normal';
            }
          });
        });
      });
      // After applying the font settings, re-evaluate the containers preview.
      // This ensures that increasing font sizes will trigger re-calculation of
      // container overflow and pagination.
      if (typeof updateContainersPreview === 'function') {
        updateContainersPreview();
      }
    }
      // Watermark buttons -> apply to all pages at once
function setWatermark(text){
  document.querySelectorAll('.bl-watermark').forEach(function(wm){
    if(text){
      wm.textContent = text;
      wm.style.display = 'flex';
      // تصغير العلامة المائية قليلاً عند NON-NEGOTIABLE حتى تظهر بالكامل
      if (String(text).toUpperCase() === 'NON-NEGOTIABLE') {
        wm.style.fontSize = '64px';
      } else {
        wm.style.fontSize = '80px';
      }
    }else{
      wm.textContent = '';
      wm.style.display = 'none';
    }
  });
}
// === Print / Save filename ===
  // NOTE: Browsers use document.title as default filename when "Save as PDF".
  

// Apply logo variant based on #logoVariant select
function applyLogoVariant() {
  var logoSelect = document.getElementById('logoVariant');
  var logoImg = document.getElementById('mainLogo');
  if (!logoSelect || !logoImg) return;

  var val = logoSelect.value || 'winwin';
  logoImg.src = 'logos/' + val + '.png';

  var opt = logoSelect.options[logoSelect.selectedIndex];
  if (opt) logoImg.alt = opt.textContent.trim();

  logoImg.classList.remove('logo-winwin-img', 'logo-gwl-img', 'logo-zos-img');
  if (val === 'gwl') logoImg.classList.add('logo-gwl-img');
  else if (val === 'zos') logoImg.classList.add('logo-zos-img');
  else logoImg.classList.add('logo-winwin-img');
}

function initPreview() {
  // Field -> preview bindings
  bindTextInput('shipper', 'pv-shipper', false);
  bindTextInput('consignee', 'pv-consignee', false);
  bindTextInput('notify', 'pv-notify', false);
  bindTextInput('preCarriage', 'pv-preCarriage', false);
  bindTextInput('placeReceipt', 'pv-placeReceipt', false);
  bindTextInput('vessel', 'pv-vessel', false);
  bindTextInput('portLoading', 'pv-portLoading', false);
  bindTextInput('portDischarge', 'pv-portDischarge', false);
  bindTextInput('placeDelivery', 'pv-placeDelivery', false);
  bindTextInput('blNo', 'pv-blNo', false);
  bindTextInput('blNo', 'pv2-blNo', false);
  bindTextInput('issueDate', 'pv-issueDate', true);
  bindTextInput('shipOnBoardDate', 'pv-shipOnBoardDate', true);
  bindTextInput('placeIssueDate', 'pv-placeIssueDate', true);
  bindTextInput('carriersReceipt', 'pv-carriersReceipt', false);
  bindTextInput('freightPayableAt', 'pv-freightPayableAt', false);
  bindTextInput('numOriginal', 'pv-numOriginal', false);
  bindTextInput('totalFreight', 'pv-totalFreight', false);
  bindTextInput('remarks', 'pv-remarks', false);
  bindTextInput('agentContact', 'pv-agentContact', false);
  bindTextInput('onBehalf', 'pv-onBehalf', false);

  bindTextInput('freightTerm', 'pv-freightTerm-side', false);
  bindTextInput('movement', 'pv-movement-side', false);

  // Logo
  var logoSelect = document.getElementById('logoVariant');
  if (logoSelect) {
    logoSelect.addEventListener('change', applyLogoVariant);
    applyLogoVariant();
  }

  
  // Watermark buttons
  var wmWrap = document.getElementById('watermarkButtons');
  if (wmWrap) {
    wmWrap.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest('button[data-wm]');
      if (!btn) return;
      var value = btn.getAttribute('data-wm') || '';
      // toggle: clicking the active one clears watermark
      var isActive = btn.classList.contains('active');
      wmWrap.querySelectorAll('button[data-wm]').forEach(function (b) { b.classList.remove('active'); });
      if (isActive) {
        setWatermark('');
      } else {
        btn.classList.add('active');
        setWatermark(value);
      }
    });
  }


  // Reflow containers when top blocks change
  ['shipper', 'consignee', 'notify'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function () {
      if (typeof updateContainersPreview === 'function') updateContainersPreview();
    });
  });

  // Goods description
  var goodsInput = document.getElementById('goodsDescription');
  if (goodsInput) {
    goodsInput.addEventListener('input', updateGoodsDescriptionPreview);
    updateGoodsDescriptionPreview();
  }

  // Issue date bottom
  var issueInput = document.getElementById('issueDate');
  if (issueInput) issueInput.addEventListener('input', updateIssueDateBottom);
  updateIssueDateBottom();

  // Font settings controls
  var fontConfigs = [
    { sizeId: 'fs-parties-size', boldId: 'fs-parties-bold', titleBoldId: 'fs-parties-title-bold' },
    { sizeId: 'fs-header-size', boldId: 'fs-header-bold', titleBoldId: 'fs-header-title-bold' },
    { sizeId: 'fs-goods-size', boldId: 'fs-goods-bold', titleBoldId: 'fs-goods-title-bold' },
    { sizeId: 'fs-cont-size', boldId: 'fs-cont-bold', titleBoldId: 'fs-cont-title-bold' },
    { sizeId: 'fs-summary-size', boldId: 'fs-summary-bold', titleBoldId: 'fs-summary-title-bold' },
    { sizeId: 'fs-remarks-size', boldId: 'fs-remarks-bold', titleBoldId: 'fs-remarks-title-bold' },
    { sizeId: 'fs-agent-size', boldId: 'fs-agent-bold', titleBoldId: 'fs-agent-title-bold' },
    { sizeId: 'fs-meta-size', boldId: 'fs-meta-bold', titleBoldId: 'fs-meta-title-bold' },
    { sizeId: 'fs-signature-size', boldId: 'fs-signature-bold', titleBoldId: 'fs-signature-title-bold' }
  ];
  fontConfigs.forEach(function (cfg) {
    var s = document.getElementById(cfg.sizeId);
    var b = document.getElementById(cfg.boldId);
    var tb = cfg.titleBoldId ? document.getElementById(cfg.titleBoldId) : null;
    if (s) s.addEventListener('change', applyFontSettings);
    if (b) b.addEventListener('change', applyFontSettings);
    if (tb) tb.addEventListener('change', applyFontSettings);
  });
  applyFontSettings();

  // Carrier label fit
  fitCarriersLabel();
  window.addEventListener('resize', fitCarriersLabel);
  window.addEventListener('beforeprint', fitCarriersLabel);
}
