/* "Test yourself" cards on the home page. Load after script.js (reuses memeImg). */
(function () {
  const TESTS = [
    { type: "problems", title: "Random problem test", mood: "panic", tag: "3 problems",
      text: "Three random problems from the problem and homework banks of chapters 4, 5 and 6." },
    { type: "mcq", title: "Random MCQ test", mood: "confused", tag: "10 questions",
      text: "Ten random multiple choice questions from chapters 4, 5 and 6, with a score at the end." }
  ];
  const box = document.getElementById("tests");
  TESTS.forEach(t => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.mood = t.mood;

    const link = document.createElement("a");
    link.href = "chapters/test.html?type=" + t.type;
    link.style.cssText = "color:inherit;text-decoration:none;display:flex;flex-direction:column;flex:1";

    const meme = document.createElement("div");
    meme.className = "card-meme";
    meme.appendChild(memeImg("memes/" + t.mood + ".png", t.mood));

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML =
      '<span class="mood-tag">' + t.tag + "</span>" +
      "<h3>" + t.title + "</h3>" +
      "<p>" + t.text + "</p>" +
      '<div class="card-footer"><span class="start">Start test</span></div>';

    link.append(meme, body);
    card.appendChild(link);
    box.appendChild(card);
  });
})();
