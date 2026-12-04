/* Random tests across chapters. Reuses mcqCard, problemCard, reveal and memeBox from chapter.js. */
(function () {
  const CHAPTERS = [4, 5, 6];   // also list new chapters in test-bank.html
  const PROBLEM_COUNT = 3;
  const MCQ_COUNT = 10;

  const isMcq = new URLSearchParams(location.search).get("type") === "mcq";
  const out = document.getElementById("test-out");
  const info = document.getElementById("test-info");
  const again = document.getElementById("new-test");
  document.getElementById("test-title").textContent = isMcq ? "Random MCQ test" : "Random problem test";
  document.body.dataset.mood = isMcq ? "confused" : "panic";

  const banks = {}, frames = {};

  /* problem test: chapter and example numbers stay hidden until asked for */
  let showSource = false;
  const sourceBtn = el("button", "btn ghost", "");
  sourceBtn.type = "button";
  sourceBtn.style.marginLeft = ".6rem";
  function applySource() {
    sourceBtn.textContent = showSource ? "Hide chapter and number" : "Show chapter and number";
    out.querySelectorAll("[data-full]").forEach(h => h.textContent = showSource ? h.dataset.full : h.dataset.plain);
    out.querySelectorAll(".source-tag").forEach(t => t.hidden = !showSource);
  }
  sourceBtn.addEventListener("click", () => { showSource = !showSource; applySource(); });
  if (!isMcq) again.after(sourceBtn);

  function pool() {
    const list = [];
    CHAPTERS.forEach(ch => {
      const b = banks[ch];
      if (!b) return;
      if (isMcq) {
        // skip questions that point at another question by number: they break when shuffled
        b.mcqs.filter(q => !/Question \d+/.test(q.q)).forEach(q => list.push({ ch, item: q }));
      } else {
        b.problems.forEach(p => list.push({ ch, item: p, from: "problems" }));
        b.hw.forEach(p => list.push({ ch, item: p, from: "homework" }));
      }
    });
    return list;
  }

  function buildProblems(picks) {
    picks.forEach((x, i) => {
      const card = problemCard(x.item, i + 1);
      const name = x.from === "homework"
        ? x.item.heading.replace(/^Problem\s+/, "")
        : x.item.title;
      const h = card.querySelector("h4");
      h.dataset.full = "Question " + (i + 1) + ": " + name;
      // drops "(Ex. 4–4)" / "(Problem 6–19)" from titles and "4-9: " from homework headings
      h.dataset.plain = "Question " + (i + 1) + ": " +
        name.replace(/\s*\((?:Ex\.|Problem)[^)]*\)/, "").replace(/^\d+-\d+:\s*/, "");
      h.after(el("span", "mood-tag source-tag", "Chapter " + x.ch + " " + x.from));
      out.appendChild(card);
    });
  }

  function buildMcqs(picks) {
    const cards = picks.map((x, i) => {
      const card = mcqCard(x.item, i + 1, true);
      out.appendChild(card);
      return card;
    });
    const submit = el("button", "btn", "Submit answers");
    submit.type = "button";
    const score = el("div", "score");
    submit.addEventListener("click", () => {
      let right = 0;
      cards.forEach((c, i) => {
        c.dataset.locked = "1";
        const picked = c.dataset.picked === undefined ? -1 : +c.dataset.picked;
        c._opts.forEach(o => o.classList.remove("picked"));
        if (reveal(c, c._opts, c._item, picked)) right++;
        c.appendChild(el("div", "explain", "From chapter " + picks[i].ch));
      });
      const good = right / cards.length >= 0.7;
      score.textContent = "Score: " + right + " / " + cards.length;
      score.appendChild(memeBox(good ? "good" : "bad", good ? "Exam crushed!" : "Back to the notes, warrior."));
      submit.disabled = true;
    });
    out.append(submit, score);
  }

  function build() {
    out.innerHTML = "";
    const picks = shuffle(pool()).slice(0, isMcq ? MCQ_COUNT : PROBLEM_COUNT);
    if (!picks.length) { out.appendChild(emptyMsg(isMcq ? "questions" : "problems")); return; }
    isMcq ? buildMcqs(picks) : buildProblems(picks);
    applySource();
    typeset(out);
  }

  let started = false;
  function start() {
    if (started) return;
    started = true;
    const missing = CHAPTERS.filter(ch => !banks[ch] || banks[ch].failed.length);
    info.textContent = "Picking " + (isMcq ? MCQ_COUNT + " questions" : PROBLEM_COUNT + " problems") +
      " at random from " + pool().length + " in chapters " + CHAPTERS.join(", ") + "." +
      (missing.length ? " Some files did not load for chapter " + missing.join(", ") + ". Check the file names in test-bank.html." : "");
    again.disabled = false;
    build();
  }

  window.addEventListener("message", e => {
    const d = e.data;
    if (!d || d.type !== "bank" || !frames[d.ch] || e.source !== frames[d.ch].contentWindow) return;
    banks[d.ch] = d;
    if (CHAPTERS.every(ch => banks[ch])) start();
  });

  CHAPTERS.forEach(ch => {
    const f = document.createElement("iframe");
    f.hidden = true;
    f.src = "test-bank.html?ch=" + ch;
    frames[ch] = f;
    document.body.appendChild(f);
  });
  setTimeout(start, 6000);   // don't hang forever if a file is missing

  again.addEventListener("click", () => { build(); window.scrollTo({ top: 0 }); });
})();