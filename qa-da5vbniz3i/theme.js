/* StageWave - selector de tema claro/oscuro (independiente de app.js) */
(function () {
  var KEY = 'stagewave-theme';
  var root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(t) {
    root.setAttribute('data-theme', t);
    var b = document.getElementById('btnTema');
    if (b) {
      var claro = t === 'light';
      b.textContent = claro ? '\u{1F319} Oscuro' : '☀️ Claro';
      b.setAttribute('aria-label', claro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
      b.title = b.getAttribute('aria-label');
    }
  }
  apply(get() === 'light' ? 'light' : 'dark');
  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    var b = document.getElementById('btnTema');
    if (b) b.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      set(t); apply(t);
    });
  });
})();
