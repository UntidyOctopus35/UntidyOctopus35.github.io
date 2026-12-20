// Builds the project cards from projects.js. No build step, no libraries.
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
    var card = el("article", "card card-" + (p.color || "cobalt") + (live ? " card-live" : ""));
    card.id = p.id;

    var text = el("div", "card-text");
    var meta = el("p", "card-meta");
    meta.appendChild(el("span", "num", String(i + 1).padStart(2, "0")));
    if (p.year) meta.appendChild(el("span", null, p.year));
    if (live) meta.appendChild(el("span", "live-dot", "Live demo"));
    text.appendChild(meta);
    text.appendChild(el("h3", null, p.title));
    text.appendChild(el("p", "blurb", p.blurb));

    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", null, t)); });
      text.appendChild(tags);
    }

    var actions = el("p", "actions");
    if (live) {
      var open = el("a", "btn btn-small", "Open full screen ↗");
      open.href = p.embed;
      actions.appendChild(open);
    }
    (p.links || []).forEach(function (l) {
      if (!isHttps(l.href)) return;
      var a = el("a", "btn btn-small", l.label + " ↗");
      a.href = l.href;
      actions.appendChild(a);
    });

    var media;
    if (live) {
      var s = stage(p);
      media = el("div", "card-media");
      media.appendChild(s.box);
      actions.appendChild(s.stop);
    } else {
      media = el("div", "card-media card-icon");
      if (p.image) {
        var pic = el("img");
        pic.src = p.image;
        pic.alt = p.title + " icon";
        pic.loading = "lazy";
        if (p.pixelated) pic.className = "pixelated";
        media.appendChild(pic);
      }
    }

    if (actions.childNodes.length) text.appendChild(actions);
    if (live) text.appendChild(embedCode(p));

    card.appendChild(media);
    card.appendChild(text);
    host.appendChild(card);
  });
})();
