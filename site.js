(function () {
  var redirects = {
    team: "team.html",
    topic: "index.html#topic",
    problem: "index.html#problem",
    hmw: "index.html#hmw",
    persona: "research.html#persona",
    hero: "index.html#hero",
    video: "video.html",
    how: "index.html#how-it-works",
    "how-it-works": "index.html#how-it-works",
    ladder: "research.html#ladder",
    matrix: "research.html#matrix",
    "value-prop": "research.html#value-prop",
    "business-model": "research.html#business-model",
    "competitor-map": "research.html#competitor-map",
    prototyping: "prototyping.html",
    sketches: "design.html#sketches",
    "concept-views": "design.html#concept",
    concept: "design.html#concept",
    model3d: "prototyping.html#model3d",
    "concept-3d": "prototyping.html#model3d",
    testing: "testing.html",
    "concept-test": "testing.html#concept-test",
    "test-results": "testing.html#test-results",
    results: "testing.html#test-results",
    "project-plan": "plan.html#project-plan",
    plan: "plan.html#week7-plan",
    "week7-plan": "plan.html#week7-plan",
    week10: "plan.html#week10",
    week11: "plan.html#week11",
    week12: "plan.html#week12",
    presentation: "archive.html#presentation",
    references: "archive.html#references",
    archive: "archive.html",
    latest: "index.html#explore"
  };

  var hash = (location.hash || "").replace(/^#/, "");
  if (!hash) return;

  var path = location.pathname.split("/").pop() || "index.html";
  if (path === "" || path === "/") path = "index.html";

  var target = redirects[hash];
  if (!target) return;

  var targetPage = target.split("#")[0];
  var targetHash = target.split("#")[1] || "";

  if (targetPage !== path) {
    location.replace(target + (targetHash ? "" : ""));
  }
})();

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".site-nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

/* Parent-page iframe: click-to-interact so wheel scrolls the site until armed */
(function () {
  document.querySelectorAll("[data-model-embed]").forEach(function (frame) {
    var iframe = frame.querySelector("iframe");
    var btn = frame.querySelector(".model-interact-overlay");
    if (!iframe || !btn) return;

    iframe.style.pointerEvents = "none";

    function arm() {
      frame.classList.add("is-armed");
      iframe.style.pointerEvents = "auto";
      try {
        iframe.contentWindow.postMessage({ type: "spinshelf-arm-camera" }, "*");
      } catch (e) {}
      btn.setAttribute("aria-hidden", "true");
      btn.tabIndex = -1;
    }

    function disarm() {
      frame.classList.remove("is-armed");
      iframe.style.pointerEvents = "none";
      btn.setAttribute("aria-hidden", "false");
      btn.tabIndex = 0;
    }

    btn.addEventListener("click", arm);
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && frame.classList.contains("is-armed")) {
        disarm();
      }
    });
  });
})();
