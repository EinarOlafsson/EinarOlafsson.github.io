/* Page views of this site, today (UTC) and in total, from a small Cloudflare Worker. Every page load
   counts once; no cookies, nothing about the visitor is stored. Shown in the header, top right. */
(function () {
  var el = document.getElementById("site-visits");
  if (!el || !window.fetch) return;
  var url = "https://site-counter.einar-olafsson.workers.dev/hit";
  var fmt = function (n) { return Number(n).toLocaleString(document.documentElement.lang || "en"); };
  fetch(url, { method: "POST", mode: "cors", cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d) return;
      el.textContent = fmt(d.today) + " today · " + fmt(d.total) + " total";
      el.title = "Page views of this site: today (UTC) and since the counter started";
      el.hidden = false;
    })
    .catch(function () { /* the counter is optional */ });
})();
