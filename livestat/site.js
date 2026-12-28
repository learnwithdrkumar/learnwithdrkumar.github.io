/* Builds the parts every page shares, from the list in chapters.js. */
{
  const root = document.body.dataset.root ?? "../", page = document.body.dataset.page;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const link = slug => root + slug + "/index.html";
  const all = SITE.parts.flatMap(p => p.chapters.map(c => Object.assign(c, { part: p })));
  all.forEach((c, i) => c.n = i + 1);
  const order = all;
  const name = c => `Chapter ${c.n}: ${c.title}`;
  const fill = (sel, html) => { const e = document.querySelector(sel); if (e) e.innerHTML = html; };

  document.body.insertAdjacentHTML("afterbegin", `<header class="top"><div class="in"><a class="logo" href="${root}index.html">${esc(SITE.title)}</a><nav aria-label="Main"><a href="${root}index.html">Home</a><a href="${root}index.html#chapters">Chapters</a></nav></div></header>`);
  document.body.insertAdjacentHTML("beforeend", `<footer class="band"><div class="in"><p class="free">Free for every learner and educator. When we learn together, humanity grows together.</p><p><b>${esc(SITE.title)}</b>: ${esc(SITE.subtitle)}<br>© <a href="${root}../index.html">${esc(SITE.author)}</a>. Free to use for teaching and learning.<br>Please don’t republish without permission.</p><p><a href="${root}index.html#instructors">Free resources for instructors</a><br>The data are invented for teaching.</p></div></footer>`);

  // Main page: one button for each chapter
  const card = c => { const t = c.ready ? "a" : "div";
    return `<${t} class="ch"${c.ready ? ` href="${link(c.slug)}"` : ""}><b class="n">${c.n}</b><b>${esc(c.title)}${c.optional ? " <span>(optional)</span>" : ""}</b><small>${esc(c.topics)}</small><i>${c.ready ? "Open chapter" : "Coming soon"}</i></${t}>`; };
  fill("#list", SITE.parts.map((p, i) => `<div class="part"><div><h3>Part ${i + 1}: ${esc(p.name)}</h3><p>${esc(p.question)}</p></div><div class="chs">${p.chapters.map(card).join("")}</div></div>`).join(""));

  // Chapter pages: title, and Previous / Home / Next
  const at = order.findIndex(c => c.slug === page), me = order[at];
  if (me) {
    if (me.n) document.title = `${me.title} | ${SITE.title}`;
    fill("#name", esc(me.title));
    fill("#place", me.n ? `Chapter ${me.n} · Part ${SITE.parts.indexOf(me.part) + 1}: ${esc(me.part.name)}${me.optional ? " · Optional" : ""}` : "");
    fill("#topics", esc(me.topics || ""));
    const step = (c, w) => !c ? "<span></span>" : c.ready ? `<a class="btn" href="${link(c.slug)}" aria-label="${w}: ${esc(name(c))}">${w}</a>` : `<span class="off">${w}: ${esc(c.title)}<br>Coming soon</span>`;
    document.querySelector("main").insertAdjacentHTML("beforeend", `<nav class="band navy" aria-label="Chapter"><div class="in narrow pn">${step(order[at - 1], "Previous")}<a class="btn" href="${root}index.html">Home</a>${step(order[at + 1], "Next")}</div></nav>`);
  }

  // Copy button beside the AI prompt
  const copy = document.getElementById("copy");
  if (copy) copy.onclick = async () => {
    const box = document.getElementById("prompt"), say = t => document.getElementById("copied").textContent = t;
    let ok = false;
    try { await navigator.clipboard.writeText(box.textContent); ok = true; }
    catch { const r = document.createRange(); r.selectNodeContents(box); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); try { ok = document.execCommand("copy"); } catch {} }
    say(ok ? "Copied. Now paste it into your AI assistant." : "The prompt is selected. Press Ctrl+C, or Cmd+C on a Mac, to copy it.");
  };
  // A QR code opens a page at one section. Go there again once the buttons and charts have their size.
  if (location.hash === "#practice") addEventListener("load", () => document.getElementById("practice")?.scrollIntoView());
}
