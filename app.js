(() => {
  const DATA = window.REVIEW_DATA;
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toast = document.getElementById("toast");
  const headerCountdown = document.getElementById("exam-countdown");
  const quickModeButton = document.getElementById("quick-mode-button");
  const globalSearchButton = document.getElementById("global-search-button");
  const creditsButton = document.getElementById("credits-button");

  if (!DATA || !app) {
    if (app) {
      app.innerHTML = '<div class="empty-state"><strong>资料没有加载成功</strong>请刷新页面后重试。</div>';
    }
    return;
  }

  window.addEventListener("error", () => {
    if (!app.innerHTML.trim()) {
      app.innerHTML = '<div class="empty-state"><strong>页面启动失败</strong>请刷新一次；如果仍失败，请把手机型号和浏览器告诉帅齐。</div>';
    }
  });
  window.addEventListener("unhandledrejection", () => {
    if (!app.innerHTML.trim()) {
      app.innerHTML = '<div class="empty-state"><strong>页面启动失败</strong>请刷新一次；如果仍失败，请把手机型号和浏览器告诉帅齐。</div>';
    }
  });

  const STORAGE_KEY = DATA.meta.storageKey;
  const defaultState = {
    version: DATA.meta.version,
    taskDone: {},
    taskMoves: {},
    questionStatus: {},
    pointStatus: {},
    formulaMastered: {},
    notes: {},
    mode: "standard",
    cheerIndex: 0,
    timer: {
      subject: "algebra",
      duration: 7200,
      remaining: 7200,
      running: false,
      endAt: null
    }
  };

  const pointsById = new Map(DATA.points.map((item) => [item.id, item]));
  const questionsById = new Map(DATA.questions.map((item) => [item.id, item]));
  const daysByDate = new Map(DATA.days.map((item) => [item.date, item]));

  let state = loadState();
  let currentRoute = (location.hash || "#today").slice(1);
  let selectedPlanDate = scheduleDayForNow().date;
  let selectedTodayDate = scheduleDayForNow().date;
  let flashFormulaId = null;
  let flashRevealed = false;
  let searchTimer = null;
  let pointLimit = 12;
  let formulaLimit = 12;

  const ui = {
    pointSearch: "",
    pointSubject: "all",
    pointPriority: "all",
    pointChapter: "all",
    formulaSearch: "",
    formulaSubject: "all",
    formulaPriority: "all",
    formulaChapter: "all",
    examBankFilter: "all",
    examQuestionLimit: 6,
    sprintQuestionLimit: 4
  };

  const CHEER_QUOTES = [
    {
      title: "先做完这一小题，再想下一题",
      text: "晶晶宝宝，现在只打开今天保底任务里的第一题。不需要一次把整章弄完，先把眼前这一题做出来。",
      tag: "立即行动"
    },
    {
      title: "不会不是失败，是在帮红题本省时间",
      text: "卡住超过两分钟就点开答案看第一步，然后关掉答案自己重写。标记“不会”不会丢人，它会让后面的复习更准。",
      tag: "别硬耗"
    },
    {
      title: "今天只要留下 3 个勾",
      text: "完成标准不是“感觉学了很久”，而是任务卡上出现完成勾、红题本写下一句错因、对应题能独立再做一次。",
      tag: "看完成标准"
    },
    {
      title: "公式背会不等于会做题",
      text: "看到公式先问自己：什么时候用、第一步写什么、最容易漏什么。答得出来，再去做对应题。",
      tag: "条件记忆"
    },
    {
      title: "拖拖拉拉也没关系，先按开始",
      text: "只给自己五分钟：点开一张微讲义或一道题。五分钟后还想休息可以停，但不要连第一页都不打开。",
      tag: "五分钟启动"
    },
    {
      title: "你不是一个人在复习",
      text: "帅齐把题、步骤和每天该做什么都放在这里了。你只需要照着卡片一项一项打勾，不要自己重新找资料。",
      tag: "专属安排"
    },
    {
      title: "做对一题，比收藏十套卷更有用",
      text: "今天不追求看很多内容。独立做对一题、重做红题一题、说清一张公式，就是实际进度。",
      tag: "减少选择"
    },
    {
      title: "实在没精神就切到保底模式",
      text: "不用因为状态不好就整天放弃。切换“今天很累”，完成 1—2 个最短任务，也比空着更靠近考试。",
      tag: "弹性计划"
    },
    {
      title: "最爱你的帅齐在给你加油",
      text: "只爱你最爱你晶晶宝宝。今天把能拿的分拿稳，剩下的交给一步一步来。",
      tag: "甜蜜彩蛋"
    }
  ];

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || saved.version !== defaultState.version) return cloneState(defaultState);
      return {
        ...cloneState(defaultState),
        ...saved,
        timer: { ...defaultState.timer, ...(saved.timer || {}) }
      };
    } catch {
      return cloneState(defaultState);
    }
  }

  function cloneState(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function parseDate(iso) {
    return new Date(`${iso}T00:00:00`);
  }

  function localISO(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function scheduleDayForNow() {
    const today = localISO();
    if (today <= DATA.days[0].date) return DATA.days[0];
    if (today >= DATA.days[DATA.days.length - 1].date) return DATA.days[DATA.days.length - 1];
    return daysByDate.get(today) || DATA.days[0];
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function subjectLabel(subject, short = false) {
    if (subject === "both") return "两科";
    const item = DATA.subjects[subject];
    return short ? item.short : item.label;
  }

  function pointVideoUrl(item) {
    const textbook = item.subject === "analysis" ? "华东师大 数学分析 第六版" : "陈志杰 高等代数与解析几何";
    const query = `${textbook} ${item.chapter} ${item.section} ${item.title}`;
    return `https://search.bilibili.com/all?keyword=${encodeURIComponent(query)}`;
  }

  function questionSourceInfo(question) {
    switch (question.sourceType) {
      case "exam": return { className: "exam", text: "本校 2025 期末真题", short: "本校期末" };
      case "past_final": return { className: "exam", text: "本校历年期末真题", short: "历年期末" };
      case "midterm": return { className: "midterm", text: "本校历年期中真题", short: "本校期中" };
      case "teacher": return { className: "teacher", text: "老师复习资料重点", short: "老师重点" };
      case "similar": return { className: "textbook", text: "同类院校同型题", short: "同类同型" };
      case "transfer": return { className: "transfer", text: "配套迁移题", short: "迁移练习" };
      default: return { className: "simulated", text: "模拟练习", short: "模拟练习" };
    }
  }

  function taskDate(task) {
    return state.taskMoves[task.id] || task.date;
  }

  function taskDateById(id) {
    const item = DATA.tasks.find((task) => task.id === id);
    return item ? taskDate(item) : "";
  }

  function tasksForDate(date) {
    return DATA.tasks
      .filter((item) => taskDate(item) === date && taskMatchesMode(item))
      .sort((a, b) => tierRank(a.tier) - tierRank(b.tier));
  }

  function taskMatchesMode(task) {
    if (state.mode === "sprint") return true;
    if (state.mode === "core") return task.tier === "core";
    return task.tier !== "bonus";
  }

  function tierRank(tier) {
    return { core: 0, standard: 1, bonus: 2 }[tier] ?? 9;
  }

  function tierLabel(tier) {
    return { core: "保底", standard: "主线", bonus: "加分" }[tier] || tier;
  }

  function modeLabel(mode) {
    return { core: "今天很累 · 保底", standard: "正常推进 · 标准", sprint: "状态很好 · 冲刺" }[mode] || mode;
  }

  function questionStatus(id) {
    return state.questionStatus[id] || "";
  }

  function formulaMastered(id) {
    return Boolean(state.formulaMastered[id]);
  }

  function isRedQuestion(question) {
    const value = questionStatus(question.id);
    return value === "unknown" || value === "slow";
  }

  function redQuestions() {
    return DATA.questions.filter(isRedQuestion);
  }

  function relatedQuestionsForPoint(item) {
    return DATA.questions.filter((question) => question.points.includes(item.id));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 1900);
  }

  function celebrate(message) {
    const layer = document.createElement("div");
    layer.className = "celebration-layer";
    layer.innerHTML = `<div class="celebration-message">${escapeHtml(message)}</div>${Array.from({ length: 16 }, (_, index) => `<i style="--i:${index};--x:${(index % 8) * 13 - 45}px;--d:${(index % 5) * 0.08}s"></i>`).join("")}`;
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1900);
  }

  function updateHeaderCountdown() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const exams = Object.values(DATA.meta.examDates)
      .map((exam) => ({ ...exam, time: parseDate(exam.date) }))
      .sort((a, b) => a.time - b.time);
    const next = exams.find((exam) => exam.time >= today);
    if (!next) {
      headerCountdown.textContent = "两场考试都顺利收官";
      return;
    }
    const days = Math.ceil((next.time - today) / 86400000);
    const short = next.label === "数学分析" ? "数分" : "高代";
    headerCountdown.textContent = days === 0 ? `今天考${short}` : `${short}还有 ${days} 天`;
  }

  function setActiveNav() {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === currentRoute);
    });
  }

  function render() {
    updateHeaderCountdown();
    setActiveNav();
    modalRoot.innerHTML = "";
    const views = {
      today: renderToday,
      plan: renderPlan,
      points: renderPoints,
      formulas: renderFormulas,
      redbook: renderRedbook,
      sprint: renderSprint
    };
    const view = views[currentRoute] || renderToday;
    app.innerHTML = view();
    refreshIcons();
    typesetMath(app);
    updateTimerDisplay(false);
  }

  function refreshIcons() {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  }

  function typesetMath(root = document) {
    if (!window.MathJax?.typesetPromise) return;
    window.MathJax.typesetClear?.([root]);
    window.MathJax.typesetPromise([root]).catch(() => {});
  }

  function pageHeading(eyebrow, title, description, extra = "") {
    return `
      <div class="page-heading">
        <div>
          <span class="eyebrow"><i data-lucide="sparkles"></i>${eyebrow}</span>
          <h1>${title}</h1>
          <p>${description}</p>
        </div>
        ${extra}
      </div>`;
  }

  function renderToday() {
    const day = daysByDate.get(selectedTodayDate) || scheduleDayForNow();
    const tasks = tasksForDate(day.date);
    const doneCount = tasks.filter((task) => state.taskDone[task.id]).length;
    const total = Object.keys(state.taskDone).filter((id) => state.taskDone[id]).length;
    const red = redQuestions().length;
    const mastered = Object.values(state.formulaMastered).filter(Boolean).length;
    const dayIndex = DATA.days.findIndex((item) => item.date === day.date);
    const dayOptions = DATA.days.map((item) => `<option value="${item.date}" ${item.date === day.date ? "selected" : ""}>${item.short} · ${item.label}${item.exam ? ` · ${item.exam === "数学分析" ? "数分考试" : "高代考试"}` : ""}</option>`).join("");
    const cheer = cheerCard(day, dayIndex);
    const focusText = state.mode === "core"
      ? "今天只守保底任务，做到不中断就是胜利。"
      : state.mode === "sprint"
        ? "今天状态不错，完成主线和加分任务后再收工。"
        : "先完成保底与主线，加分任务视精神情况决定。";

    return `
      <div class="page">
        <section class="panel welcome-panel">
          <span class="eyebrow"><i data-lucide="heart"></i>只爱你最爱你晶晶宝宝</span>
          <h1>${day.label}：${day.focus}</h1>
          <p class="love-line">今天不用一口气变厉害，先把能拿的分一题一题拿稳。</p>
          <p>${focusText} 今天是 ${day.short}，建议按“${modeLabel(state.mode)}”模式推进。</p>
          <div class="mode-switch" aria-label="今天复习强度">
            ${["core", "standard", "sprint"].map((mode) => `
              <button type="button" data-action="set-mode" data-mode="${mode}" class="${state.mode === mode ? "active" : ""}">${modeLabel(mode).split(" · ")[0]}</button>
            `).join("")}
          </div>
          <div class="no-print" style="margin-top:16px;max-width:260px">
            <select class="select-input" data-action="today-date" aria-label="查看日期">${dayOptions}</select>
          </div>
        </section>

        <div class="dashboard-grid" style="margin-top:18px">
          <div class="stack">
            <section class="panel">
              <div class="panel-heading">
                <div>
                  <h2>今天先做这些</h2>
                  <p>${day.short} 当前模式下共 ${tasks.length} 项，已完成 ${doneCount} 项</p>
                </div>
                <button class="soft-button" type="button" data-action="go-plan"><i data-lucide="calendar-days"></i>调整计划</button>
              </div>
              ${tasks.length ? `<div class="task-list">${tasks.map(renderTaskRow).join("")}</div>` : emptyState("今天这个模式下没有任务", "可以切换标准或冲刺模式，也可以查看其他日期。")}
            </section>

            <section class="panel">
              <div class="panel-heading">
                <div>
                  <h2>两科主线进度</h2>
                  <p>按核心与标准考点中“已经稳了”的比例估算</p>
                </div>
              </div>
              ${subjectProgressCard("analysis")}
              ${subjectProgressCard("algebra")}
            </section>
          </div>

          <aside class="stack side-stack">
            <div class="stat-grid">
              ${statCard("已完成任务", total, "累计打卡")}
              ${statCard("红题", red, "不会或会但慢")}
              ${statCard("掌握公式", mastered, `共 ${DATA.formulas.length} 张`)}
              ${statCard("今日完成率", tasks.length ? `${Math.round(doneCount / tasks.length * 100)}%` : "—", "当前模式")}
            </div>
            ${cheer}
            <section class="panel">
              <div class="panel-heading">
                <div>
                  <h2>今天的三条边界</h2>
                  <p>时间要灵活，但底线要清楚</p>
                </div>
              </div>
              <ul class="cue-list">
                <li>先做保底，不因难题卡住整天的节奏。</li>
                <li>每道题按“不会 / 会但慢 / 稳了”诚实标记。</li>
                <li>20:30 后不再开新难题，只回收公式与红题。</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>`;
  }

  function cheerCard(day) {
    const index = Math.abs(Number(state.cheerIndex) || 0) % CHEER_QUOTES.length;
    const quote = CHEER_QUOTES[index];
    const dayTasks = tasksForDate(day.date);
    const nextTask = dayTasks.find((task) => !state.taskDone[task.id]);
    return `
      <section class="cheer-card quote-pop" data-action="next-cheer" role="button" tabindex="0" aria-label="点击切换下一句鼓励">
        <div class="mascot-stage" aria-hidden="true">
          <img class="mascot-main" src="assets/loopy.png" alt="">
          <img class="mascot-mini kitty-mini" src="assets/kitty.jpg" alt="">
          <img class="mascot-mini junkai-mini" src="assets/junkai.jpg" alt="">
        </div>
        <div class="cheer-copy">
          <span class="cheer-tag">${quote.tag} · 点一下换一句</span>
          <strong>${quote.title}</strong>
          <p>${quote.text}</p>
          ${nextTask ? `<span class="next-action">下一项：${nextTask.title}</span>` : `<span class="next-action complete">今天当前模式的清单已经全部完成</span>`}
        </div>
      </section>`;
  }

  function statCard(label, value, note) {
    return `<div class="stat-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
  }

  function subjectProgressCard(subject) {
    const relevant = DATA.points.filter((item) => item.subject === subject && item.priority !== "P2");
    const ready = relevant.filter((item) => state.pointStatus[item.id] === "ready").length;
    const percent = relevant.length ? Math.round((ready / relevant.length) * 100) : 0;
    return `
      <div class="subject-card">
        <div class="subject-card-head">
          <strong>${subjectLabel(subject)}</strong>
          <span>${ready} / ${relevant.length} 个重点已稳</span>
        </div>
        <div class="progress-track ${subject === "algebra" ? "khaki" : ""}"><i style="width:${percent}%"></i></div>
      </div>`;
  }

  function renderTaskRow(task) {
    const done = Boolean(state.taskDone[task.id]);
    const dateIndex = DATA.days.findIndex((day) => day.date === taskDate(task));
    const moveLabel = taskDate(task) !== task.date ? `已从 ${formatShortDate(task.date)} 移来` : "";
    const teacherCount = task.questionIds.filter((id) => questionsById.get(id)?.sourceType === "teacher").length;
    return `
      <article class="task-row ${done ? "done" : ""}" data-task-id="${task.id}">
        <button class="task-check" type="button" data-action="toggle-task" data-id="${task.id}" aria-label="${done ? "取消完成" : "标记完成"}">
          <i data-lucide="${done ? "check" : "circle"}"></i>
        </button>
        <div>
          <p class="task-title">${task.title}</p>
          <p class="task-detail">${task.detail}</p>
          <div class="task-meta">
            <span class="subject-badge ${task.subject === "analysis" ? "analysis" : task.subject === "algebra" ? "algebra" : ""}">${subjectLabel(task.subject, true)}</span>
            <span class="priority-badge ${task.tier === "core" ? "p0" : task.tier === "standard" ? "p1" : "p2"}">${tierLabel(task.tier)} · ${task.minutes} 分钟</span>
            ${teacherCount ? `<span class="badge teacher-badge">老师资料重点 ${teacherCount} 题</span>` : ""}
            ${moveLabel ? `<span class="badge pink">${moveLabel}</span>` : ""}
          </div>
          ${renderTaskGuide(task)}
        </div>
        <div class="task-actions">
          ${dateIndex > 0 ? `<button class="mini-button" type="button" data-action="move-task" data-id="${task.id}" data-direction="-1"><i data-lucide="arrow-left"></i>提前</button>` : ""}
          ${dateIndex < DATA.days.length - 1 ? `<button class="mini-button" type="button" data-action="move-task" data-id="${task.id}" data-direction="1">顺延<i data-lucide="arrow-right"></i></button>` : ""}
        </div>
      </article>`;
  }

  function renderTaskGuide(task) {
    const pointItems = task.pointIds.map((id) => pointsById.get(id)).filter(Boolean);
    const questionItems = task.questionIds.map((id) => questionsById.get(id)).filter(Boolean);
    const links = [];

    pointItems.slice(0, 4).forEach((item) => links.push(
      `<button class="guide-link theory" type="button" data-action="open-point" data-id="${item.id}"><i data-lucide="book-open"></i>微讲义 · ${escapeHtml(item.title)}</button>`
    ));
    questionItems.forEach((item, index) => links.push(
      `<button class="guide-link question ${item.sourceType === "teacher" ? "teacher-focus" : ""}" type="button" data-action="open-question" data-id="${item.id}"><i data-lucide="${item.sourceType === "teacher" ? "star" : "square-pen"}"></i>${item.sourceType === "teacher" ? "老师重点 · " : `第 ${index + 1} 题 · `}${escapeHtml(item.title)}</button>`
    ));

    const title = task.title;
    if (!links.length && /公式|抽背|速览/.test(title)) {
      links.push(`<button class="guide-link theory" type="button" data-action="go-formulas"><i data-lucide="sigma"></i>打开公式页直接抽背</button>`);
    }
    if (!links.length && /红题|订正|回收|错题/.test(title)) {
      links.push(`<button class="guide-link theory" type="button" data-action="go-redbook"><i data-lucide="notebook-tabs"></i>打开红题本，只重做不会的题</button>`);
    }
    if (!links.length && /睡前/.test(title)) {
      links.push(`<button class="guide-link theory" type="button" data-action="open-point" data-id="${task.subject === "analysis" ? "ma-6-3" : "ha-5-2"}"><i data-lucide="moon-star"></i>只看一张微讲义</button>`);
      links.push(`<button class="guide-link question" type="button" data-action="go-redbook"><i data-lucide="notebook-tabs"></i>重看 2 道红题</button>`);
    }
    if (!links.length && /考试/.test(title)) {
      links.push(`<span class="guide-link static"><i data-lucide="timer"></i>开考后先做会做的题，每道证明题至少写条件和结论</span>`);
    }
    if (!links.length) {
      const fallbackPoint = task.subject === "analysis" ? "ma-6-1" : "ha-3-1";
      links.push(`<button class="guide-link theory" type="button" data-action="open-point" data-id="${fallbackPoint}"><i data-lucide="book-open"></i>先看一张对应微讲义</button>`);
    }

    let standard = "完成后勾选，并在红题本留下真正卡住的那一步。";
    if (questionItems.length) {
      standard = `独立完成这 ${questionItems.length} 道题；对照答案后逐题标记状态；不会或会但慢的题写一句“卡在哪”，并进入红题本。`;
    } else if (pointItems.length) {
      standard = `看完 ${pointItems.length} 张微讲义后，不看卡片说出一条适用条件和第一步做法，再给自己标状态。`;
    } else if (/公式|抽背|速览/.test(title)) {
      standard = "随机抽 10 张公式，遮住答案口述；至少 7 张能同时说出公式、条件和触发信号才算完成。";
    } else if (/红题|订正|回收|错题/.test(title)) {
      standard = "从红题本重做每题，能独立写出关键一步后，把状态改成“稳了”或“会但慢”。";
    } else if (/睡前/.test(title)) {
      standard = "只做轻复习：抽 8 张公式并回看 2 道红题，不开新难题。";
    } else if (/考试/.test(title)) {
      standard = "按考试时间交卷；证明题即使不会完整，也写全已知、条件、辅助对象和能得到的第一步。";
    }

    return `
      <div class="task-guide">
        <div class="guide-label"><i data-lucide="list-checks"></i>现在具体做</div>
        <div class="guide-links">${links.slice(0, task.questionIds.length > 8 ? 20 : 12).join("")}</div>
        <p class="completion-standard"><strong>完成标准：</strong>${escapeHtml(standard)}</p>
      </div>`;
  }

  function formatShortDate(iso) {
    return daysByDate.get(iso)?.short || iso.slice(5).replace("-", "/");
  }

  function renderPlan() {
    const day = daysByDate.get(selectedPlanDate) || scheduleDayForNow();
    const dayIndex = DATA.days.findIndex((item) => item.date === day.date);
    const tasks = tasksForDate(day.date);
    const done = tasks.filter((task) => state.taskDone[task.id]).length;
    return `
      <div class="page">
        ${pageHeading("真实日程", "12/29—01/06 弹性冲刺表", "高代 1 月 4 日、数分 1 月 6 日。保底任务必须完成，主线和加分任务可以前后顺延。")}
        <div class="day-tabs" role="tablist" aria-label="日期">
          ${DATA.days.map((item, index) => `
            <button class="day-tab ${item.date === day.date ? "active" : ""} ${item.exam ? "exam" : ""}" type="button" data-action="select-plan-day" data-date="${item.date}">
              <strong>${item.short} · ${item.label}</strong>
              <span>${item.exam || item.focus}</span>
            </button>
          `).join("")}
        </div>
        <section class="day-panel">
          <div class="day-heading">
            <div>
              <h3>${day.label} · ${day.focus}</h3>
              <p style="margin:5px 0 0;color:var(--muted)">${day.exam ? `今天是正式考试日：${day.exam}` : "先完成保底，再视状态做主线与加分任务。"}</p>
            </div>
            <div class="priority-badge p1">${done} / ${tasks.length} 已完成</div>
          </div>
          <div class="day-summary-strip">
            ${day.exam ? `<span class="badge pink">考试日</span>` : `<span class="badge">第 ${dayIndex + 1} 天</span>`}
            <span class="badge">建议总时长 6—8 小时${day.exam ? "（含考试与回收）" : ""}</span>
            <span class="badge">当前：${modeLabel(state.mode)}</span>
          </div>
          ${tasks.length ? `<div class="task-list">${tasks.map(renderTaskRow).join("")}</div>` : emptyState("当前模式下没有任务", "切换到标准或冲刺模式再看。")}
        </section>
      </div>`;
  }

  function renderPoints() {
    const allFiltered = DATA.points.filter((item) => {
      const haystack = `${item.title} ${item.summary} ${item.conditions} ${item.chapter} ${item.section}`.toLowerCase();
      return (ui.pointSubject === "all" || item.subject === ui.pointSubject)
        && (ui.pointPriority === "all" || item.priority === ui.pointPriority)
        && (ui.pointChapter === "all" || item.chapter === ui.pointChapter)
        && (!ui.pointSearch || haystack.includes(ui.pointSearch.toLowerCase()));
    });
    const filtered = allFiltered.slice(0, pointLimit);
    return `
      <div class="page">
        ${pageHeading("考试范围", "考点清单", "难度按“基础之上、略低于中等”安排。先看条件与触发信号，再把对应题做到稳。", `<span class="badge pink">${DATA.points.length} 个考点</span>`)}
        <div class="filter-bar no-print">
          <label class="search-field">
            <i data-lucide="search"></i>
            <input type="search" value="${escapeHtml(ui.pointSearch)}" placeholder="搜考点、方法或易错点" data-action="point-search">
          </label>
          <select class="filter-select" data-action="point-subject">
            <option value="all" ${ui.pointSubject === "all" ? "selected" : ""}>两科</option>
            <option value="analysis" ${ui.pointSubject === "analysis" ? "selected" : ""}>数学分析</option>
            <option value="algebra" ${ui.pointSubject === "algebra" ? "selected" : ""}>高代与几何</option>
          </select>
          <select class="filter-select" data-action="point-priority">
            <option value="all" ${ui.pointPriority === "all" ? "selected" : ""}>全部优先级</option>
            <option value="P0" ${ui.pointPriority === "P0" ? "selected" : ""}>P0 保底重点</option>
            <option value="P1" ${ui.pointPriority === "P1" ? "selected" : ""}>P1 提分内容</option>
            <option value="P2" ${ui.pointPriority === "P2" ? "selected" : ""}>P2 低优先级</option>
          </select>
          <select class="filter-select" data-action="point-chapter">
            <option value="all" ${ui.pointChapter === "all" ? "selected" : ""}>全部章节</option>
            ${["第一章","第二章","第三章","第四章","第五章","第六章","第七章"].map((chapter) => `<option value="${chapter}" ${ui.pointChapter === chapter ? "selected" : ""}>${chapter}</option>`).join("")}
          </select>
          <span class="badge">显示 ${filtered.length} / ${allFiltered.length} 条</span>
        </div>
        ${filtered.length ? `<div class="knowledge-grid">${filtered.map(renderPointCard).join("")}</div>` : emptyState("没有匹配的考点", "换一个关键词或清除筛选。")}
        ${allFiltered.length > pointLimit ? `<div class="load-more-wrap"><button class="primary-button" type="button" data-action="load-more-points"><i data-lucide="chevron-down"></i>再显示 12 个考点</button><span>还剩 ${allFiltered.length - pointLimit} 个</span></div>` : ""}
      </div>`;
  }

  function renderPointCard(item) {
    const status = state.pointStatus[item.id] || "unknown";
    const statusLabel = { unknown: "还没开始", learning: "正在学", ready: "已经稳了" }[status];
    const relatedQuestions = relatedQuestionsForPoint(item);
    return `
      <details class="knowledge-card" data-point-card="${item.id}">
        <summary>
          <div>
            <div class="question-topline">
              <span class="subject-badge ${item.subject}">${subjectLabel(item.subject, true)}</span>
              <span class="priority-badge ${item.priority.toLowerCase()}">${item.priority}</span>
              <span class="badge">${item.chapter} ${item.section}</span>
            </div>
            <h3 class="knowledge-title">${item.title}</h3>
            <div class="knowledge-summary-meta"><span class="badge pink">${statusLabel}</span></div>
          </div>
          <span class="chevron"><i data-lucide="chevron-down"></i></span>
        </summary>
        <div class="knowledge-body">
          <p>${escapeHtml(item.summary)}</p>
          <p><strong>适用条件：</strong>${escapeHtml(item.conditions)}</p>
          <ul class="cue-list">${item.cues.map((cue) => `<li>${escapeHtml(cue)}</li>`).join("")}</ul>
          <p><strong>最容易错：</strong>${escapeHtml(item.pitfalls)}</p>
          <div class="question-actions">
            ${[
              ["unknown", "还没开始"],
              ["learning", "正在学"],
              ["ready", "已经稳了"]
            ].map(([value, label]) => `<button class="status-button ${status === value ? "active" : ""}" type="button" data-action="point-status" data-id="${item.id}" data-value="${value}">${label}</button>`).join("")}
          </div>
          ${relatedQuestions.length ? `
            <div class="question-actions">
              <button class="soft-button" type="button" data-action="open-point" data-id="${item.id}"><i data-lucide="book-open-text"></i>打开完整微讲义</button>
              <a class="soft-button" href="${pointVideoUrl(item)}" target="_blank" rel="noreferrer"><i data-lucide="play-circle"></i>B 站按考点找讲解</a>
              ${relatedQuestions.map((question) => `<button class="soft-button" type="button" data-action="open-question" data-id="${question.id}"><i data-lucide="file-text"></i>${escapeHtml(question.title)}</button>`).join("")}
            </div>` : ""}
        </div>
      </details>`;
  }

  function renderFormulas() {
    const allFiltered = filteredFormulas();
    const filtered = allFiltered.slice(0, formulaLimit);
    const flash = flashFormulaId ? DATA.formulas.find((item) => item.id === flashFormulaId) : null;
    return `
      <div class="page">
        ${pageHeading("带条件记忆", "公式与抽背", "公式不只背符号，还要能说出适用条件、看到什么就想起来，以及最容易错在哪里。", `<span class="badge pink">${DATA.formulas.length} 张</span>`)}
        <section class="flashcard-panel no-print">
          <div>
            <span class="eyebrow"><i data-lucide="shuffle"></i>随机抽背</span>
            <p class="flashcard-question">${flash ? `${escapeHtml(flash.title)}${flashRevealed ? `<span style="display:block;margin-top:10px;font-size:20px">${escapeHtml(flash.latex)}</span>` : ""}` : "点“随机抽一张”，先口述公式、条件和触发信号。"}</p>
            ${flash && flashRevealed ? `<p style="margin:5px 0 0;color:var(--muted);font-size:13px">${escapeHtml(flash.conditions)}</p>` : ""}
          </div>
          <div class="task-actions" style="justify-content:flex-end">
            <button class="primary-button" type="button" data-action="formula-random"><i data-lucide="shuffle"></i>随机抽一张</button>
            ${flash ? `<button class="soft-button" type="button" data-action="formula-reveal"><i data-lucide="${flashRevealed ? "eye-off" : "eye"}"></i>${flashRevealed ? "遮住答案" : "显示公式"}</button>` : ""}
          </div>
        </section>
        <div class="filter-bar no-print">
          <label class="search-field">
            <i data-lucide="search"></i>
            <input type="search" value="${escapeHtml(ui.formulaSearch)}" placeholder="搜公式名、条件和触发信号" data-action="formula-search">
          </label>
          <select class="filter-select" data-action="formula-subject">
            <option value="all" ${ui.formulaSubject === "all" ? "selected" : ""}>两科</option>
            <option value="analysis" ${ui.formulaSubject === "analysis" ? "selected" : ""}>数学分析</option>
            <option value="algebra" ${ui.formulaSubject === "algebra" ? "selected" : ""}>高代与几何</option>
          </select>
          <select class="filter-select" data-action="formula-priority">
            <option value="all" ${ui.formulaPriority === "all" ? "selected" : ""}>全部优先级</option>
            <option value="P0" ${ui.formulaPriority === "P0" ? "selected" : ""}>P0 必会</option>
            <option value="P1" ${ui.formulaPriority === "P1" ? "selected" : ""}>P1 常考</option>
            <option value="P2" ${ui.formulaPriority === "P2" ? "selected" : ""}>P2 低频</option>
          </select>
          <select class="filter-select" data-action="formula-chapter">
            <option value="all" ${ui.formulaChapter === "all" ? "selected" : ""}>全部章节</option>
            ${["第一章","第二章","第三章","第四章","第五章","第六章","第七章"].map((chapter) => `<option value="${chapter}" ${ui.formulaChapter === chapter ? "selected" : ""}>${chapter}</option>`).join("")}
          </select>
          <button class="soft-button" type="button" data-action="print-formulas"><i data-lucide="printer"></i>打印当前公式</button>
          <span class="badge">显示 ${filtered.length} / ${allFiltered.length} 张</span>
        </div>
        <div class="print-only"><h1>晶晶的数学公式清单</h1><p>${new Date().toLocaleDateString("zh-CN")} · 当前筛选 ${filtered.length} 张</p></div>
        ${filtered.length ? `<div class="formula-grid">${filtered.map(renderFormulaCard).join("")}</div>` : emptyState("没有匹配的公式", "换个关键词或清除筛选。")}
        ${allFiltered.length > formulaLimit ? `<div class="load-more-wrap"><button class="primary-button" type="button" data-action="load-more-formulas"><i data-lucide="chevron-down"></i>再显示 12 张公式</button><span>还剩 ${allFiltered.length - formulaLimit} 张</span></div>` : ""}
      </div>`;
  }

  function filteredFormulas() {
    return DATA.formulas.filter((item) => {
      const haystack = `${item.title} ${item.conditions} ${item.cue} ${item.pitfall} ${item.chapter}`.toLowerCase();
      return (ui.formulaSubject === "all" || item.subject === ui.formulaSubject)
        && (ui.formulaPriority === "all" || item.priority === ui.formulaPriority)
        && (ui.formulaChapter === "all" || item.chapter === ui.formulaChapter)
        && (!ui.formulaSearch || haystack.includes(ui.formulaSearch.toLowerCase()));
    });
  }

  function renderFormulaCard(item) {
    const mastered = formulaMastered(item.id);
    return `
      <article class="formula-card ${mastered ? "mastered" : ""}" data-formula-id="${item.id}">
        <div class="formula-head">
          <div>
            <div class="question-topline">
              <span class="subject-badge ${item.subject}">${subjectLabel(item.subject, true)}</span>
              <span class="priority-badge ${item.priority.toLowerCase()}">${item.priority}</span>
              <span class="badge">${item.chapter}</span>
            </div>
            <h3 style="margin-top:8px">${escapeHtml(item.title)}</h3>
          </div>
          <button class="icon-button" type="button" data-action="toggle-formula" data-id="${item.id}" title="${mastered ? "取消已掌握" : "标记已掌握"}">
            <i data-lucide="${mastered ? "badge-check" : "circle-check"}"></i>
          </button>
        </div>
        <div class="formula-box">${escapeHtml(item.latex)}</div>
        <p class="formula-note"><strong>条件：</strong>${escapeHtml(item.conditions)}</p>
        <p class="formula-note"><strong>看到就想：</strong>${escapeHtml(item.cue)}</p>
        <p class="formula-note"><strong>常见坑：</strong>${escapeHtml(item.pitfall)}</p>
      </article>`;
  }

  function renderRedbook() {
    const red = redQuestions();
    const unknown = red.filter((item) => questionStatus(item.id) === "unknown").length;
    const slow = red.filter((item) => questionStatus(item.id) === "slow").length;
    return `
      <div class="page">
        ${pageHeading("只看真正卡住的题", "红题本", "“不会”和“会但慢”的题会自动进入这里。订正时只补关键缺口，不整页抄答案。", `<button class="soft-button no-print" type="button" data-action="print-redbook"><i data-lucide="printer"></i>打印红题本</button>`)}
        <div class="redbook-summary no-print">
          <div><span>红题总数</span><strong>${red.length}</strong></div>
          <div><span>完全不会</span><strong>${unknown}</strong></div>
          <div><span>会但很慢</span><strong>${slow}</strong></div>
        </div>
        <div class="print-only"><h1>晶晶的红题本</h1><p>${new Date().toLocaleDateString("zh-CN")} · 共 ${red.length} 题</p></div>
        ${red.length ? `<div class="question-list">${red.map((item) => renderQuestionCard(item, true)).join("")}</div>` : emptyRedbook()}
      </div>`;
  }

  function emptyRedbook() {
    return `
      <div class="empty-state">
        <img src="assets/loopy.png" alt="">
        <strong>红题本现在是空的</strong>
        开始做题后，把“不会”或“会但慢”的题标记出来，它们会自动出现在这里。
      </div>`;
  }

  function renderQuestionCard(question, openByDefault = false) {
    const status = questionStatus(question.id);
    const source = questionSourceInfo(question);
    return `
      <article class="question-card ${source.className === "exam" ? "source-exam" : source.className === "midterm" ? "source-midterm" : source.className === "teacher" ? "source-teacher" : ""}" data-question-id="${question.id}">
        <div class="question-topline">
          <span class="subject-badge ${question.subject}">${subjectLabel(question.subject, true)}</span>
          <span class="source-badge ${source.className}">${source.text}</span>
          <span class="priority-badge ${priorityForQuestion(question)}">${priorityForQuestion(question)}</span>
          <span class="question-type">${question.questionType}${question.score ? ` · ${question.score}` : ""}</span>
        </div>
        <h3 style="margin-top:10px">${escapeHtml(question.title)}</h3>
        <p style="margin:3px 0 0;color:var(--muted);font-size:12px">${escapeHtml(question.sourceLabel)} · ${escapeHtml(question.difficulty)}</p>
        <div class="question-stem">${escapeHtml(question.stem)}</div>
        ${question.options ? `<ul class="question-options">${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ul>` : ""}
        <div class="question-actions no-print">
          <div class="status-buttons" aria-label="掌握状态">
            ${[
              ["unknown", "不会"],
              ["slow", "会但慢"],
              ["steady", "稳了"]
            ].map(([value, label]) => `<button class="status-button ${status === value ? "active" : ""}" type="button" data-action="question-status" data-id="${question.id}" data-value="${value}">${label}</button>`).join("")}
          </div>
          <button class="mini-button" type="button" data-action="open-question" data-id="${question.id}"><i data-lucide="maximize-2"></i>单独查看</button>
        </div>
        <details class="solution-details" ${openByDefault ? "open" : ""}>
          <summary>看答案与步骤</summary>
          <p class="answer-line">答案：${escapeHtml(question.answerText)}</p>
          <ol class="solution-steps">${question.solution.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
          <p class="formula-note"><strong>老师式提醒：</strong>${escapeHtml(question.tip)}</p>
        </details>
        <textarea class="note-input question-note no-print" data-action="question-note" data-id="${question.id}" placeholder="写下真正卡住的那一步..." aria-label="${question.title}的错因笔记">${escapeHtml(state.notes[question.id] || "")}</textarea>
      </article>`;
  }

  function priorityForQuestion(question) {
    const priorities = question.points.map((id) => pointsById.get(id)?.priority).filter(Boolean);
    if (priorities.includes("P0")) return "P0";
    if (priorities.includes("P1")) return "P1";
    return "P2";
  }

  function renderSprint() {
    const timer = state.timer;
    const examCards = Object.entries(DATA.meta.examDates).map(([subject, exam]) => {
      const diff = Math.ceil((parseDate(exam.date) - parseDate(localISO())) / 86400000);
      return `
        <article class="exam-card ${subject}">
          <span class="eyebrow"><i data-lucide="graduation-cap"></i>官方日程</span>
          <h3>${exam.label}</h3>
          <div class="exam-facts">
            <div class="exam-fact"><span>考试日期</span><strong>${exam.date}</strong></div>
            <div class="exam-fact"><span>距离今天</span><strong>${diff > 0 ? `${diff} 天` : diff === 0 ? "今天考试" : "已过考试日"}</strong></div>
            <div class="exam-fact"><span>复习范围</span><strong>${subject === "analysis" ? "第一至六章 + 七章 §1" : "一至三章 + 五章 §1—§3"}</strong></div>
            <div class="exam-fact"><span>最高原则</span><strong>先拿会做的分</strong></div>
          </div>
          <p style="color:var(--ink-soft);font-size:13px;margin:0">${DATA.meta.scope[subject]}</p>
        </article>`;
    }).join("");
    const allSprintQuestions = sprintQuestionIds().map((id) => questionsById.get(id)).filter(Boolean);
    const sprintQuestions = allSprintQuestions.slice(0, ui.sprintQuestionLimit);

    return `
      <div class="page">
        ${pageHeading("按考试节奏走", "本校历年真题库与整卷计时", "已纳入高代、数分多届期中和历年期末真题；2025—2026 数分期末原卷尚未获得，因此该部分模拟仍明确标注为同类院校同型题。")}
        <div class="exam-grid">${examCards}</div>
        ${renderExamBankSection()}
        <section class="timer-panel">
          <div>
            <span class="eyebrow" style="color:#f0b4c2"><i data-lucide="timer"></i>限时训练</span>
            <h2 id="timer-title">${timer.subject === "algebra" ? "高代 A 卷 · 120 分钟" : "数分混合模拟 · 90 分钟"}</h2>
            <p>开始后即使刷新页面也会继续计时。提前结束不丢进度，交卷后再集中订正。</p>
            <div style="margin-top:12px">
              <button class="soft-button" type="button" data-action="timer-subject" data-subject="algebra">高代 120 分钟</button>
              <button class="soft-button" type="button" data-action="timer-subject" data-subject="analysis">数分 90 分钟</button>
            </div>
          </div>
          <div class="timer-display">
            <strong id="timer-clock">${formatTime(timer.remaining)}</strong>
            <div class="timer-buttons">
              <button class="soft-button" type="button" data-action="timer-toggle"><i data-lucide="${timer.running ? "pause" : "play"}"></i>${timer.running ? "暂停" : "开始"}</button>
              <button class="soft-button" type="button" data-action="timer-reset"><i data-lucide="rotate-ccw"></i>重置</button>
            </div>
          </div>
        </section>
        <section class="panel" style="margin-top:18px">
          <div class="panel-heading">
            <div>
              <h2>本套训练说明</h2>
              <p>高代直接使用附件 A 卷；数分题目按相同难度与计算/证明配比组合。</p>
            </div>
          </div>
          <div class="day-summary-strip">
            <span class="badge pink">高代：10 选择 + 3 计算 + 4 证明</span>
            <span class="badge">数分：先基础计算，再综合与证明</span>
            <span class="badge">做完整卷后再点击“单独查看”</span>
          </div>
          <p style="color:var(--ink-soft);font-size:13px">${DATA.meta.sourceNote}</p>
          <div class="question-list" style="margin-top:16px">${sprintQuestions.map((item) => renderQuestionCard(item, false)).join("")}</div>
          ${allSprintQuestions.length > ui.sprintQuestionLimit ? `<div class="load-more-wrap"><button class="primary-button" type="button" data-action="load-more-sprint"><i data-lucide="chevron-down"></i>再显示 4 道本套题</button><span>还剩 ${allSprintQuestions.length - ui.sprintQuestionLimit} 道</span></div>` : ""}
        </section>
      </div>`;
  }

  function renderExamBankSection() {
    const trueQuestions = DATA.questions.filter((item) => ["exam", "past_final", "midterm"].includes(item.sourceType));
    const teacherQuestions = DATA.questions.filter((item) => item.sourceType === "teacher");
    const allFeatured = [...trueQuestions, ...teacherQuestions];
    const filtered = allFeatured.filter((item) => {
      if (ui.examBankFilter === "all") return item.sourceType !== "teacher";
      return item.sourceType === ui.examBankFilter;
    });
    const shown = filtered.slice(0, ui.examQuestionLimit);
    const counts = {
      midterm: trueQuestions.filter((item) => item.sourceType === "midterm").length,
      past_final: trueQuestions.filter((item) => item.sourceType === "past_final").length,
      exam: trueQuestions.filter((item) => item.sourceType === "exam").length,
      teacher: teacherQuestions.length
    };
    return `
      <section class="panel exam-bank-panel" style="margin-bottom:18px">
        <div class="panel-heading">
          <div>
            <h2>本校历年真题与老师资料重点</h2>
            <p>本校历年真题 ${trueQuestions.length} 道：期中 ${counts.midterm}、历年期末 ${counts.past_final}、2025 期末 A 卷 ${counts.exam}；另有老师复习资料经典例题 ${counts.teacher} 道。两类来源分开标注。</p>
          </div>
          <span class="badge pink">不是单张试卷题库</span>
        </div>
        <div class="segmented-filter no-print" style="margin-bottom:14px">
          ${[
            ["all", `本校真题 ${trueQuestions.length}`],
            ["midterm", `本校期中 ${counts.midterm}`],
            ["past_final", `历年期末 ${counts.past_final}`],
            ["exam", `2025 期末 A ${counts.exam}`],
            ["teacher", `老师资料 ${counts.teacher}`]
          ].map(([value, label]) => `<button type="button" class="${ui.examBankFilter === value ? "active" : ""}" data-action="exam-bank-filter" data-filter="${value}">${label}</button>`).join("")}
        </div>
        <div class="question-list">${shown.map((item) => renderQuestionCard(item, false)).join("")}</div>
        ${filtered.length > ui.examQuestionLimit ? `<div class="load-more-wrap"><button class="primary-button" type="button" data-action="load-more-exam"><i data-lucide="chevron-down"></i>再显示 6 道重点题</button><span>还剩 ${filtered.length - ui.examQuestionLimit} 道</span></div>` : ""}
      </section>`;
  }

  function sprintQuestionIds() {
    if (state.timer.subject === "algebra") {
      return DATA.questions.filter((item) => item.sourceType === "exam").map((item) => item.id);
    }
    return DATA.tasks.find((item) => item.id === "t30")?.questionIds || [];
  }

  function formatTime(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    const hours = String(Math.floor(safe / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
    const secs = String(safe % 60).padStart(2, "0");
    return `${hours}:${minutes}:${secs}`;
  }

  function updateTimerDisplay(shouldRenderExpired = true) {
    const clock = document.getElementById("timer-clock");
    if (!clock) return;
    if (state.timer.running && state.timer.endAt) {
      const remaining = Math.max(0, Math.round((state.timer.endAt - Date.now()) / 1000));
      state.timer.remaining = remaining;
      clock.textContent = formatTime(remaining);
      if (remaining === 0 && shouldRenderExpired) {
        state.timer.running = false;
        state.timer.endAt = null;
        saveState();
        showToast("时间到。先交卷，再订正。");
        render();
      }
    } else {
      clock.textContent = formatTime(state.timer.remaining);
    }
  }

  function emptyState(title, text) {
    return `<div class="empty-state"><strong>${title}</strong>${text}</div>`;
  }

  function openQuestion(id) {
    const question = questionsById.get(id);
    if (!question) return;
    const related = question.points.map((pointId) => pointsById.get(pointId)).filter(Boolean);
    const source = questionSourceInfo(question);
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <article class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(question.title)}" data-stop-close>
          <div class="modal-head">
            <div>
              <span class="eyebrow">${source.text}</span>
              <h2>${escapeHtml(question.title)}</h2>
            </div>
            <button class="icon-button" type="button" data-action="close-modal"><i data-lucide="x"></i></button>
          </div>
          <p style="color:var(--muted);font-size:13px">${escapeHtml(question.sourceLabel)} · ${escapeHtml(question.difficulty)}${question.score ? ` · ${escapeHtml(question.score)}` : ""}</p>
          <div class="question-stem">${escapeHtml(question.stem)}</div>
          ${question.options ? `<ul class="question-options">${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ul>` : ""}
          <div class="question-actions">
            <div class="status-buttons">
              ${["unknown", "slow", "steady"].map((value) => {
                const label = { unknown: "不会", slow: "会但慢", steady: "稳了" }[value];
                return `<button class="status-button ${questionStatus(id) === value ? "active" : ""}" type="button" data-action="question-status" data-id="${id}" data-value="${value}">${label}</button>`;
              }).join("")}
            </div>
          </div>
          <details class="solution-details" open>
            <summary>答案与详细步骤</summary>
            <p class="answer-line">答案：${escapeHtml(question.answerText)}</p>
            <ol class="solution-steps">${question.solution.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
            <p class="formula-note"><strong>老师式提醒：</strong>${escapeHtml(question.tip)}</p>
          </details>
          ${related.length ? `<div class="question-actions">${related.map((item) => `<span class="badge">${item.chapter} · ${item.title}</span>`).join("")}</div>` : ""}
        </article>
      </div>`;
    refreshIcons();
    typesetMath(modalRoot);
  }

  function openPoint(id) {
    const item = pointsById.get(id);
    if (!item) return;
    const status = state.pointStatus[item.id] || "unknown";
    const relatedQuestions = relatedQuestionsForPoint(item);
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <article class="modal point-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(item.title)}">
          <div class="modal-head">
            <div>
              <span class="eyebrow">${subjectLabel(item.subject)} · ${item.chapter} ${item.section}</span>
              <h2>${escapeHtml(item.title)}</h2>
            </div>
            <button class="icon-button" type="button" data-action="close-modal"><i data-lucide="x"></i></button>
          </div>
          <div class="point-theory-block">
            <h3><span>1</span>先弄懂它到底在说什么</h3>
            <p>${escapeHtml(item.summary)}</p>
            <div class="theory-callout"><strong>适用条件：</strong>${escapeHtml(item.conditions)}</div>
          </div>
          <div class="point-theory-block">
            <h3><span>2</span>拿到题以后按这个顺序做</h3>
            <ol class="theory-step-list">${item.cues.map((cue) => `<li>${escapeHtml(cue)}</li>`).join("")}</ol>
          </div>
          <div class="point-theory-block danger-block">
            <h3><span>!</span>最容易丢分的地方</h3>
            <p>${escapeHtml(item.pitfalls)}</p>
          </div>
          <div class="point-theory-block">
            <h3><span>3</span>立刻检查是否真的会了</h3>
            <p>不要只看答案。关掉本窗口后，独立完成下面的题；如果只能看懂步骤却写不出第一步，就标成“会但慢”。</p>
            <div class="guide-links">
              ${relatedQuestions.map((question, index) => `<button class="guide-link question" type="button" data-action="open-question" data-id="${question.id}"><i data-lucide="square-pen"></i>第 ${index + 1} 题 · ${escapeHtml(question.title)}</button>`).join("")}
            </div>
            <p class="completion-standard"><strong>完成标准：</strong>能说出适用条件 + 第一步方法，并独立做对至少 1 道对应题。</p>
          </div>
          <div class="modal-resource-row">
            <a class="soft-button" href="${pointVideoUrl(item)}" target="_blank" rel="noreferrer"><i data-lucide="play-circle"></i>B 站查这个考点的讲解</a>
            <span class="badge">课本：${escapeHtml(DATA.meta.scope[item.subject])} · ${item.chapter} ${item.section}</span>
          </div>
          <div class="question-actions">
            <span class="guide-label">我的状态</span>
            <div class="status-buttons">
              ${[
                ["unknown", "还没开始"],
                ["learning", "正在学"],
                ["ready", "已经稳了"]
              ].map(([value, label]) => `<button class="status-button ${status === value ? "active" : ""}" type="button" data-action="point-status" data-id="${item.id}" data-value="${value}">${label}</button>`).join("")}
            </div>
          </div>
        </article>
      </div>`;
    refreshIcons();
    typesetMath(modalRoot);
  }

  function searchableText(values) {
    return [].concat(...values).filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, " ");
  }

  function globalSearchHtml(query) {
    const keyword = query.trim().toLowerCase();
    if (!keyword) {
      return `
        <div class="search-overview">
          <button type="button" data-action="global-suggestion" data-query="夹逼"><span>夹逼</span><small>极限计算</small></button>
          <button type="button" data-action="global-suggestion" data-query="泰勒"><span>泰勒</span><small>展开与极限</small></button>
          <button type="button" type="button" data-action="global-suggestion" data-query="秩"><span>秩</span><small>矩阵与方程组</small></button>
          <button type="button" data-action="global-suggestion" data-query="证明"><span>证明题</span><small>模板与步骤</small></button>
          <button type="button" data-action="global-suggestion" data-query="红题"><span>红题</span><small>当前薄弱点</small></button>
          <button type="button" data-action="global-suggestion" data-query="极限"><span>极限</span><small>高频主线</small></button>
        </div>
        <div class="search-stat-grid">
          <div><strong>${DATA.points.length}</strong><span>个考点</span></div>
          <div><strong>${DATA.questions.length}</strong><span>道题</span></div>
          <div><strong>${DATA.formulas.length}</strong><span>张公式</span></div>
          <div><strong>${DATA.tasks.length}</strong><span>个任务</span></div>
        </div>
        <p class="search-empty-tip">可以搜知识点、题型、章节、公式名或“不会的条件”。</p>`;
    }

    const points = DATA.points.filter((item) => searchableText([
      item.title, item.summary, item.conditions, item.cues, item.pitfalls, item.chapter, item.section, subjectLabel(item.subject)
    ]).includes(keyword));
    const questions = DATA.questions.filter((item) => searchableText([
      item.title, item.stem, item.sourceLabel, item.questionType, item.tip, item.chapter, subjectLabel(item.subject)
    ]).includes(keyword));
    const formulas = DATA.formulas.filter((item) => searchableText([
      item.title, item.conditions, item.cue, item.pitfall, item.chapter, subjectLabel(item.subject)
    ]).includes(keyword));
    const tasks = DATA.tasks.filter((item) => searchableText([
      item.title, item.detail, tierLabel(item.tier), subjectLabel(item.subject)
    ]).includes(keyword));

    const section = (title, count, body) => count ? `<section class="search-result-section"><div class="search-result-title"><strong>${title}</strong><span>${count} 条</span></div>${body}</section>` : "";
    const result = [
      section("考点微讲义", points.length, points.slice(0, 8).map((item) => `
        <button class="search-result-item" type="button" data-action="open-point" data-id="${item.id}">
          <span class="result-kind point">考点</span><span><strong>${escapeHtml(item.title)}</strong><small>${subjectLabel(item.subject, true)} · ${item.chapter} ${item.section} · ${item.priority}</small></span>
        </button>`).join("")),
      section("可直接做的题", questions.length, questions.slice(0, 8).map((item) => `
        <button class="search-result-item" type="button" data-action="open-question" data-id="${item.id}">
          <span class="result-kind question">题目</span><span><strong>${escapeHtml(item.title)}</strong><small>${questionSourceInfo(item).short} · ${escapeHtml(item.questionType)}</small></span>
        </button>`).join("")),
      section("公式与条件", formulas.length, formulas.slice(0, 8).map((item) => `
        <button class="search-result-item" type="button" data-action="open-formula" data-id="${item.id}">
          <span class="result-kind formula">公式</span><span><strong>${escapeHtml(item.title)}</strong><small>${subjectLabel(item.subject, true)} · ${item.chapter} · ${item.priority}</small></span>
        </button>`).join("")),
      section("每日任务", tasks.length, tasks.slice(0, 8).map((item) => `
        <button class="search-result-item" type="button" data-action="search-open-task" data-date="${item.date}">
          <span class="result-kind task">任务</span><span><strong>${escapeHtml(item.title)}</strong><small>${formatShortDate(item.date)} · ${tierLabel(item.tier)} · ${item.minutes} 分钟</small></span>
        </button>`).join(""))
    ].join("");

    const biliUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(`数学分析 高等代数 ${query} 期末复习`)}`;
    return `
      ${result || `<div class="empty-search-result"><strong>没有直接匹配</strong><p>换一个更短的关键词，例如“夹逼”“秩”“泰勒”或“证明”。</p></div>`}
      <div class="search-outside-links">
        <a class="soft-button" href="${biliUrl}" target="_blank" rel="noreferrer"><i data-lucide="play-circle"></i>在 B 站搜索“${escapeHtml(query)}”</a>
      </div>`;
  }

  function updateGlobalSearchResults(query) {
    const box = document.getElementById("global-search-results");
    if (!box) return;
    box.innerHTML = globalSearchHtml(query);
    refreshIcons();
    typesetMath(box);
  }

  function openGlobalSearch(query = "") {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <article class="modal global-search-modal" role="dialog" aria-modal="true" aria-label="搜索全部资料">
          <div class="modal-head">
            <div>
              <span class="eyebrow">全站搜索</span>
              <h2>找考点、题目、公式或任务</h2>
            </div>
            <button class="icon-button" type="button" data-action="close-modal"><i data-lucide="x"></i></button>
          </div>
          <label class="global-search-field">
            <i data-lucide="search"></i>
            <input id="global-search-input" type="search" value="${escapeHtml(query)}" placeholder="例如：夹逼、泰勒公式、秩、证明" data-action="global-search-input" autocomplete="off">
          </label>
          <div id="global-search-results">${globalSearchHtml(query)}</div>
        </article>
      </div>`;
    refreshIcons();
    typesetMath(modalRoot);
    const input = document.getElementById("global-search-input");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  function openFormulaModal(id) {
    const item = DATA.formulas.find((formulaItem) => formulaItem.id === id);
    if (!item) return;
    const mastered = formulaMastered(item.id);
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <article class="modal formula-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(item.title)}">
          <div class="modal-head">
            <div>
              <span class="eyebrow">${subjectLabel(item.subject)} · ${item.chapter} ${item.section || ""}</span>
              <h2>${escapeHtml(item.title)}</h2>
            </div>
            <button class="icon-button" type="button" data-action="close-modal"><i data-lucide="x"></i></button>
          </div>
          <div class="formula-box">${escapeHtml(item.latex)}</div>
          <div class="point-theory-block">
            <h3><span>1</span>适用条件</h3><p>${escapeHtml(item.conditions)}</p>
          </div>
          <div class="point-theory-block">
            <h3><span>2</span>看到什么就用</h3><p>${escapeHtml(item.cue)}</p>
          </div>
          <div class="point-theory-block danger-block">
            <h3><span>!</span>常见坑</h3><p>${escapeHtml(item.pitfall)}</p>
          </div>
          <div class="modal-resource-row">
            <button class="primary-button" type="button" data-action="toggle-formula" data-id="${item.id}"><i data-lucide="${mastered ? "badge-check" : "circle-check"}"></i>${mastered ? "已掌握" : "标记为已掌握"}</button>
            <a class="soft-button" href="${pointVideoUrl({ subject: item.subject, chapter: item.chapter, section: "", title: item.title })}" target="_blank" rel="noreferrer"><i data-lucide="play-circle"></i>B 站查这张公式的讲解</a>
          </div>
        </article>
      </div>`;
    refreshIcons();
    typesetMath(modalRoot);
  }

  function closeModal() {
    modalRoot.innerHTML = "";
  }

  function openCredits() {
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal">
        <article class="modal" role="dialog" aria-modal="true" aria-label="素材来源">
          <div class="modal-head">
            <h2>素材与内容说明</h2>
            <button class="icon-button" type="button" data-action="close-modal"><i data-lucide="x"></i></button>
          </div>
          <p style="color:var(--ink-soft);font-size:13px">${DATA.meta.sourceNote}</p>
          <ul class="credit-list">
            ${DATA.meta.credits.map((credit) => `<li><strong>${credit.title}</strong><br>${credit.author}<br><a href="${credit.url}" target="_blank" rel="noreferrer">查看来源页</a></li>`).join("")}
          </ul>
        </article>
      </div>`;
    refreshIcons();
  }

  function setQuestionStatus(id, value) {
    const keepModalOpen = Boolean(modalRoot.querySelector(".modal"));
    if (state.questionStatus[id] === value) delete state.questionStatus[id];
    else state.questionStatus[id] = value;
    saveState();
    if (value === "unknown") showToast("已放进红题本：不会");
    else if (value === "slow") showToast("已放进红题本：会但慢");
    else if (value === "steady") showToast("标记为稳了，继续保住。");
    render();
    if (keepModalOpen) openQuestion(id);
  }

  function moveTask(id, direction) {
    const task = DATA.tasks.find((item) => item.id === id);
    if (!task) return;
    const current = daysByDate.get(taskDate(task));
    const index = DATA.days.findIndex((day) => day.date === current.date);
    const target = DATA.days[index + Number(direction)];
    if (!target) return;
    state.taskMoves[id] = target.date;
    if (target.date === task.date) delete state.taskMoves[id];
    saveState();
    showToast(`已移动到 ${target.short}`);
    render();
  }

  function randomFormula() {
    const pool = filteredFormulas();
    if (!pool.length) return;
    const candidates = pool.length > 1 ? pool.filter((item) => item.id !== flashFormulaId) : pool;
    flashFormulaId = candidates[Math.floor(Math.random() * candidates.length)].id;
    flashRevealed = false;
    render();
  }

  function startOrPauseTimer() {
    if (state.timer.remaining <= 0) return;
    if (state.timer.running) {
      state.timer.remaining = Math.max(0, Math.round((state.timer.endAt - Date.now()) / 1000));
      state.timer.running = false;
      state.timer.endAt = null;
    } else {
      state.timer.running = true;
      state.timer.endAt = Date.now() + state.timer.remaining * 1000;
    }
    saveState();
    render();
  }

  function resetTimer() {
    state.timer.running = false;
    state.timer.endAt = null;
    state.timer.remaining = state.timer.subject === "algebra" ? 7200 : 5400;
    state.timer.duration = state.timer.remaining;
    saveState();
    render();
    showToast("计时已重置。");
  }

  function setTimerSubject(subject) {
    const duration = subject === "algebra" ? 7200 : 5400;
    state.timer = { subject, duration, remaining: duration, running: false, endAt: null };
    saveState();
    render();
  }

  function cycleMode() {
    const order = ["core", "standard", "sprint"];
    const next = order[(order.indexOf(state.mode) + 1) % order.length];
    state.mode = next;
    saveState();
    showToast(`已切换：${modeLabel(next)}`);
    render();
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "toggle-task") {
      const id = target.dataset.id;
      state.taskDone[id] = !state.taskDone[id];
      saveState();
      render();
      if (state.taskDone[id]) {
        const dayTasks = tasksForDate(taskDateById(id) || DATA.tasks.find((item) => item.id === id)?.date);
        const allDone = dayTasks.length && dayTasks.every((task) => state.taskDone[task.id]);
        celebrate(allDone ? "这一天的任务全部完成，晶晶宝宝太稳啦！" : "完成一项！红题和公式进度已保存");
      }
      return;
    }
    if (action === "move-task") {
      moveTask(target.dataset.id, target.dataset.direction);
      return;
    }
    if (action === "select-plan-day") {
      selectedPlanDate = target.dataset.date;
      render();
      return;
    }
    if (action === "set-mode") {
      state.mode = target.dataset.mode;
      saveState();
      render();
      return;
    }
    if (action === "go-plan") {
      location.hash = "#plan";
      return;
    }
    if (action === "go-formulas") {
      location.hash = "#formulas";
      return;
    }
    if (action === "go-redbook") {
      location.hash = "#redbook";
      return;
    }
    if (action === "next-cheer") {
      state.cheerIndex = (Number(state.cheerIndex || 0) + 1) % CHEER_QUOTES.length;
      saveState();
      render();
      return;
    }
    if (action === "open-point") {
      openPoint(target.dataset.id);
      return;
    }
    if (action === "open-formula") {
      openFormulaModal(target.dataset.id);
      return;
    }
    if (action === "open-search") {
      openGlobalSearch("");
      return;
    }
    if (action === "global-suggestion") {
      const query = target.dataset.query || "";
      const input = document.getElementById("global-search-input");
      if (input) input.value = query;
      updateGlobalSearchResults(query);
      document.getElementById("global-search-input")?.focus();
      return;
    }
    if (action === "search-open-task") {
      selectedPlanDate = target.dataset.date;
      closeModal();
      location.hash = "#plan";
      return;
    }
    if (action === "load-more-points") {
      pointLimit += 12;
      render();
      return;
    }
    if (action === "load-more-formulas") {
      formulaLimit += 12;
      render();
      return;
    }
    if (action === "exam-bank-filter") {
      ui.examBankFilter = target.dataset.filter || "all";
      ui.examQuestionLimit = 6;
      render();
      return;
    }
    if (action === "load-more-exam") {
      ui.examQuestionLimit += 6;
      render();
      return;
    }
    if (action === "load-more-sprint") {
      ui.sprintQuestionLimit += 4;
      render();
      return;
    }
    if (action === "point-status") {
      const id = target.dataset.id;
      const keepPointModalOpen = Boolean(modalRoot.querySelector(".point-modal"));
      state.pointStatus[id] = target.dataset.value;
      saveState();
      render();
      if (keepPointModalOpen) openPoint(id);
      showToast("考点状态已保存。");
      return;
    }
    if (action === "question-status") {
      setQuestionStatus(target.dataset.id, target.dataset.value);
      return;
    }
    if (action === "open-question") {
      openQuestion(target.dataset.id);
      return;
    }
    if (action === "close-modal") {
      if (target.classList.contains("modal-backdrop") && event.target.closest("[data-stop-close]")) return;
      closeModal();
      return;
    }
    if (action === "toggle-formula") {
      const id = target.dataset.id;
      const keepFormulaModalOpen = Boolean(modalRoot.querySelector(".formula-modal"));
      state.formulaMastered[id] = !state.formulaMastered[id];
      saveState();
      render();
      if (keepFormulaModalOpen) openFormulaModal(id);
      return;
    }
    if (action === "formula-random") {
      randomFormula();
      return;
    }
    if (action === "formula-reveal") {
      flashRevealed = !flashRevealed;
      render();
      return;
    }
    if (action === "print-redbook" || action === "print-formulas") {
      window.print();
      return;
    }
    if (action === "timer-toggle") {
      startOrPauseTimer();
      return;
    }
    if (action === "timer-reset") {
      resetTimer();
      return;
    }
    if (action === "timer-subject") {
      setTimerSubject(target.dataset.subject);
      return;
    }
    if (action === "quick-mode") {
      cycleMode();
      return;
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "today-date") {
      selectedTodayDate = target.value;
      render();
    }
    if (action === "point-subject") {
      ui.pointSubject = target.value;
      pointLimit = 12;
      render();
    }
    if (action === "point-priority") {
      ui.pointPriority = target.value;
      pointLimit = 12;
      render();
    }
    if (action === "point-chapter") {
      ui.pointChapter = target.value;
      pointLimit = 12;
      render();
    }
    if (action === "formula-subject") {
      ui.formulaSubject = target.value;
      formulaLimit = 12;
      render();
    }
    if (action === "formula-priority") {
      ui.formulaPriority = target.value;
      formulaLimit = 12;
      render();
    }
    if (action === "formula-chapter") {
      ui.formulaChapter = target.value;
      formulaLimit = 12;
      render();
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    if (action === "question-note") {
      state.notes[target.dataset.id] = target.value;
      saveState();
      return;
    }
    if (action === "global-search-input") {
      updateGlobalSearchResults(target.value);
      return;
    }
    if (action === "point-search" || action === "formula-search") {
      clearTimeout(searchTimer);
      const value = target.value;
      const selectionStart = target.selectionStart;
      searchTimer = setTimeout(() => {
        if (action === "point-search") ui.pointSearch = value;
        else ui.formulaSearch = value;
        if (action === "point-search") pointLimit = 12;
        else formulaLimit = 12;
        render();
        const selector = action === "point-search" ? '[data-action="point-search"]' : '[data-action="formula-search"]';
        const restored = document.querySelector(selector);
        restored?.focus();
        restored?.setSelectionRange(selectionStart, selectionStart);
      }, 180);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
    if ((event.key === "Enter" || event.key === " ") && event.target.closest?.('[data-action="next-cheer"]')) {
      event.preventDefault();
      event.target.closest('[data-action="next-cheer"]').click();
    }
  });

  quickModeButton.addEventListener("click", cycleMode);
  globalSearchButton.addEventListener("click", () => openGlobalSearch(""));
  creditsButton.addEventListener("click", openCredits);

  window.addEventListener("hashchange", () => {
    currentRoute = (location.hash || "#today").slice(1);
    if (!["today", "plan", "points", "formulas", "redbook", "sprint"].includes(currentRoute)) {
      currentRoute = "today";
      location.hash = "#today";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  });

  setInterval(() => {
    updateTimerDisplay(true);
    updateHeaderCountdown();
  }, 1000);

  render();
})();
