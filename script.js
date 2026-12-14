const state = { query: "", players: new Set(), tags: new Set(), sort: "added-asc" };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const PLAYER_FILTERS = ["1PL", "2PL", "3PL", "4PL", "5PL〜"];
const PRESET_TAGS = ["タイマン", "R18"];

function chipButtons(el, values, set) {
  el.innerHTML = "";
  [...new Set(values.filter(Boolean))].forEach((v) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = v;
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      set.has(v) ? set.delete(v) : set.add(v);
      b.setAttribute("aria-pressed", String(set.has(v)));
      render();
    };
    el.appendChild(b);
  });
}

function playerRange(s) {
  const text = String(s.players || "");
  if (/複数人可|人数可変|可変/.test(text)) return { min: 1, max: Infinity };
  const nums = text.match(/\d+/g)?.map(Number) || [];
  if (!nums.length) return null;
  const openEnded = nums.length === 1 && /〜|~|以上/.test(text);
  const min = /タイマン可能/.test(text) ? 1 : Math.min(...nums);
  return { min, max: openEnded ? Infinity : Math.max(...nums) };
}
function matchesPlayer(s, filter) {
  const range = playerRange(s);
  if (!range) return s.players === filter;
  if (filter === "5PL〜") return range.max >= 5;
  const n = Number(filter.replace(/\D/g, ""));
  return range.min <= n && n <= range.max;
}
function hasTag(s, tag) {
  if ((s.tags || []).includes(tag)) return true;
  if (tag === "R18" && s.age === "R18") return true;
  if (tag === "タイマン") {
    const range = playerRange(s);
    return !!range && range.min === 1 && range.max === 1;
  }
  return false;
}
function matches(s) {
  const q = state.query.trim().toLowerCase();
  if (q && !`${s.title} ${s.author || ""}`.toLowerCase().includes(q)) return false;
  if (state.players.size && ![...state.players].some((f) => matchesPlayer(s, f))) return false;
  if (state.tags.size && ![...state.tags].some((t) => hasTag(s, t))) return false;
  return true;
}

function timeHours(s) {
  const m = String(s.time || "").match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}
function sortList(list) {
  const arr = [...list];
  const byIndex = (a, b) => SCENARIOS.indexOf(a) - SCENARIOS.indexOf(b);
  switch (state.sort) {
    case "added-desc": return arr.reverse();
    case "name": return arr.sort((a, b) => a.title.localeCompare(b.title, "ja") || byIndex(a, b));
    case "time-asc": return arr.sort((a, b) => (timeHours(a) ?? Infinity) - (timeHours(b) ?? Infinity) || byIndex(a, b));
    case "time-desc": return arr.sort((a, b) => (timeHours(b) ?? -Infinity) - (timeHours(a) ?? -Infinity) || byIndex(a, b));
    case "players-asc": return arr.sort((a, b) => (playerRange(a)?.min ?? Infinity) - (playerRange(b)?.min ?? Infinity) || byIndex(a, b));
    case "players-desc": return arr.sort((a, b) => (playerRange(b)?.min ?? -Infinity) - (playerRange(a)?.min ?? -Infinity) || byIndex(a, b));
    default: return arr;
  }
}

function render() {
  const list = sortList(SCENARIOS.filter(matches));
  const active = state.players.size + state.tags.size;
  $("filterBadge").hidden = !active;
  $("filterBadge").textContent = active;
  $("count").textContent = `${list.length}件`;
  $("empty").hidden = list.length > 0;
  $("cards").innerHTML = list.map((s) => {
    const i = SCENARIOS.indexOf(s);
    const thumb = (s.images && s.images[0]) || s.image;
    const visual = thumb
      ? `<img src="${esc(thumb)}" alt="" loading="lazy">`
      : `<span class="placeholder" aria-hidden="true">${esc((s.title || "?").slice(0, 1))}</span>`;
    return `<button class="card" type="button" data-index="${i}">${visual}
      <span class="card-body" style="display:block">
        <h2>${esc(s.title)}</h2>
        ${s.author ? `<span class="author">${esc(s.author)}</span>` : ""}
        <span class="meta" style="display:block">${esc(s.players || "")}</span>
        <span class="chips">${[s.time, ...(s.tags || []).filter((t) => !["短編", "中編", "長編"].includes(t))]
          .filter(Boolean).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</span>
      </span></button>`;
  }).join("");
  document.querySelectorAll(".card").forEach((c) =>
    c.onclick = () => openModal(SCENARIOS[Number(c.dataset.index)]));
}

function openModal(s) {
  $("modalTitle").textContent = s.title || "";
  $("modalAuthor").textContent = s.author || "";
  $("modalTags").innerHTML = (s.tags || [])
    .filter((t) => !["短編", "中編", "長編"].includes(t))
    .map((t) => `<span class="chip">${esc(t)}</span>`).join("");
  const rows = [["人数", s.players], ["プレイ時間", s.time], ["舞台", s.stage],
    ["推奨技能", s.skills], ["ロスト率", s.lost], ["年齢制限", s.age]]
    .filter(([, v]) => v);
  $("modalSpecs").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  $("modalSpecs").hidden = !rows.length;
  $("modalSummary").textContent = s.summary || "";
  setupGallery(s.images && s.images.length ? s.images : (s.image ? [s.image] : []));
  const link = $("modalLink");
  link.hidden = !s.link; if (s.link) link.href = s.link;
  $("modal").hidden = false;
  document.body.style.overflow = "hidden";
}
function setupGallery(images) {
  const gallery = $("gallery"), track = $("galleryTrack");
  gallery.hidden = !images.length;
  track.innerHTML = images.map((src, i) =>
    `<img src="${esc(src)}" alt="トレーラー画像 ${i + 1} / ${images.length}" loading="lazy">`).join("");
  track.scrollLeft = 0;
  const multi = images.length > 1;
  $("galleryPrev").hidden = !multi;
  $("galleryNext").hidden = !multi;
  $("galleryCount").hidden = !multi;
  $("galleryDots").innerHTML = multi
    ? images.map((_, i) => `<button type="button" aria-label="${i + 1}枚目へ"></button>`).join("")
    : "";
  const update = () => {
    const i = Math.min(images.length - 1,
      Math.max(0, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
    $("galleryCount").textContent = `${i + 1} / ${images.length}`;
    [...$("galleryDots").children].forEach((d, j) =>
      d.setAttribute("aria-current", String(i === j)));
  };
  track.onscroll = update;
  const go = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  $("galleryPrev").onclick = () => go(-1);
  $("galleryNext").onclick = () => go(1);
  [...$("galleryDots").children].forEach((d, i) =>
    d.onclick = () => track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" }));
  update();
}
function closeModal() { $("modal").hidden = true; document.body.style.overflow = ""; }

$("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("filterToggle").onclick = () => {
  const p = $("filterPanel"); p.hidden = !p.hidden;
  $("filterToggle").setAttribute("aria-expanded", String(!p.hidden));
};
$("clearFilters").onclick = () => {
  state.players.clear(); state.tags.clear();
  document.querySelectorAll(".chip[aria-pressed]").forEach((c) => c.setAttribute("aria-pressed", "false"));
  render();
};
document.querySelectorAll("[data-close]").forEach((el) => el.onclick = closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

chipButtons($("playerFilters"), PLAYER_FILTERS, state.players);
chipButtons($("tagFilters"),
  [...PRESET_TAGS,
   ...SCENARIOS.flatMap((s) => (s.tags || []).filter((t) => !["短編", "中編", "長編"].includes(t))).sort()],
  state.tags);
$("updated").textContent = "最終更新日：" + new Date(document.lastModified)
  .toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" });
render();
