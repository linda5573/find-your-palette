const questions = [
  {
    kicker: "FIRST, LET’S TALK TIME",
    title: "Where do you feel drawn?",
    subtitle: "No need to know the dates. Choose the chapter that feels interesting—or let us surprise you.",
    key: "era",
    options: [
      { value: "ancient", label: "Ancient worlds", description: "Myths, rituals, and the art of early civilizations", symbol: "◉" },
      { value: "renaissance", label: "The Renaissance", description: "Big ideas, human stories, and a fresh perspective", symbol: "✳" },
      { value: "nineteenth", label: "The 19th century", description: "Changing cities, vivid light, and modern life", symbol: "☼" },
      { value: "modern", label: "Modern art", description: "New ways of seeing, making, and thinking", symbol: "◒" },
      { value: "contemporary", label: "Art being made today", description: "Living artists and the world around us", symbol: "↗" },
      { value: "surprise", label: "Surprise me", description: "I’m open to wherever this takes me", symbol: "?" },
    ],
  },
  {
    kicker: "FOLLOW YOUR EYE",
    title: "What do you notice first?",
    subtitle: "Go with your gut. You can pick one that feels most like you.",
    key: "lens",
    options: [
      { value: "color", label: "Color & light", description: "Atmosphere, mood, and the way a scene glows", symbol: "◉" },
      { value: "ideas", label: "Big ideas", description: "Symbols, stories, and questions beneath the surface", symbol: "✳" },
      { value: "people", label: "People & portraits", description: "Faces, identity, and the lives in a painting", symbol: "◌" },
      { value: "everyday", label: "Everyday moments", description: "Ordinary places made worth looking at", symbol: "⌂" },
      { value: "form", label: "Shape & materials", description: "Unexpected forms and how things are made", symbol: "◒" },
    ],
  },
  {
    kicker: "MAKE IT YOUR KIND OF LEARNING",
    title: "How do you like to explore?",
    subtitle: "We’ll use this to point you toward resources that fit your rhythm.",
    key: "format",
    options: [
      { value: "look", label: "Let me look closely", description: "Images, museum collections, and visual details", symbol: "◉" },
      { value: "read", label: "I like a good read", description: "Essays and stories I can take at my own pace", symbol: "≋" },
      { value: "watch", label: "Show me a video", description: "A friendly voice to guide the way", symbol: "▷" },
      { value: "mix", label: "A little bit of everything", description: "Keep it varied and follow the thread", symbol: "✳" },
    ],
  },
  {
    kicker: "A LAST LITTLE THING",
    title: "What feels like a good pace?",
    subtitle: "A small, regular window of time can take you a long way.",
    key: "pace",
    options: [
      { value: "15", label: "A few minutes", description: "About 15 minutes a week", symbol: "◷" },
      { value: "30", label: "A little breathing room", description: "About 30 minutes a week", symbol: "◷" },
      { value: "60", label: "I’m ready to dive in", description: "About an hour a week", symbol: "◷" },
    ],
  },
];

const movements = [
  {
    name: "Impressionism", period: "1860s–1880s", era: "nineteenth", lenses: ["color", "everyday"],
    summary: "Artists chased fleeting light and modern life, painting what a moment felt like rather than every detail.",
    artists: "Claude Monet · Berthe Morisot · Edgar Degas",
  },
  {
    name: "Renaissance", period: "14th–16th c.", era: "renaissance", lenses: ["ideas", "people"],
    summary: "A flourishing of art, science, and humanist thought reshaped how artists pictured the world and our place in it.",
    artists: "Sandro Botticelli · Leonardo da Vinci · Sofonisba Anguissola",
  },
  {
    name: "Surrealism", period: "1920s–1940s", era: "modern", lenses: ["ideas", "form"],
    summary: "Dreams, chance, and the unconscious opened strange new doors beyond what reason could explain.",
    artists: "Leonora Carrington · René Magritte · Remedios Varo",
  },
  {
    name: "Ancient Egyptian art", period: "c. 3000–30 BCE", era: "ancient", lenses: ["ideas", "people"],
    summary: "Images made for life, death, and devotion followed a rich visual language built to endure for eternity.",
    artists: "The artisans of Deir el-Medina · Thutmose · Unknown makers",
  },
  {
    name: "Contemporary art", period: "1970s–today", era: "contemporary", lenses: ["form", "ideas"],
    summary: "Artists use all kinds of materials and media to question, reimagine, and respond to the world we share.",
    artists: "Yayoi Kusama · El Anatsui · Kara Walker",
  },
  {
    name: "Post-Impressionism", period: "1880s–early 1900s", era: "nineteenth", lenses: ["color", "form"],
    summary: "Artists took Impressionism’s color and freedom in more personal directions, building new worlds from feeling and form.",
    artists: "Vincent van Gogh · Paul Cézanne · Georges Seurat",
  },
  {
    name: "Cubism", period: "1907–1914", era: "modern", lenses: ["form", "ideas"],
    summary: "By showing several viewpoints at once, Cubist artists asked us to rethink what a picture can hold.",
    artists: "Pablo Picasso · Georges Braque · Juan Gris",
  },
  {
    name: "Baroque", period: "17th century", era: "renaissance", lenses: ["color", "people"],
    summary: "Theatrical light, movement, and emotion brought viewers right into the drama of a scene.",
    artists: "Artemisia Gentileschi · Rembrandt van Rijn · Diego Velázquez",
  },
  {
    name: "Impressionism", period: "1860s–1880s", era: "surprise", lenses: ["color", "everyday"],
    summary: "A vivid first stop: follow artists who caught sunlight, city life, and the beauty of a passing moment.",
    artists: "Claude Monet · Berthe Morisot · Edgar Degas",
  },
];

const resources = [
  {
    type: "Explore a collection",
    title: "The Met: Heilbrunn Timeline",
    description: "A wide-ranging, illustrated guide connecting art across time and place.",
    url: "https://www.metmuseum.org/toah/",
    formats: ["look", "mix"],
  },
  {
    type: "Learn through looking",
    title: "Smarthistory",
    description: "Accessible essays and close-looking guides made by art historians.",
    url: "https://smarthistory.org/",
    formats: ["read", "look", "mix"],
  },
  {
    type: "Watch & discover",
    title: "Khan Academy: Art History",
    description: "Free video lessons that make artworks and their context approachable.",
    url: "https://www.khanacademy.org/humanities/art-history",
    formats: ["watch", "mix"],
  },
  {
    type: "Take a closer look",
    title: "MoMA: Art terms & ideas",
    description: "Short introductions to modern and contemporary art, artists, and ideas.",
    url: "https://www.moma.org/learn/moma_learning/",
    formats: ["look", "read"],
  },
];

const answers = {};
let currentQuestion = 0;

const quizView = document.querySelector("#quiz");
const resultsView = document.querySelector("#results");
const homeSections = [...document.querySelectorAll("body > header, body > main, body > footer.site-footer")];
const questionContent = document.querySelector("#question-content");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");

function showQuiz() {
  homeSections.forEach((section) => { section.hidden = true; });
  resultsView.hidden = true;
  quizView.hidden = false;
  document.body.classList.add("is-immersed");
  currentQuestion = 0;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  quizView.hidden = true;
  resultsView.hidden = true;
  homeSections.forEach((section) => { section.hidden = false; });
  document.body.classList.remove("is-immersed");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const step = currentQuestion + 1;
  const percent = Math.round((step / questions.length) * 100);
  document.querySelector("#progress-step").textContent = `${String(step).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  backButton.disabled = currentQuestion === 0;
  nextButton.disabled = !answers[question.key];
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Create my path <span aria-hidden="true">↗</span>'
    : 'Continue <span aria-hidden="true">→</span>';

  questionContent.innerHTML = `
    <p class="question-kicker">${question.kicker}</p>
    <h1 class="question-title" id="quiz-title">${question.title}</h1>
    <p class="question-subtitle">${question.subtitle}</p>
    <div class="choices-grid" role="group" aria-label="${question.title}">
      ${question.options.map((option) => `
        <button class="choice-card" type="button" aria-pressed="${answers[question.key] === option.value}" data-answer="${option.value}">
          <span class="choice-symbol" aria-hidden="true">${option.symbol}</span>
          <span><span class="choice-label">${option.label}</span><span class="choice-description">${option.description}</span></span>
        </button>
      `).join("")}
    </div>`;

  questionContent.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      answers[question.key] = button.dataset.answer;
      questionContent.querySelectorAll("[data-answer]").forEach((choice) => {
        choice.setAttribute("aria-pressed", String(choice === button));
      });
      nextButton.disabled = false;
    });
  });
}

function getRecommendations() {
  const era = answers.era === "surprise" ? "surprise" : answers.era;
  const scored = movements.map((movement, index) => {
    let score = movement.lenses.includes(answers.lens) ? 2 : 0;
    if (movement.era === era) score += 4;
    if (answers.era === "surprise" && movement.era === "surprise") score += 4;
    return { ...movement, score, originalIndex: index };
  });
  const matches = scored.sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex);
  const selected = matches.slice(0, 3);
  if (new Set(selected.map((movement) => movement.name)).size < 3) {
    const seen = new Set();
    return matches.filter((movement) => {
      if (seen.has(movement.name)) return false;
      seen.add(movement.name);
      return true;
    }).slice(0, 3);
  }
  return selected;
}

function getPaceLabel() {
  return { 15: "15 minutes", 30: "30 minutes", 60: "1 hour" }[answers.pace];
}

function getWeekPlans(recommended) {
  const first = recommended[0];
  const second = recommended[1];
  const third = recommended[2];
  return [
    { title: `Meet ${first.name}`, detail: `Begin with one artwork from ${first.name}. Notice what your eye finds before reading its story.` },
    { title: `Look a little closer`, detail: `Explore ${first.artists.split(" · ")[0]} and one more artist. Compare the choices they make.` },
    { title: `Follow a new thread`, detail: `Step into ${second.name}. What feels connected—and what surprises you?` },
    { title: `Make it your own`, detail: `Visit ${third.name}. Choose one work to save, sketch, describe, or share with someone.` },
  ];
}

function createResults() {
  const recommended = getRecommendations();
  const suggestedResources = [...resources]
    .sort((a, b) => Number(b.formats.includes(answers.format)) - Number(a.formats.includes(answers.format)))
    .slice(0, 3);
  const weeks = getWeekPlans(recommended);
  const eraLabel = questions[0].options.find((option) => option.value === answers.era)?.label;
  const lensLabel = questions[1].options.find((option) => option.value === answers.lens)?.label;
  const formatLabel = questions[2].options.find((option) => option.value === answers.format)?.label;

  document.querySelector("#results-content").innerHTML = `
    <div class="results-content">
      <section class="results-hero">
        <p class="eyebrow">YOUR PERSONAL ART HISTORY PATH</p>
        <h1 id="results-title">Start with what catches your eye.</h1>
        <p>Your interests in ${lensLabel.toLowerCase()} and ${eraLabel.toLowerCase()} are a lovely place to begin. Here’s a flexible route made for your curiosity—follow it in order, or wander wherever a detail takes you.</p>
        <div class="interest-chips">
          <span class="interest-chip">${eraLabel}</span>
          <span class="interest-chip">${lensLabel}</span>
          <span class="interest-chip">${formatLabel}</span>
        </div>
      </section>

      <section class="results-section" aria-labelledby="movement-heading">
        <div class="results-section-heading">
          <div><p class="eyebrow">A FEW PLACES TO BEGIN</p><h2 id="movement-heading">Your art-history matches</h2></div>
          <p>Three doors. Pick whichever one opens.</p>
        </div>
        <div class="movement-grid">
          ${recommended.map((movement, index) => `
            <article class="movement-card">
              <div class="movement-swatch swatch-${index}" aria-hidden="true"></div>
              <div class="movement-period"><span>${movement.period}</span><span>0${index + 1}</span></div>
              <h3>${movement.name}</h3>
              <p>${movement.summary}</p>
              <div class="artist-line"><strong>Artists to meet:</strong> ${movement.artists}</div>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="results-section" aria-labelledby="roadmap-heading">
        <div class="results-section-heading">
          <div><p class="eyebrow">A GENTLE FIRST MONTH</p><h2 id="roadmap-heading">Your four-week roadmap</h2></div>
          <p>About ${getPaceLabel()} a week · entirely at your pace</p>
        </div>
        <div class="roadmap">
          ${weeks.map((week, index) => `
            <article class="roadmap-week">
              <span class="week-label">WEEK 0${index + 1}</span>
              <h3>${week.title}</h3>
              <p>${week.detail}</p>
              <span class="week-time">↗ ${getPaceLabel()} is plenty</span>
            </article>
          `).join("")}
        </div>
        <p class="roadmap-note">There’s no test at the end. Just more things to love.</p>
      </section>

      <section class="results-section" aria-labelledby="resources-heading">
        <div class="results-section-heading">
          <div><p class="eyebrow">TRUSTED PLACES TO KEEP GOING</p><h2 id="resources-heading">Good guides, no gatekeeping</h2></div>
          <p>Free resources from museums and art educators.</p>
        </div>
        <div class="resource-list">
          ${suggestedResources.map((resource) => `
            <article class="resource-card">
              <span class="resource-type">${resource.type}</span>
              <h3>${resource.title}</h3>
              <p>${resource.description}</p>
              <a href="${resource.url}" target="_blank" rel="noopener noreferrer">Explore resource <span aria-hidden="true">↗</span></a>
            </article>
          `).join("")}
        </div>
      </section>
      <div class="results-actions">
        <button class="button button-dark" id="restart-button">Make another path <span aria-hidden="true">↻</span></button>
        <button class="button button-outline" id="home-button">Back to the beginning <span aria-hidden="true">↑</span></button>
      </div>
    </div>`;
  quizView.hidden = true;
  resultsView.hidden = false;
  document.body.classList.add("is-immersed");
  document.querySelector("#restart-button").addEventListener("click", () => {
    Object.keys(answers).forEach((key) => delete answers[key]);
    showQuiz();
  });
  document.querySelector("#home-button").addEventListener("click", showHome);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-start-quiz]").forEach((button) => button.addEventListener("click", showQuiz));
document.querySelectorAll("[data-exit-quiz]").forEach((button) => button.addEventListener("click", (event) => {
  event.preventDefault();
  showHome();
}));

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (!answers[questions[currentQuestion].key]) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    createResults();
  }
});

document.querySelector("#retake-button").addEventListener("click", () => {
  Object.keys(answers).forEach((key) => delete answers[key]);
  showQuiz();
});
