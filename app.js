// Builds the project index from projects.js. No build step, no libraries.
(function () {
  "use strict";

  var host = document.getElementById("projects");
  var list = window.PROJECTS || [];
  document.getElementById("year").textContent = new Date().getFullYear();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function absolute(address) {
    return new URL(address, document.baseURI).href;
  }

  function isHttps(address) {
    try {
      var u = new URL(address, document.baseURI);
      return u.protocol === "https:" || u.origin === location.origin;
    } catch (e) {
      return false;
    }
  }

  function stage(p) {
    var box = el("div", "stage");
    box.style.aspectRatio = p.ratio || "16 / 9";

    var play = el("button", "play");
    play.type = "button";
    play.setAttribute("aria-label", "Run " + p.title + " live in this frame");
    if (p.poster) {
      var img = el("img");
      img.src = p.poster;
      img.alt = "";
      img.loading = "lazy";
      play.appendChild(img);
    }
    var knob = el("span", "knob");
    knob.appendChild(el("span", "tri"));
    knob.appendChild(el("span", "knob-label", "Run it live"));
    play.appendChild(knob);
    box.appendChild(play);

    var stop = el("button", "stop", "Stop");
    stop.type = "button";
    stop.hidden = true;

    play.addEventListener("click", function () {
      var frame = el("iframe");
      frame.src = p.embed;
      frame.title = p.title + ", live demo";
      frame.loading = "lazy";
      frame.allow = "fullscreen; autoplay";
      frame.setAttribute("allowfullscreen", "");
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      play.hidden = true;
      box.appendChild(frame);
      stop.hidden = false;
      stop.focus();
    });

    stop.addEventListener("click", function () {
      var frame = box.querySelector("iframe");
      if (frame) frame.remove();
      play.hidden = false;
      stop.hidden = true;
      play.focus();
    });

    return { box: box, stop: stop };
  }

  function embedCode(p) {
    var address = absolute(p.embed);
    var title = p.title + " demo";
    var html =
      '<iframe src="' + address + '" title="' + title + '" width="100%" height="620" loading="lazy" allowfullscreen style="border:0"></iframe>';
    var shortcode =
      '[iframe src="' + address + '" width="100%" height="620" loading="lazy" title="' + title + '" allowfullscreen]';

    var wrap = el("details", "code");
    wrap.appendChild(el("summary", null, "Embed this on another site"));

    [["Any website (HTML)", html], ["WordPress or CampusPress (Shortcode block)", shortcode]].forEach(function (pair) {
      var row = el("div", "code-row");
      row.appendChild(el("p", "code-label", pair[0]));
      var pre = el("pre");
      pre.appendChild(el("code", null, pair[1]));
      pre.tabIndex = 0;
      row.appendChild(pre);
      var copy = el("button", "copy", "Copy");
      copy.type = "button";
      copy.addEventListener("click", function () {
        var done = function () {
          copy.textContent = "Copied";
          setTimeout(function () { copy.textContent = "Copy"; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pair[1]).then(done, function () { copy.textContent = "Select and copy"; });
        } else {
          copy.textContent = "Select and copy";
        }
      });
      row.appendChild(copy);
      wrap.appendChild(row);
    });
    return wrap;
  }

  list.forEach(function (p, i) {
    var live = p.embed && isHttps(p.embed);
    var item = el("details", "item k-" + (p.color || "persian"));
    item.id = p.id;
    item.open = true;

    var head = el("summary");
    head.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
    head.appendChild(el("h3", null, p.title));
    var thumbSrc = p.poster || p.image;
    if (thumbSrc) {
      var thumb = document.createElement("img");
      thumb.className = "thumb" + (p.pixelated ? " pixelated" : "");
      thumb.src = thumbSrc; thumb.alt = ""; thumb.loading = "lazy";
      head.appendChild(thumb);
    }
    head.appendChild(el("span", "kind" + (live ? " kind-live" : ""), live ? "Live demo" : (p.kind || p.year || "Project")));
    var plus = el("span", "plus", "+");
    plus.setAttribute("aria-hidden", "true");
    head.appendChild(plus);
    item.appendChild(head);

    var panel = el("div", "panel" + (live ? " panel-live" : ""));
    var text = el("div", "text");
    text.appendChild(el("p", "blurb", p.blurb));

    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      if (p.year) tags.appendChild(el("li", null, p.year));
      p.tags.forEach(function (t) { tags.appendChild(el("li", null, t)); });
      text.appendChild(tags);
    }

    var actions = el("p", "actions");
    if (live) {
      var open = el("a", "btn btn-small", "Open full screen ↗");
      open.href = p.embed;
      actions.appendChild(open);
    }
    if (p.caseStudy) {
      var cs = el("a", "btn btn-small", "Read the case study →");
      cs.href = p.caseStudy;
      actions.appendChild(cs);
    }
    (p.links || []).forEach(function (l) {
      if (!isHttps(l.href)) return;
      var a = el("a", "btn btn-small", l.label + " ↗");
      a.href = l.href;
      actions.appendChild(a);
    });

    if (live) {
      var s = stage(p);
      panel.appendChild(s.box);
      actions.appendChild(s.stop);
      // closing the row also stops the demo
      item.addEventListener("toggle", function () { if (!item.open && !s.stop.hidden) s.stop.click(); });
    } else if (p.shot) {
      var shotBox = el("div", "shot-box");
      var shot = el("img");
      shot.src = p.shot; shot.alt = p.shotAlt || (p.title + " screenshot"); shot.loading = "lazy";
      shotBox.appendChild(shot);
      panel.appendChild(shotBox);
    } else if (p.image) {
      var media = el("div", "icon");
      var pic = el("img");
      pic.src = p.image;
      pic.alt = p.title + " icon";
      if (p.pixelated) pic.className = "pixelated";
      media.appendChild(pic);
      panel.appendChild(media);
    } else {
      panel.className = "panel panel-live";
    }

    if (actions.childNodes.length) text.appendChild(actions);
    if (live) text.appendChild(embedCode(p));
    panel.appendChild(text);
    item.appendChild(panel);
    host.appendChild(item);
  });

  // a link such as #clearday opens that project
  function openFromHash() {
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") target.open = true;
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  // The hero pulse line: its dashes are measured in screen pixels, so tell the
  // stylesheet how long the line is on screen at this size.
  var pulse = document.querySelector(".pulse");
  if (pulse) {
    var steps = [[78, 0], [22, -38], [34, 68], [28, -52], [16, 22], [134, 0]];
    var measure = function () {
      var box = pulse.getBoundingClientRect();
      if (!box.width) return;
      var sx = box.width / 320, sy = box.height / 80, len = 0;
      steps.forEach(function (d) { len += Math.sqrt(d[0] * sx * d[0] * sx + d[1] * sy * d[1] * sy); });
      pulse.style.setProperty("--len", Math.ceil(len) + "px");
    };
    measure();
    if (window.ResizeObserver) new ResizeObserver(measure).observe(pulse);
    else window.addEventListener("resize", measure);
  }
})();
