// ============================
// utils.js
// Shared helpers
// ============================

function bindTextInput(inputId, spanId, isDate) {
      var input = document.getElementById(inputId);
      var span = document.getElementById(spanId);
      if (!input || !span) return;

      function update() {
        if (isDate && input.value) {
          var d = new Date(input.value);
          if (!isNaN(d.getTime())) {
            var day = String(d.getDate()).padStart(2, '0');
            var month = String(d.getMonth() + 1).padStart(2, '0');
            var year = d.getFullYear();
            span.textContent = day + '/' + month + '/' + year;
            return;
          }
        }
        span.textContent = input.value;
      }

      input.addEventListener('input', update);
      update();
    }


// Sanitize a string for safe filenames.
function sanitizeFileName(name) {
  return String(name || '').replace(/[\\\/\:*?"<>|]+/g, '_').trim();
}
