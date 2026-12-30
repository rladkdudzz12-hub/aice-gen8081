const main = document.getElementById("main");
document.getElementById("brand").textContent = board.brand;
document.getElementById("site").textContent = board.title;

function el(tag, props, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter(Boolean));
  return node;
}
const slidesOf = m => m.slides || [];

// 그림이 있으면 게시판 안에서, 없으면 PDF나 사이트를 새 창으로 엽니다.
function target(m) {
  if (slidesOf(m).length) return { href: "#" + m.id };
  return { href: m.link || m.pdf, target: "_blank", rel: "noopener" };
}
function action(m) {
  return slidesOf(m).length ? "보기" : m.link ? "사이트 열기" : "PDF 열기";
}

function list(word) {
  const box = document.createDocumentFragment();
  const found = materials.filter(m =>
    [m.group, m.label, m.title, m.summary].join(" ").toLowerCase().includes(word.trim().toLowerCase()));
  if (!found.length) box.append(el("p", { textContent: "찾는 자료가 없습니다. 다른 낱말로 검색해 보세요." }));
  for (const group of new Set(found.map(m => m.group))) {
    const items = found.filter(m => m.group === group).map(m =>
      el("li", {}, el("a", { className: "row", ...target(m) },
        el("span", { className: "meta", textContent: m.label || "" }),
        el("div", {}, el("h3", { textContent: m.title }), el("p", { textContent: m.summary || "" })),
        el("span", { className: "go", textContent: action(m) }))));
    box.append(el("h2", { textContent: group }), el("ul", {}, ...items));
  }
  return box;
}

function home() {
  document.title = board.title;
  const now = materials.filter(m => m.today).map(m => {
    const cover = slidesOf(m)[0];
    return el("a", { className: "today" + (cover ? "" : " noimg"), ...target(m) },
      cover && el("img", { src: cover, alt: "" }),
      el("div", {},
        el("span", { className: "meta", textContent: "오늘 수업 · " + (m.label || m.group) }),
        el("h3", { textContent: m.title }),
        el("p", { textContent: m.summary || "" }),
        el("span", { className: "btn", textContent: "교안 " + action(m) })));
  });
  const results = el("div", {}, list(""));
  const search = el("input", { type: "search", placeholder: "교안 검색" });
  search.setAttribute("aria-label", "교안 검색");
  search.addEventListener("input", () => results.replaceChildren(list(search.value)));
  main.replaceChildren(el("h1", { textContent: board.title }), el("p", { textContent: board.notice }),
    ...now, search, results);
}

function detail(m) {
  document.title = m.title + " · " + board.title;
  main.replaceChildren(
    el("a", { href: "#", textContent: "← 전체 교안" }),
    el("p", { className: "meta", textContent: [m.group, m.label].filter(Boolean).join(" · ") }),
    el("h1", { textContent: m.title }),
    el("div", { className: "bar" },
      m.pdf && el("a", { className: "btn", href: m.pdf, download: "", textContent: "PDF 저장" }),
      m.link && el("a", { href: m.link, target: "_blank", rel: "noopener", textContent: "관련 사이트 열기" })),
    ...slidesOf(m).map((src, i) =>
      el("img", { className: "slide", src, alt: m.title + " " + (i + 1) + "쪽" })));
}

function route() {
  const m = materials.find(x => "#" + x.id === location.hash && slidesOf(x).length);
  m ? detail(m) : home();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
