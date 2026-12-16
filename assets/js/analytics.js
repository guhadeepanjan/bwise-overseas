/* ============================================================
   BWise Overseas — first-party analytics beacon.
   Cookieless, no identifiers, no fingerprinting, no storage.
   Sends ONE tiny POST per pageview to our own Worker
   (bwise-analytics) with: page path (no query string), the
   external referrer's HOST only (never a full URL), and a
   coarse device class derived from the user agent — the raw
   user-agent string is never sent. Tool "start" events fire
   once per page when a visitor first uses a tool:
     factcheck_start      first change of a Fact Check select
     pathway_start        click on the assessment's results button
     careercompass_start  click on the CV extract button
   window.bwiseTrack("event_name") is available for future events.
   ============================================================ */
(function () {
  var ENDPOINT = "https://bwise-analytics.guhadeepanjan.workers.dev/collect";

  function uaClass() {
    var ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|headless|preview/i.test(ua)) return "bot";
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return "tablet";
    if (/Mobi|Android|iPhone|iPod|Windows Phone/i.test(ua)) return "mobile";
    return "desktop";
  }

  function referrerHost() {
    try {
      if (!document.referrer) return "";
      var h = new URL(document.referrer).hostname;
      /* Internal navigation is not a referrer — report as direct. */
      return h === location.hostname ? "" : h;
    } catch (e) {
      return "";
    }
  }

  function send(event) {
    var payload = JSON.stringify({
      p: location.pathname,
      e: event,
      r: referrerHost(),
      u: uaClass()
    });
    try {
      if (navigator.sendBeacon &&
          navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: "text/plain" }))) {
        return;
      }
    } catch (e) { /* fall through to fetch */ }
    try {
      fetch(ENDPOINT, {
        method: "POST",
        body: payload,
        headers: { "Content-Type": "text/plain" },
        keepalive: true,
        mode: "cors",
        credentials: "omit"
      }).catch(function () {});
    } catch (e) { /* analytics must never break the page */ }
  }

  window.bwiseTrack = function (event) {
    if (typeof event === "string" && /^[a-z0-9_]{1,40}$/.test(event)) send(event);
  };

  send("pageview");

  function hookOnce(id, type, event) {
    var el = document.getElementById(id);
    if (!el) return;
    var fired = false;
    el.addEventListener(type, function () {
      if (!fired) { fired = true; send(event); }
    });
  }

  function hookTools() {
    /* Uni Fact Check — select-driven; first selection = start. */
    hookOnce("fc-country", "change", "factcheck_start");
    hookOnce("fc-board", "change", "factcheck_start");
    hookOnce("fc-uni", "change", "factcheck_start");
    /* Relocation Assessment (Pathway Check) — results button. */
    hookOnce("pc-go", "click", "pathway_start");
    /* CareerCompass — CV extract button. */
    hookOnce("extractBtn", "click", "careercompass_start");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hookTools);
  } else {
    hookTools();
  }
})();
