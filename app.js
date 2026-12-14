(() => {
  "use strict";

  const STORAGE_KEY = "geulbit-custom-quotes";
  const THEME_KEY = "geulbit-theme";

  /** @typedef {{ id?: string, text: string, author: string, custom?: boolean }} Quote */

  /** @type {Quote[]} */
  const DEFAULT_QUOTES = [
    { text: "시작하는 용기가 전부다.", author: "요한 볼프강 폰 괴테" },
    { text: "천 리 길도 한 걸음부터.", author: "노자" },
    { text: "행동은 모든 성공의 기본 열쇠다.", author: "파블로 피카소" },
    { text: "실패는 성공의 어머니이다.", author: "토머스 에디슨" },
    { text: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤저민 프랭클린" },
    { text: "배움에는 나이가 없다.", author: "플라톤" },
    { text: "작은 기회로부터 위대한 성과가 시작된다.", author: "데모스테네스" },
    { text: "스스로 믿어라. 그러면 남들도 믿게 된다.", author: "괴테" },
    { text: "행복은 습관의 문제다.", author: "아리스토텔레스" },
    { text: "꿈은 이루어진다. 다만 잠을 자지 않을 때.", author: "월트 디즈니" },
    { text: "가장 어두운 밤도 결국 끝나고, 태양은 떠오른다.", author: "빅토르 위고" },
    { text: "변화를 원한다면, 먼저 자신이 변하라.", author: "마하트마 간디" },
    { text: "지식보다 중요한 것은 상상력이다.", author: "알베르트 아인슈타인" },
    { text: "기회는 준비된 자에게 온다.", author: "루이 파스퇴르" },
    { text: "한 번의 미소가 세상을 바꿀 수 있다.", author: "마더 테레사" },
    { text: "천천히 가더라도 멈추지 마라.", author: "공자" },
    { text: "위대한 일은 작은 일의 축적이다.", author: "빈센트 반 고흐" },
    { text: "두려움은 선택의 문제다. 용기도 그렇다.", author: "넬슨 만델라" },
    { text: "당신의 한계는 당신이 정한 것이다.", author: "나폴레온 힐" },
    { text: "지금 이 순간이 가장 중요하다.", author: "에크하르트 톨레" },
  ];

  const els = {
    quoteBlock: document.getElementById("quote-block"),
    quoteText: document.getElementById("quote-text"),
    quoteAuthor: document.getElementById("quote-author"),
    btnNext: document.getElementById("btn-next"),
    btnCopy: document.getElementById("btn-copy"),
    btnShare: document.getElementById("btn-share"),
    status: document.getElementById("status"),
    form: document.getElementById("quote-form"),
    inputText: document.getElementById("input-text"),
    inputAuthor: document.getElementById("input-author"),
    customList: document.getElementById("custom-list"),
    emptyHint: document.getElementById("empty-hint"),
    btnTheme: document.getElementById("btn-theme"),
    themeLabel: document.getElementById("theme-label"),
  };

  /** @type {Quote | null} */
  let currentQuote = null;
  let lastIndex = -1;
  let statusTimer = 0;

  function loadCustomQuotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (q) =>
            q &&
            typeof q.text === "string" &&
            typeof q.author === "string" &&
            q.text.trim() &&
            q.author.trim()
        )
        .map((q) => ({
          id: typeof q.id === "string" ? q.id : crypto.randomUUID(),
          text: q.text.trim(),
          author: q.author.trim(),
          custom: true,
        }));
    } catch {
      return [];
    }
  }

  function saveCustomQuotes(quotes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
  }

  function getAllQuotes() {
    return [...DEFAULT_QUOTES, ...loadCustomQuotes()];
  }

  function setStatus(message) {
    els.status.textContent = message;
    window.clearTimeout(statusTimer);
    if (message) {
      statusTimer = window.setTimeout(() => {
        els.status.textContent = "";
      }, 2400);
    }
  }

  function formatQuote(quote) {
    return `"${quote.text}" — ${quote.author}`;
  }

  function showQuote(quote) {
    currentQuote = quote;
    els.quoteBlock.classList.remove("is-fading");
    // Restart fade animation
    void els.quoteBlock.offsetWidth;
    els.quoteText.textContent = quote.text;
    els.quoteAuthor.textContent = quote.author;
    els.quoteBlock.classList.add("is-fading");
  }

  function pickRandomQuote() {
    const pool = getAllQuotes();
    if (pool.length === 0) return null;

    let index = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && index === lastIndex) {
      index = (index + 1) % pool.length;
    }
    lastIndex = index;
    return pool[index];
  }

  function showNextQuote() {
    const next = pickRandomQuote();
    if (!next) {
      setStatus("표시할 명언이 없습니다.");
      return;
    }
    showQuote(next);
  }

  async function copyQuote() {
    if (!currentQuote) return;
    const text = formatQuote(currentQuote);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setStatus("클립보드에 복사했습니다.");
    } catch {
      setStatus("복사에 실패했습니다. 다시 시도해 주세요.");
    }
  }

  async function shareQuote() {
    if (!currentQuote) return;
    const text = formatQuote(currentQuote);
    const title = "글빛 — 오늘의 명언";

    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        setStatus("공유했습니다.");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") {
          setStatus("공유를 취소했습니다.");
          return;
        }
      }
    }

    const tweetUrl =
      "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
    window.open(tweetUrl, "_blank", "noopener,noreferrer");
    setStatus("트위터 공유 창을 열었습니다.");
  }

  function clearFieldErrors() {
    els.inputText.closest(".field")?.classList.remove("is-invalid");
    els.inputAuthor.closest(".field")?.classList.remove("is-invalid");
  }

  function validateForm() {
    clearFieldErrors();
    const text = els.inputText.value.trim();
    const author = els.inputAuthor.value.trim();
    let ok = true;

    if (!text) {
      els.inputText.closest(".field")?.classList.add("is-invalid");
      ok = false;
    }
    if (!author) {
      els.inputAuthor.closest(".field")?.classList.add("is-invalid");
      ok = false;
    }
    return ok ? { text, author } : null;
  }

  function renderCustomList() {
    const customs = loadCustomQuotes();
    els.customList.replaceChildren();

    if (customs.length === 0) {
      els.emptyHint.hidden = false;
      return;
    }

    els.emptyHint.hidden = true;

    for (const quote of customs) {
      const li = document.createElement("li");
      li.className = "custom-item";
      li.dataset.id = quote.id;

      const body = document.createElement("div");
      const textEl = document.createElement("p");
      textEl.textContent = quote.text;
      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = quote.author;
      body.append(textEl, meta);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger";
      delBtn.textContent = "삭제";
      delBtn.setAttribute(
        "aria-label",
        `"${quote.text}" 명언 삭제`
      );
      delBtn.addEventListener("click", () => deleteCustomQuote(quote.id));

      li.append(body, delBtn);
      els.customList.appendChild(li);
    }
  }

  function addCustomQuote(text, author) {
    const customs = loadCustomQuotes();
    customs.unshift({
      id: crypto.randomUUID(),
      text,
      author,
      custom: true,
    });
    saveCustomQuotes(customs);
    renderCustomList();
    setStatus("명언을 저장했습니다.");
  }

  function deleteCustomQuote(id) {
    const next = loadCustomQuotes().filter((q) => q.id !== id);
    saveCustomQuotes(next);
    renderCustomList();
    setStatus("명언을 삭제했습니다.");
  }

  function onFormSubmit(event) {
    event.preventDefault();
    const data = validateForm();
    if (!data) {
      setStatus("문구와 저자를 모두 입력해 주세요.");
      const firstInvalid = els.form.querySelector(".field.is-invalid input, .field.is-invalid textarea");
      firstInvalid?.focus();
      return;
    }
    addCustomQuote(data.text, data.author);
    els.form.reset();
    clearFieldErrors();
    els.inputText.focus();
  }

  function getTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);

    if (!els.btnTheme || !els.themeLabel) return;

    const isDark = next === "dark";
    els.btnTheme.setAttribute("aria-pressed", String(isDark));
    els.btnTheme.setAttribute(
      "aria-label",
      isDark ? "라이트 테마로 전환" : "다크 테마로 전환"
    );
    els.themeLabel.textContent = isDark ? "라이트" : "다크";
  }

  function toggleTheme() {
    applyTheme(getTheme() === "dark" ? "light" : "dark");
    setStatus(
      getTheme() === "dark" ? "다크 테마로 변경했습니다." : "라이트 테마로 변경했습니다."
    );
  }

  function bindActions() {
    els.btnNext.addEventListener("click", showNextQuote);
    els.btnCopy.addEventListener("click", copyQuote);
    els.btnShare.addEventListener("click", shareQuote);
    els.form.addEventListener("submit", onFormSubmit);
    els.btnTheme?.addEventListener("click", toggleTheme);

    // Enter/Space already activate native buttons; reinforce for clarity on keydown when focused
    for (const btn of [els.btnNext, els.btnCopy, els.btnShare, els.btnTheme]) {
      if (!btn) continue;
      btn.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          // Let the browser fire click for buttons; only prevent Space scroll
          if (event.key === " ") event.preventDefault();
        }
      });
    }
  }

  function init() {
    if (
      !els.quoteText ||
      !els.quoteAuthor ||
      !els.btnNext ||
      !els.form
    ) {
      return;
    }
    applyTheme(getTheme());
    bindActions();
    renderCustomList();
    showNextQuote();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
