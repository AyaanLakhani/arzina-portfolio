/*
 * Renders the page from content/site.json.
 * Arzina edits that file through the /admin page, so nothing here needs
 * to change when the content does.
 */
(function () {
  "use strict";

  var CONTENT_URL = "content/site.json";

  // Read "a.b.c" from an object; returns "" when missing.
  function get(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj) ?? "";
  }

  // Only allow safe link targets (no javascript: etc.).
  function safeUrl(url) {
    url = String(url || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^[\/#.]/.test(url)) return url; // relative paths and anchors
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(url)) return "https://" + url; // "example.com/x"
    return "";
  }

  // Image paths: https URLs, or paths inside this site. A leading "/" is
  // dropped so images also work when the site lives in a subfolder
  // (e.g. username.github.io/arzina-portfolio/).
  function safeSrc(src) {
    src = String(src || "").trim();
    if (!src) return "";
    if (/^https:\/\//i.test(src)) return src;
    if (/^[a-z][a-z0-9+.-]*:/i.test(src)) return ""; // other schemes not allowed
    return src.replace(/^\/+/, "");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Tiny Markdown: paragraphs, line breaks, **bold**, *italic*, [text](url).
  function markdown(src) {
    return String(src || "")
      .trim()
      .split(/\n\s*\n/)
      .filter(Boolean)
      .map(function (para) {
        var html = escapeHtml(para)
          .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, text, url) {
            var href = safeUrl(url.replace(/&amp;/g, "&"));
            if (!href) return text;
            var ext = /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : "";
            return '<a href="' + escapeHtml(href) + '"' + ext + ">" + text + "</a>";
          })
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
          .replace(/\n/g, "<br>");
        return "<p>" + html + "</p>";
      })
      .join("");
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function renderSimpleFields(data) {
    document.querySelectorAll("[data-field]").forEach(function (node) {
      var value = get(data, node.getAttribute("data-field"));
      node.textContent = value;
      if (!value && node.tagName !== "A") node.hidden = true;
    });

    document.querySelectorAll("[data-markdown-field]").forEach(function (node) {
      node.innerHTML = markdown(get(data, node.getAttribute("data-markdown-field")));
    });

    document.querySelectorAll("[data-src-field]").forEach(function (img) {
      var src = safeSrc(get(data, img.getAttribute("data-src-field")));
      if (src) img.src = src;
      img.alt = get(data, img.getAttribute("data-alt-field") || "") || "";
    });

    document.querySelectorAll("[data-show-if]").forEach(function (node) {
      if (!get(data, node.getAttribute("data-show-if"))) node.hidden = true;
    });

    var aboutGrid = document.querySelector(".about-grid");
    if (aboutGrid && !get(data, "about.photo")) aboutGrid.classList.add("no-photo");
  }

  function renderWork(data) {
    var list = document.getElementById("work-list");
    var items = get(data, "work.items") || [];
    list.textContent = "";

    items.forEach(function (item) {
      var li = el("li", "work-item");

      var meta = [item.type, item.year].filter(Boolean).join(" · ");
      li.appendChild(el("p", "work-meta", meta));

      var body = el("div", "work-body");
      body.appendChild(el("h3", "work-title", item.title));
      if (item.description) body.appendChild(el("p", "work-desc", item.description));
      li.appendChild(body);

      var href = safeUrl(item.link);
      if (href) {
        var a = el("a", "work-link");
        a.href = href;
        if (/^https?:/i.test(href)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        a.textContent = (item.link_label || "Read") + " ";
        a.setAttribute("aria-label", (item.link_label || "Read") + ": " + item.title);
        a.appendChild(el("span", "", "→"));
        li.appendChild(a);
      } else {
        li.appendChild(el("span"));
      }

      list.appendChild(li);
    });

    if (!items.length) document.getElementById("work").hidden = true;
  }

  function renderContact(data) {
    var email = String(get(data, "contact.email")).trim();
    var emailLink = document.getElementById("contact-email");
    if (email) {
      emailLink.href = "mailto:" + email;
      emailLink.textContent = email;
    } else {
      emailLink.hidden = true;
    }

    var list = document.getElementById("contact-links");
    list.textContent = "";
    (get(data, "contact.links") || []).forEach(function (link) {
      var href = safeUrl(link.url);
      if (!href || !link.label) return;
      var li = el("li");
      var a = el("a", "", link.label);
      a.href = href;
      if (/^https?:/i.test(href)) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function renderMeta(data) {
    var title = get(data, "seo.title") || get(data, "name");
    if (title) document.title = title;
    var desc = get(data, "seo.description");
    if (desc) document.querySelector('meta[name="description"]').setAttribute("content", desc);
  }

  function reveal() {
    document.getElementById("main").classList.remove("is-loading");
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  fetch(CONTENT_URL, { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      renderSimpleFields(data);
      renderWork(data);
      renderContact(data);
      renderMeta(data);
      reveal();
    })
    .catch(function (err) {
      console.error("Could not load site content:", err);
      var msg = el(
        "p",
        "load-error wrap",
        "The site content couldn't be loaded. If you opened this file directly, run a local server instead (see README)."
      );
      document.getElementById("main").prepend(msg);
      reveal();
    });
})();
