(function () {
  var redirects = {
    team: "index.html#team",
    topic: "index.html#topic",
    problem: "index.html#problem",
    hmw: "index.html#hmw",
    persona: "index.html#persona",
    hero: "index.html#hero",
    ladder: "research.html#ladder",
    matrix: "research.html#matrix",
    "value-prop": "research.html#value-prop",
    "business-model": "research.html#business-model",
    "competitor-map": "research.html#competitor-map",
    prototyping: "design.html#prototyping",
    sketches: "design.html#sketches",
    model3d: "design.html#model3d",
    "concept-3d": "design.html#concept-3d",
    testing: "testing.html#testing",
    "concept-test": "testing.html#concept-test",
    "test-results": "testing.html#test-results",
    "project-plan": "plan.html#project-plan",
    plan: "plan.html#week7-plan",
    "week7-plan": "plan.html#week7-plan",
    week10: "plan.html#week10",
    week11: "plan.html#week11",
    week12: "plan.html#week12",
    presentation: "archive.html#presentation",
    references: "archive.html#references",
    archive: "archive.html"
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
