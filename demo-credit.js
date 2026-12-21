/* Shared by the three live demos (fly-horizon/, clearday-demo/, pixel-demo/).
   1. A demo only runs on its own, or framed by a page of this same site.
      Framed anywhere else, it shows who made it and a link, and does not start.
   2. A small credit that travels with the demo and links back to the portfolio. */
(function () {
  var NAME = "Ash Lundy";
  var ROLE = "UX Design Intern";
  var HOME = new URL("../", document.currentScript.src).href;

  var framed = window.top !== window.self;
  var ours = false;
  if (framed) {
    // Reading the outer page's address only succeeds when it is this same site.
    try { ours = window.top.location.origin === window.location.origin; } catch (e) { ours = false; }
  }

  if (framed && !ours) {
    window.stop();
    document.documentElement.innerHTML =
      '<head><meta charset="utf-8"><title>' + NAME + '</title></head>' +
      '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f1ecfb;color:#071238;font:600 16px/1.45 system-ui,\'Segoe UI\',sans-serif;text-align:center">' +
      '<div style="padding:1.2rem;max-width:30rem"><p style="margin:0 0 .3rem;font-size:1.3rem;font-weight:800">This work belongs to ' + NAME + ', ' + ROLE + '.</p>' +
      '<p style="margin:0 0 1rem">It is not shared for use on other sites.</p>' +
      '<a href="' + HOME + '" target="_blank" rel="noopener" style="display:inline-block;padding:.6rem 1.1rem;border:3px solid #071238;border-radius:999px;background:#4fd30d;color:#071238;font-weight:800;text-decoration:none;box-shadow:3px 3px 0 #071238">See it on the portfolio \u2197</a></div></body>';
    return;
  }

  function addCredit() {
    var look = new URLSearchParams(location.search).get("credit") || "a";
    var a = document.createElement("a");
    a.href = HOME;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = NAME + " \u00b7 " + ROLE;
    a.setAttribute("aria-label", "Made by " + NAME + ", " + ROLE + ". Opens the portfolio in a new tab.");
    var pos = (window.DEMO_CREDIT_AT || "bottom-right").split("-");
    var css = "position:fixed;z-index:2147483000;" + pos[0] + ":" + (window.DEMO_CREDIT_LIFT || 8) + "px;" + (pos[1] === "center" ? "left:50%;transform:translateX(-50%);" : pos[1] + ":8px;") +
      "font:700 12px/1 system-ui,'Segoe UI',sans-serif;letter-spacing:.01em;text-decoration:none;white-space:nowrap;padding:6px 10px;border-radius:999px;";
    if (look === "b") css += "background:#fff;color:#071238;border:2px solid #071238;box-shadow:2px 2px 0 #071238;";
    else if (look === "c") css += "background:none;color:#fff;mix-blend-mode:difference;opacity:.75;padding:4px 6px;";
    else css += "background:#071238;color:#fff;border:1px solid rgba(255,255,255,.35);";
    a.style.cssText = css;
    (document.body || document.documentElement).appendChild(a);
    // Clearday shrinks its whole page to fit a small frame; keep the credit readable.
    function unshrink() { var z = parseFloat(document.documentElement.style.zoom) || 1; a.style.zoom = String(1 / z); }
    unshrink();
    window.addEventListener("resize", function () { setTimeout(unshrink, 0); });
  }
  if (document.body) addCredit(); else document.addEventListener("DOMContentLoaded", addCredit);
})();
