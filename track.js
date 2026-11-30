/* Visit log: one image request per page view to the site's own Cloudflare Worker (IP address, approximate location, page, referring page).
   Visit any page with ?notrack once to stop logging this browser; ?track turns it back on. */
(function () {
  var ENDPOINT = "https://site-visits.yilangfeng.workers.dev/hit";
  try {
    var q = location.search;
    if (/[?&]notrack\b/.test(q)) localStorage.setItem("notrack", "1");
    if (/[?&]track\b/.test(q)) localStorage.removeItem("notrack");
    if (localStorage.getItem("notrack") === "1") return;
  } catch (e) {}
  var img = new Image();
  img.referrerPolicy = "no-referrer";
  img.src = ENDPOINT + "?h=" + encodeURIComponent(location.hostname) +
    "&p=" + encodeURIComponent(location.pathname + location.hash) +
    "&r=" + encodeURIComponent(document.referrer || "");
})();
