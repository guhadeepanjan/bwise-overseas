/* BWise Overseas — privacy-preserving sharing (#22).
 * A share button carries its payload in data attributes baked into the page:
 * the canonical public URL of a TOOL or SAMPLE REPORT, a fixed title and a
 * fixed line of text. It NEVER reads the current page's URL, query string,
 * form values, results, or anything about the visitor — so a share can never
 * expose a personalised report, an email address, or a visitor's answers.
 * Behaviour: Web Share API where available; otherwise copy the link. */
(function () {
  function wire(btn) {
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-share-url');
      var title = btn.getAttribute('data-share-title') || 'BWise Overseas';
      var text = btn.getAttribute('data-share-text') || '';
      if (!url) return;
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () {});
        return;
      }
      function done() {
        var old = btn.textContent;
        btn.textContent = 'Link copied';
        setTimeout(function () { btn.textContent = old; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link', url); });
      } else {
        window.prompt('Copy this link', url);
      }
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.share-btn').forEach(wire);
  });
})();
