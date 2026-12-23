/* Shahriyar Zaman Ridoy — portfolio scripts (no dependencies) */
(function () {
  "use strict";

  /* ------------------------------------------------------------ mobile nav */
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav__links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------------------------------------------------- theme toggle */
  var root = document.documentElement;
  var currentTheme = function () {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  };
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll("[data-theme-toggle]"));
  var syncThemeButtons = function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    themeButtons.forEach(function (btn) {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  };
  themeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncThemeButtons();
    });
  });
  syncThemeButtons();

  /* ------------------------------------------- on-this-page rail (home) */
  // A "reading path": one icon node per section on a vertical track that fills
  // as the reader scrolls, a ring for overall page progress, and a short hint
  // under the section currently in view.
  var tocHost = document.querySelector("[data-toc]");
  if (tocHost) {
    var heads = Array.prototype.slice.call(tocHost.querySelectorAll("h2[id]"));
    if (heads.length > 1) {
      var SVGNS = "http://www.w3.org/2000/svg";
      var TOC_ICONS = {
        about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6 8-6s8 2 8 6",
        news: "M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z M17 9h3v10a2 2 0 0 1-2 2 M8 9h5 M8 13h5 M8 17h3",
        publications: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M9 13h6 M9 17h4",
        experience: "M9 3h6 M10 3v6l-5.6 9.4A1.7 1.7 0 0 0 5.9 21h12.2a1.7 1.7 0 0 0 1.5-2.6L14 9V3 M7.5 15h9",
        skills: "M8 7l-5 5 5 5 M16 7l5 5-5 5 M13.5 4l-3 16",
        service: "M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"
      };
      var tocCount = function (sel) {
        return document.querySelectorAll(sel).length;
      };
      var TOC_HINTS = {
        about: function () {
          return "Bio & research directions";
        },
        news: function () {
          return "Latest milestones";
        },
        publications: function () {
          var n = tocCount(".spub");
          return n ? n + " featured papers" : "Featured papers";
        },
        experience: function () {
          var n = tocCount(".roles > li");
          return n ? n + " research roles" : "Research roles";
        },
        skills: function () {
          return "Languages, frameworks & methods";
        },
        service: function () {
          return "Reviewing, teaching & talks";
        }
      };

      var rail = document.createElement("nav");
      rail.className = "toc";
      rail.setAttribute("aria-label", "On this page");
      rail.innerHTML =
        '<div class="toc__head"><span class="toc__title">On this page</span>' +
        '<span class="toc__progress" aria-hidden="true"><svg class="toc__pi" viewBox="0 0 32 32">' +
        '<path class="toc__pi-track" d="M5 10.5C6 8.6 7.6 7.5 10 7.5H27"></path><path class="toc__pi-track" d="M12.5 7.5C12.5 14.5 11.3 20.5 7.5 25"></path><path class="toc__pi-track" d="M21 7.5V21.2C21 23.8 22.3 25 24.3 25C25.9 25 27 24 27.5 22.6"></path>' +
        '<path class="toc__pi-fill" pathLength="100" d="M5 10.5C6 8.6 7.6 7.5 10 7.5H27"></path><path class="toc__pi-fill" pathLength="100" d="M12.5 7.5C12.5 14.5 11.3 20.5 7.5 25"></path><path class="toc__pi-fill" pathLength="100" d="M21 7.5V21.2C21 23.8 22.3 25 24.3 25C25.9 25 27 24 27.5 22.6"></path></svg>' +
        '<span class="toc__pct">0%</span></span></div>' +
        '<div class="toc__body"><span class="toc__track" aria-hidden="true"><span class="toc__fill"></span></span>' +
        '<ol class="toc__list"></ol></div>';
      var tocList = rail.querySelector(".toc__list");
      var railLinks = heads.map(function (h, i) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.className = "toc__item";
        a.href = "#" + h.id;
        var node = document.createElement("span");
        node.className = "toc__node";
        node.setAttribute("aria-hidden", "true");
        if (TOC_ICONS[h.id]) {
          var svg = document.createElementNS(SVGNS, "svg");
          svg.setAttribute("viewBox", "0 0 24 24");
          svg.setAttribute("class", "toc__svg");
          var path = document.createElementNS(SVGNS, "path");
          path.setAttribute("d", TOC_ICONS[h.id]);
          svg.appendChild(path);
          node.appendChild(svg);
        } else {
          node.textContent = h.getAttribute("data-toc-icon") || String(i + 1);
        }
        var text = document.createElement("span");
        text.className = "toc__text";
        var label = document.createElement("span");
        label.className = "toc__label";
        label.textContent = h.getAttribute("data-toc-label") || h.textContent.trim();
        text.appendChild(label);
        if (TOC_HINTS[h.id]) {
          var hint = document.createElement("span");
          hint.className = "toc__hint";
          hint.textContent = TOC_HINTS[h.id]();
          text.appendChild(hint);
        }
        a.appendChild(node);
        a.appendChild(text);
        li.appendChild(a);
        tocList.appendChild(li);
        return a;
      });
      document.body.appendChild(rail);

      var tocTrack = rail.querySelector(".toc__track");
      var tocFill = rail.querySelector(".toc__fill");
      var tocPi = rail.querySelector(".toc__pi");
      var piStrokes = Array.prototype.slice.call(rail.querySelectorAll(".toc__pi-fill"));
      // Share of the reading progress each stroke covers: bar, left leg, right leg.
      var PI_SPANS = [
        [0, 0.38],
        [0.38, 0.66],
        [0.66, 1]
      ];
      var tocPct = rail.querySelector(".toc__pct");

      // Node centres, relative to .toc__body; re-measured each update because
      // the hint under the active item expands and shifts the nodes below it.
      var nodeCenters = function () {
        return railLinks.map(function (a) {
          var n = a.querySelector(".toc__node");
          return n.offsetTop + n.offsetHeight / 2;
        });
      };

      var tocTicking = false;
      var updateRail = function () {
        tocTicking = false;
        var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (window.scrollY >= maxScroll - 2) progress = 1;
        var y = window.scrollY + window.innerHeight * 0.3;
        var tops = heads.map(function (h) {
          return h.getBoundingClientRect().top + window.scrollY;
        });
        var current = 0;
        tops.forEach(function (t, i) {
          if (t <= y) current = i;
        });
        var atEnd = window.scrollY >= maxScroll - 2;
        if (atEnd) current = heads.length - 1;
        var frac = 0;
        if (!atEnd && current < heads.length - 1) {
          frac = Math.min(1, Math.max(0, (y - tops[current]) / (tops[current + 1] - tops[current])));
        }
        railLinks.forEach(function (a, i) {
          a.classList.toggle("is-done", i < current);
          a.classList.toggle("active", i === current);
          if (i === current) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
        var c = nodeCenters();
        var last = c.length - 1;
        tocTrack.style.top = c[0] + "px";
        tocTrack.style.height = c[last] - c[0] + "px";
        var at = current < last ? c[current] + frac * (c[current + 1] - c[current]) : c[last];
        tocFill.style.height = Math.max(0, at - c[0]) + "px";
        piStrokes.forEach(function (stroke, i) {
          var span = PI_SPANS[i];
          var part = Math.min(1, Math.max(0, (progress - span[0]) / (span[1] - span[0])));
          stroke.style.strokeDashoffset = (100 * (1 - part)).toFixed(2);
        });
        tocPi.classList.toggle("is-full", progress >= 0.999);
        tocPct.textContent = Math.round(progress * 100) + "%";
      };
      var scheduleRail = function () {
        if (!tocTicking) {
          tocTicking = true;
          window.requestAnimationFrame(updateRail);
        }
      };
      window.addEventListener("scroll", scheduleRail, { passive: true });
      window.addEventListener("resize", scheduleRail);
      rail.addEventListener("transitionend", scheduleRail);
      updateRail();
    }
  }

  /* ---------------------------------------------- publication panel toggles */
  document.querySelectorAll("[data-panel]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-panel"));
      if (!target) return;
      var willOpen = target.hidden;
      // close sibling panels within the same publication
      var pub = btn.closest(".pub");
      if (pub) {
        pub.querySelectorAll(".pub__panel").forEach(function (p) {
          p.hidden = true;
        });
        pub.querySelectorAll("[data-panel]").forEach(function (b) {
          b.setAttribute("aria-expanded", "false");
        });
      }
      target.hidden = !willOpen;
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  /* ------------------------------------------------- more authors expand */
  document.querySelectorAll("[data-more-authors]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var span = btn.previousElementSibling;
      if (span && span.classList.contains("pub__more")) {
        span.hidden = false;
        btn.remove();
      }
    });
  });

  /* ------------------------------------------- publications: group + filter */
  var pubHost = document.querySelector("[data-pub-groups]");
  if (pubHost) {
    var TYPES = [
      { key: "conference", label: "Conference Papers" },
      { key: "journal", label: "Journal Articles" },
      { key: "workshop", label: "Workshop Papers" },
      { key: "review", label: "Under Review" }
    ];
    var allPubs = Array.prototype.slice.call(pubHost.querySelectorAll(".pub"));
    allPubs.forEach(function (pub, i) {
      pub.setAttribute("data-order", i);
    });
    var search = document.querySelector(".pub-filter");
    var typeBtns = Array.prototype.slice.call(document.querySelectorAll("[data-type-filter]"));
    var leadBtn = document.querySelector("[data-lead-filter]");
    var topicBtns = Array.prototype.slice.call(document.querySelectorAll("[data-topic-filter]"));
    var hasTopic = function (p, key) {
      return (" " + (p.getAttribute("data-topic") || "") + " ").indexOf(" " + key + " ") !== -1;
    };
    var groupBtns = Array.prototype.slice.call(document.querySelectorAll("[data-group-by]"));
    var countLine = document.querySelector("[data-pub-count]");
    var emptyMsg = document.querySelector(".pub-empty");
    var state = { type: "all", lead: false, topic: "all", group: "type", q: "" };
    try {
      var savedGroup = localStorage.getItem("pubGroup");
      if (savedGroup === "type" || savedGroup === "year") state.group = savedGroup;
    } catch (e) {}

    var countOf = function (fn) {
      return allPubs.filter(fn).length;
    };
    typeBtns.forEach(function (btn) {
      var key = btn.getAttribute("data-type-filter");
      var n = countOf(function (p) {
        return key === "all" || p.getAttribute("data-type") === key;
      });
      var slot = btn.querySelector(".pub-chip__n");
      if (slot) slot.textContent = n;
      if (!n && key !== "all") btn.hidden = true;
    });
    topicBtns.forEach(function (btn) {
      var key = btn.getAttribute("data-topic-filter");
      if (key === "all") return;
      var slot = btn.querySelector(".pub-chip__n");
      if (slot)
        slot.textContent = countOf(function (p) {
          return hasTopic(p, key);
        });
    });
    if (leadBtn) {
      var leadSlot = leadBtn.querySelector(".pub-chip__n");
      if (leadSlot)
        leadSlot.textContent = countOf(function (p) {
          return p.hasAttribute("data-lead");
        });
    }

    var byOrder = function (a, b) {
      return a.getAttribute("data-order") - b.getAttribute("data-order");
    };

    var apply = function () {
      var shown = 0;
      allPubs.forEach(function (p) {
        var hit =
          (state.type === "all" || p.getAttribute("data-type") === state.type) &&
          (!state.lead || p.hasAttribute("data-lead")) &&
          (state.topic === "all" || hasTopic(p, state.topic)) &&
          (!state.q || p.textContent.toLowerCase().indexOf(state.q) !== -1);
        p.hidden = !hit;
        if (hit) shown++;
      });
      Array.prototype.forEach.call(pubHost.querySelectorAll("[data-year-group]"), function (g) {
        var visible = g.querySelectorAll(".pub:not([hidden])").length;
        g.hidden = !visible;
        var n = g.querySelector(".pub-year__n");
        if (n) n.textContent = visible;
      });
      typeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-type-filter") === state.type ? "true" : "false");
      });
      if (leadBtn) leadBtn.setAttribute("aria-pressed", state.lead ? "true" : "false");
      topicBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-topic-filter") === state.topic ? "true" : "false");
      });
      if (countLine) {
        countLine.textContent =
          shown === allPubs.length
            ? allPubs.length + " publications"
            : "Showing " + shown + " of " + allPubs.length + " publications";
      }
      if (emptyMsg) emptyMsg.hidden = shown > 0;
    };

    var build = function () {
      var groups = [];
      if (state.group === "type") {
        TYPES.forEach(function (t) {
          groups.push({
            label: t.label,
            items: allPubs.filter(function (p) {
              return p.getAttribute("data-type") === t.key;
            })
          });
        });
      } else {
        var years = [];
        allPubs.forEach(function (p) {
          var y = p.getAttribute("data-pub-year");
          if (years.indexOf(y) === -1) years.push(y);
        });
        years.sort(function (a, b) {
          return b - a;
        });
        years.forEach(function (y) {
          groups.push({
            label: y,
            items: allPubs.filter(function (p) {
              return p.getAttribute("data-pub-year") === y;
            })
          });
        });
      }
      pubHost.innerHTML = "";
      groups.forEach(function (g) {
        if (!g.items.length) return;
        var section = document.createElement("section");
        section.setAttribute("data-year-group", "");
        var h = document.createElement("h2");
        h.className = "pub-year";
        h.appendChild(document.createTextNode(g.label));
        var n = document.createElement("span");
        n.className = "pub-year__n";
        h.appendChild(n);
        var ul = document.createElement("ul");
        ul.className = "pub-list";
        g.items.sort(byOrder).forEach(function (p) {
          ul.appendChild(p);
        });
        section.appendChild(h);
        section.appendChild(ul);
        pubHost.appendChild(section);
      });
      groupBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-group-by") === state.group ? "true" : "false");
      });
      apply();
    };

    typeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.type = b.getAttribute("data-type-filter");
        apply();
      });
    });
    if (leadBtn)
      leadBtn.addEventListener("click", function () {
        state.lead = !state.lead;
        apply();
      });
    topicBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.topic = b.getAttribute("data-topic-filter");
        apply();
      });
    });
    groupBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.group = b.getAttribute("data-group-by");
        try {
          localStorage.setItem("pubGroup", state.group);
        } catch (e) {}
        build();
      });
    });
    if (search)
      search.addEventListener("input", function () {
        state.q = search.value.trim().toLowerCase();
        apply();
      });

    Array.prototype.forEach.call(document.querySelectorAll("[data-pub-controls]"), function (el) {
      el.hidden = false;
    });
    build();
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains("pub")) target.scrollIntoView();
    }
  }

  /* -------------------------------------------------- CV table of contents */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".cv-toc a"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var sections = tocLinks
      .map(function (a) {
        return document.querySelector(a.getAttribute("href"));
      })
      .filter(Boolean);
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach(function (s) {
      observer.observe(s);
    });
  }

  /* ------------------------------------------- home news: scroll viewport */
  document.querySelectorAll("[data-news-scroll]").forEach(function (box) {
    var list = box.querySelector(".news-list");
    var items = box.querySelectorAll(".news-item");
    var visible = parseInt(box.getAttribute("data-news-visible"), 10) || 5;
    var hint = box.parentNode.querySelector("[data-news-hint]");

    if (!list || items.length <= visible) {
      box.classList.add("is-static");
      box.removeAttribute("tabindex");
      box.removeAttribute("role");
      box.removeAttribute("aria-label");
      return;
    }

    if (hint) {
      var earlier = items.length - visible;
      hint.innerHTML =
        '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>' +
        "<span>Scroll for " + earlier + " earlier update" + (earlier === 1 ? "" : "s") + "</span>";
      hint.hidden = false;
    }

    // Height of the first N entries, plus a faded peek of the next one so it's
    // clear the list continues.
    var fit = function () {
      var peek = parseFloat(getComputedStyle(box).fontSize) * 2.5;
      var height = items[visible].offsetTop - items[0].offsetTop + peek;
      box.style.maxHeight = Math.ceil(height) + "px";
      sync();
    };

    var sync = function () {
      var end = box.scrollHeight - box.clientHeight;
      var atEnd = box.scrollTop >= end - 2;
      box.classList.toggle("is-scrollable", end > 2);
      box.classList.toggle("is-scrolled", box.scrollTop > 2);
      box.classList.toggle("is-at-end", atEnd);
      if (hint) hint.classList.toggle("is-done", atEnd);
    };

    box.addEventListener("scroll", sync, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(fit).observe(list);
    } else {
      window.addEventListener("resize", fit);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  });

  /* --------------------------------------------------------- back to top */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    window.addEventListener(
      "scroll",
      function () {
        toTop.classList.toggle("is-visible", window.scrollY > 600);
      },
      { passive: true }
    );
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------- footer current year */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();

/* Publication figure lightbox */
(function () {
  var box = document.querySelector("[data-lightbox]");
  if (!box || typeof box.showModal !== "function") return;
  var img = box.querySelector(".lightbox__img");
  var cap = box.querySelector(".lightbox__caption");
  var opener = null;
  document.querySelectorAll("[data-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      opener = btn;
      img.src = btn.getAttribute("data-zoom");
      img.alt = "Figure from " + btn.getAttribute("data-zoom-title");
      cap.textContent = btn.getAttribute("data-zoom-title");
      box.showModal();
    });
  });
  box.querySelector("[data-lightbox-close]").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("close", function () {
    img.removeAttribute("src");
    if (opener) opener.focus();
  });
})();

