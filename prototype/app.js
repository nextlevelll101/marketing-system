/* ContentOS clickable prototype. No backend; all data from data.js; state lives in memory.
   All text from data goes through esc() before it reaches innerHTML. */
(function () {
  "use strict";
  var D = window.DATA;

  // Wizard step 3: the client's goal for the whole strategy (sample).
  function goalStep() {
    var g = D.goal;
    var goals = [["leads", T("رسايل واستفسارات", "Inquiries and leads")], ["sales", T("بيع برنامج أو عرض", "Selling a program or offer")], ["growth", T("زيادة المتابعين", "Follower growth")], ["trust", T("ثقة ومعرفة بالبراند", "Trust and awareness")], ["launch", T("إطلاق حاجة جديدة", "A launch")]];
    return '<div class="stack"><p class="muted">' + T("العميل شغال على إيه طول الاستراتيجية دي؟ كل السكريبتات هتخدم الهدف ده: الهوك والكول تو أكشن والمحاور اللي تتقدم.", "What is the client working towards for this strategy? Every script serves this goal: the hook, the call to action and which pillars lead.") + '</p>' +
      '<b>' + T("الهدف الأساسي", "Main goal") + '</b><div class="chips">' + goals.map(function (x) {
        return '<button type="button" class="chip" aria-pressed="' + (g.type === x[0]) + '">' + x[1] + '</button>';
      }).join("") + '</div><div class="grid grid-2">' +
      '<label class="field">' + T("تفاصيل الهدف", "Goal details") + '<input class="input" dir="auto" value="' + L(g.detail) + '"></label>' +
      '<label class="field">' + T("رقم مستهدف (اختياري)", "Target number (optional)") + '<input class="input" dir="auto" value="' + L(g.target) + '"></label>' +
      '<label class="field">' + T("مدة الاستراتيجية", "Strategy period") + '<select class="select"><option>' + T("الشهر ده", "This month") + '</option><option selected>' + T("3 شهور", "3 months") + '</option><option>' + T("6 شهور", "6 months") + '</option></select></label></div></div>';
  }

  // Wizard step 6: three lists of reference accounts, each with its own job (sample links).
  function refsStep() {
    var kinds = [
      ["own", T("حساب العميل", "The client's account"), T("منه ناخد طريقة الكلام والكلمات. ده أقوى مصدر.", "Its voice and words. The strongest source.")],
      ["competitors", T("منافسين محليين", "Local competitors"), T("نفس المجال ونفس السوق. منهم طريقة الكلام وكلمات الجمهور ونسب المحاور، ويدعموا صوت العميل.", "Same niche, same market. Their way of talking, the audience's words and the pillar shares; they back up the client's voice.")],
      ["inspiration", T("حسابات إلهام", "Inspiration accounts"), T("أجانب في نفس المجال أو مصريين في مجال تاني. منهم الهيكل والهوكات وتكنيك الماركتنج بس، مش طريقة الكلام.", "Foreign accounts in the niche, or Egyptian accounts in other niches. Structure, hooks and marketing technique only, never their way of talking.")]
    ];
    return '<div class="stack"><p class="muted">' + T("حط روابط بس. هنحلل المحتوى العام من غير ما ندخل على أي حساب.", "Links only. We analyse public content without logging in to any account.") + '</p>' +
      '<div class="banner"><p>' + T("أي حاجة ناخدها من الحسابات دي لازم تناسب الجمهور المستهدف وهدف العميل، واللي مش مناسب مش هيتاخد.", "Anything taken from these accounts must fit the target audience and the client's goal; anything that doesn't is dropped.") + '</p></div>' +
      kinds.map(function (k) {
        return '<section class="card stack"><div><h3 class="tone-head">' + k[1] + '</h3><p class="meta">' + k[2] + '</p></div><ul class="ref-list">' + D.references[k[0]].map(function (r) {
          return '<li class="spread"><span class="row"><span class="badge"><bdi>' + esc(r.platform) + '</bdi></span><bdi dir="ltr" class="ref-url">' + esc(r.url) + '</bdi></span><button type="button" class="btn btn-ghost btn-sm">' + T("شيل", "Remove") + '</button></li>';
        }).join("") + '</ul><div class="row"><input class="input" dir="ltr" placeholder="https://" aria-label="' + k[1] + '"><button type="button" class="btn btn-secondary btn-sm">' + T("ضيف", "Add") + '</button></div></section>';
      }).join("") + '</div>';
  }

  // Sample counts of the coach's most used words and repeated phrases (the real system counts pasted captions).
  function toneCountCard() {
    function list(title, items) {
      return '<h3 class="tone-head">' + title + '</h3><ul class="chips tone-list" aria-label="' + title + '">' + items.map(function (w) {
        return '<li class="chip"><bdi dir="auto">' + w[0] + '</bdi><span class="badge">' + w[1] + '</span></li>';
      }).join("") + '</ul>';
    }
    return '<div class="card stack" style="margin-block-start:16px">' +
      list(T("أكتر الكلمات اللي بتتكرر", "Most used words"), D.toneCount.words) +
      list(T("جمل بتتكرر", "Repeated phrases"), D.toneCount.phrases) +
      '<p class="meta">' + T("بنعدّ الكلام الملزوق بس. الروابط مش بتتفتح. استوديو السكريبت هيستخدمهم في الكتابة في مكانهم.", "Only pasted text is counted. Links are not opened. Script Studio will use these naturally when writing.") + '</p></div>';
  }
  var S = {
    lang: localStorage.getItem("cos-lang") || "ar",
    sidebarCollapsed: localStorage.getItem("cos-sidebar") === "collapsed",
    segment: "beginners", compare: "busy", dialect: "egyptian", fixed: {},
    wizardStep: 1, wizardNiche: "fitness", wizardSub: null, wizardAlert: false, packTab: "pillars", reviewDecision: null, selectedLine: null,
    stateScreen: "S5", stateKind: "empty", sentToNext: false,
    consent: false, edits: {}, notes: {}, sent: { segment: "beginners", dialect: "egyptian" }, approved: false, exported: false,
    platforms: { "Instagram Reels": true, "TikTok": true, "YouTube Shorts": true, "Facebook": false, "LinkedIn": false }
  };

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]; }); }
  function T(ar, en) { return S.lang === "ar" ? ar : en; }
  function L(o) { return o ? esc(o[S.lang]) : ""; }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function seg(id) { return byId(D.segments, id); }
  function niche(id) { return byId(D.niches, id); }
  function genderLabel(g) { return g === "fem" ? T("مؤنث", "fem.") : T("مذكر", "masc."); }
  function dialectLabel(d) { return { egyptian: T("مصري", "Egyptian"), gulf: T("خليجي", "Gulf"), msa: T("فصحى مبسطة", "Simple MSA"), english: T("إنجليزي", "English") }[d]; }
  /* Arabic counted nouns: 1, 2, 3-10 (and 0), 11+ */
  function count(n, ar, en) {
    if (S.lang !== "ar") return n + " " + (n === 1 ? en[0] : en[1]);
    return n === 1 ? ar[0] : n === 2 ? ar[1] : n + " " + (n <= 10 ? ar[2] : ar[3]);
  }
  var N_IDEA = [["فكرة واحدة", "فكرتين", "أفكار", "فكرة"], ["idea", "ideas"]];
  var N_SCRIPT = [["سكريبت واحد", "سكريبتين", "سكريبتات", "سكريبت"], ["script", "scripts"]];
  var N_WARN = [["تنبيه واحد", "تنبيهين", "تنبيهات", "تنبيه"], ["warning", "warnings"]];
  /* current text of one part of a variant, after edits */
  function part(segId, dialect, name) { var e = S.edits[segId + "-" + dialect + "-" + name]; return e != null ? e : D.script.variants[segId][dialect][name]; }
  function variantName(segId, dialect) { return L(seg(segId).name) + " · " + dialectLabel(dialect); }
  var ICON_NEXT = '<svg class="icon icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ICON_BACK = '<svg class="icon icon-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var ICON_PLAY = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  function toast(msg) {
    var r = document.getElementById("toasts");
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    r.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }
  function setLang(l) {
    S.lang = l; localStorage.setItem("cos-lang", l);
    document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    render();
  }
  function credits() {
    var c = D.agency.credits, left = c.total - c.used, pct = Math.round(left / c.total * 100);
    return '<div class="credits" ' + (left < 50 ? 'data-low="true"' : "") + '>' + T("الكريدت ", "Credits ") + left + T(" من ", " of ") + c.total +
      '<div class="credits-bar" role="meter" aria-valuemin="0" aria-valuemax="' + c.total + '" aria-valuenow="' + left + '" aria-label="' + T("الكريدت", "Credits") + '"><span style="inline-size:' + pct + '%"></span></div></div>';
  }
  function langSwitch() {
    return '<div class="lang-switch" role="group" aria-label="' + T("اللغة", "Language") + '"><button type="button" data-lang="ar" aria-pressed="' + (S.lang === "ar") + '">عربي</button><button type="button" data-lang="en" aria-pressed="' + (S.lang === "en") + '">English</button></div>';
  }
  function notLegal() { return '<p class="not-legal">' + T("التنبيهات دي للمساعدة ومش استشارة قانونية.", "Warnings help you review. They are not legal advice.") + '</p>'; }

  /* ---------- shell ---------- */
  var NAV = [
    ["home", "S1", "الرئيسية", "Home"], ["new-client", "S2", "عميل جديد", "New client"], ["pack", "S3", "باكدج الفيتنس", "Fitness pack"],
    ["plan", "S4", "خطة الشهر", "Month plan"], ["studio", "S5", "استوديو السكريبت", "Script Studio"], ["approval", "S6", "مسار الموافقات", "Approval path"],
    ["review", "S7", "مراجعة بالرابط (موبايل)", "Review by link (phone)"], ["settings", "S11", "الإعدادات", "Settings"], ["states", "S12", "الحالات", "States"],
    ["video", "S8", "مراجعة الفيديو (بعدين)", "Video review (later)", "out"], ["portal", "S9", "بوابة العميل (مش مخططة)", "Client portal (not planned)", "out"],
    ["report", "S10", "تقرير الشهر (بعدين)", "Month report (later)", "out"]
  ];
  // Sidebar groups, in the order the work flows; the real system uses the same first three.
  // Line icons; the same paths as frontend/src/icons.tsx (tools/check_parity.py compares them).
  var ICON_PATHS = {
    home: "M3 10.5 12 3l9 7.5V21H3z M9 21v-6h6v6",
    plan: "M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4",
    studio: "M4 20h4L19 9l-4-4L4 16z M14 6l4 4",
    approval: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M8 12l3 3 5-6",
    review: "M7 2h10v20H7z M11 18h2",
    newClient: "M15 20a6 6 0 0 0-12 0 M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M16 11h6",
    pack: "M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10",
    settings: "M4 6h9 M17 6h3 M4 12h3 M11 12h9 M4 18h11 M19 18h1 M15 4v4 M9 10v4 M17 16v4",
    states: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5",
    video: "M3 6h13v12H3z M16 10l5-3v10l-5-3z",
    portal: "M4 4h16v16H4z M4 9h16 M9 9v11",
    report: "M4 20V11 M10 20V4 M16 20v-7 M3 20h18",
    demo: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3",
    panel: "M3 4h18v16H3z M9 4v16"
  };
  var NAV_ICON = { "home": "home", "new-client": "newClient", "pack": "pack", "plan": "plan", "studio": "studio", "approval": "approval", "review": "review", "settings": "settings", "states": "states", "video": "video", "portal": "portal", "report": "report" };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON_PATHS[name] + '"/></svg>';
  }
  var NAV_GROUPS = [
    [T("الشغل اليومي", "Daily work"), ["home", "plan", "studio", "approval", "review"]],
    [T("العملاء", "Clients"), ["new-client", "pack"]],
    [T("الحساب", "Account"), ["settings"]],
    [T("للعرض بس", "Demo only"), ["states"]],
    [T("مش في الـMVP", "Not in the MVP"), ["video", "portal", "report"]]
  ];
  function shell(route, body) {
    var byId = {};
    NAV.forEach(function (n) { byId[n[0]] = n; });
    var nav = NAV_GROUPS.map(function (g, gi) {
      return '<div class="nav-group" role="group" aria-labelledby="nav-g' + gi + '"><div class="nav-section" id="nav-g' + gi + '">' + g[0] + '</div>' + g[1].map(function (id) {
        var n = byId[id];
        return '<a class="nav-link" href="#/' + n[0] + '"' + (n[0] === route ? ' aria-current="page"' : "") + (S.sidebarCollapsed ? ' title="' + T(n[2], n[3]) + '"' : "") + '>' + icon(NAV_ICON[n[0]]) + '<span class="nav-label">' + T(n[2], n[3]) + '</span><span class="screen-tag">' + n[1] + '</span></a>';
      }).join("") + '</div>';
    }).join("");
    var label = S.sidebarCollapsed ? T("كبّر القايمة الجانبية", "Expand sidebar") : T("صغّر القايمة الجانبية", "Collapse sidebar");
    return '<div class="app" data-collapsed="' + S.sidebarCollapsed + '"><nav class="sidebar" id="sidebar" aria-label="' + T("التنقل", "Navigation") + '"><div class="brand"><span class="brand-mark">C</span><span class="nav-label">ContentOS</span>' +
      '<button type="button" class="sidebar-toggle" data-sidebar-toggle aria-controls="sidebar" aria-expanded="' + !S.sidebarCollapsed + '" aria-label="' + label + '" title="' + label + '">' + icon("panel") + '</button></div>' +
      nav +
      '<div class="sidebar-user"><span class="avatar" aria-hidden="true">' + esc(D.user.name[S.lang].charAt(0)) + '</span><div class="sidebar-user-text"><b>' + L(D.user.name) + '</b><div class="meta">' + L(D.user.role) + '</div></div></div></nav>' +
      '<div class="main-col"><div class="topbar">' + credits() + '</div>' +
      '<main class="page" id="main" tabindex="-1">' + body + '</main></div></div>';
  }
  /* The prototype runs on sample data only; the real system (frontend/) never loads data.js. */
  function demoBanner() {
    return '<div class="banner banner-warn demo-banner" role="note"><p><b>' + T("نسخة تجريبية ببيانات وهمية.", "Demo with sample data.") + '</b> ' +
      T("مفيش حاجة بتتحفظ، والأسماء والأرقام متألفة.", "Nothing is saved; names and numbers are made up.") + ' <a href="/">' + T("افتح النظام الحقيقي", "Open the real system") + '</a></p></div>';
  }
  function header(title, sub, actions) {
    return '<header class="page-header"><div><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : "") + '</div>' + (actions ? '<div class="row">' + actions + '</div>' : "") + '</header>';
  }

  /* ---------- S1 Agency home ---------- */
  // One shape for every stat tile: label, number, and a note or a link.
  function stat(label, value, foot, href) {
    return '<div class="card stat"><span class="stat-label" title="' + label + '">' + label + '</span><b>' + value + '</b>' +
      (href ? '<a class="stat-foot" href="' + href + '">' + foot + '</a>' : '<span class="stat-foot">' + foot + '</span>') + '</div>';
  }
  function home(state) {
    if (state === "empty") return header(T("صباح الخير يا سارة", "Good morning, Sara")) +
      '<div class="empty"><h3>' + T("لسه مفيش عملاء", "No clients yet") + '</h3><p>' + T("ضيف أول عميل واختار تخصصه، والباكدج بتتحمل لوحدها.", "Add your first client and pick their niche; the pack loads itself.") + '</p><a class="btn btn-primary" href="#/new-client">' + T("ضيف عميل", "Add a client") + '</a></div>';
    if (state === "loading") return header(T("صباح الخير يا سارة", "Good morning, Sara")) + skeletonRows(4);
    if (state === "error") return header(T("صباح الخير يا سارة", "Good morning, Sara")) + errorBox();
    var rows = D.clients.map(function (c) {
      var m = c.month, tot = Math.max(m.ideas, 1), n = niche(c.niche);
      return '<tr><td><div class="row"><span class="avatar" aria-hidden="true">' + esc(c.name[S.lang].charAt(0)) + '</span><div><b>' + L(c.name) + '</b><div class="meta"><bdi>' + esc(c.handle) + '</bdi> · ' + T("باكدج ", "pack ") + esc(c.pack) + '</div></div></div></td>' +
        '<td><span class="badge badge-niche">' + L(n.name) + '</span></td>' +
        '<td class="cell-month"><div class="progress" aria-hidden="true"><span style="inline-size:' + (m.approved / tot * 100) + '%;background:var(--color-ok)"></span><span style="inline-size:' + (m.waiting / tot * 100) + '%;background:var(--color-warn)"></span><span style="inline-size:' + ((m.scripts - m.approved - m.waiting) / tot * 100) + '%;background:var(--color-data)"></span></div>' +
        '<div class="meta">' + count(m.ideas, N_IDEA[0], N_IDEA[1]) + ' · ' + count(m.scripts, N_SCRIPT[0], N_SCRIPT[1]) + ' · ' + m.waiting + T(m.waiting === 1 ? " مستني موافقة" : " مستنيين موافقة", " waiting") + ' · ' + m.approved + T(m.approved === 1 ? " اتوافق عليه" : " اتوافق عليهم", " approved") + '</div></td>' +
        '<td>' + (c.warnings ? '<span class="badge badge-warn">' + count(c.warnings, N_WARN[0], N_WARN[1]) + '</span>' : '<span class="badge badge-ok">' + T("مفيش تنبيهات", "No warnings") + '</span>') + '</td>' +
        '<td class="cell-action"><a class="btn btn-secondary btn-sm" href="#/plan" aria-label="' + T("افتح ", "Open ") + L(c.name) + '">' + T("افتح", "Open") + ICON_NEXT + '</a></td></tr>';
    }).join("");
    return header(T("صباح الخير يا سارة", "Good morning, Sara"), T("4 عملاء · 3 حاجات محتاجة انتباهك النهارده.", "4 clients · 3 things need your attention today."), '<a class="btn btn-primary" href="#/new-client">' + T("عميل جديد", "New client") + '</a>') +
      '<div class="grid grid-4 section">' +
      stat(T("جاهزة للتصدير", "Ready to export"), S.approved && !S.exported ? 4 : 3, T("صدّرها لأداتكم", "Export to your tool"), "#/approval") +
      stat(T("مستنية موافقة", "Awaiting approval"), 6, T("أقدمها من يومين", "oldest 2 days")) +
      stat(T("فيها تنبيهات", "With warnings"), 4, T("افتح أول واحدة", "Open the first one"), "#/studio") +
      stat(T("الكريدت الفاضل", "Credits left"), 310, T("بيتجدد 1 يناير", "renews 1 January")) + '</div>' +
      '<div class="banner banner-warn section" role="status"><p>' + T("باور زون: سكريبت فيه صورة قبل وبعد، ومفيش موافقة مكتوبة مسجلة للشخص اللي فيها. مينفعش يتوافق عليه لحد ما الموافقة تتسجل.", "Power Zone: a script uses a before-and-after photo with no written consent on record. It cannot be approved until consent is recorded.") + '</p></div>' +
      '<section class="section"><div class="spread"><h2>' + T("العملاء · ديسمبر", "Clients · December") + '</h2><div class="legend"><span><i class="dot" style="background:var(--color-ok)"></i> ' + T("اتوافق عليه", "approved") + '</span><span><i class="dot" style="background:var(--color-warn)"></i> ' + T("مستني", "waiting") + '</span><span><i class="dot" style="background:var(--color-data)"></i> ' + T("مسودة", "draft") + '</span></div></div><div class="table-wrap" style="margin-block-start:12px"><table class="index client-table"><caption class="visually-hidden">' + T("العملاء", "Clients") + '</caption><thead><tr><th scope="col">' + T("العميل", "Client") + '</th><th scope="col">' + T("التخصص", "Niche") + '</th><th scope="col">' + T("شغل الشهر", "This month") + '</th><th scope="col">' + T("التنبيهات", "Warnings") + '</th><th scope="col"><span class="visually-hidden">' + T("إجراءات", "Actions") + '</span></th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  /* ---------- S2 sub-niches (data from packs/sub-niches.json via sub-niches.js) ---------- */
  var SUB = window.SUB_NICHES;
  function subsOf(id) { return (SUB && SUB.niches[id]) || []; }
  function ageRange(a) { return T("من", "From") + " " + a[0] + " " + T("لحد", "to") + " " + a[1] + " " + T("سنة", "years"); }
  function subGender(g) { return g === "any" ? T("رجالة وستات", "Men and women") : g === "fem" ? T("ستات", "Women") : T("رجالة", "Men"); }
  function subPicker(nicheId) {
    var items = subsOf(nicheId);
    if (!items.length) return "";
    var name = "subniche-" + nicheId;
    return '<fieldset class="plain-fieldset sub-niches"><legend class="field-legend">' + T("التخصصات الفرعية", "Sub-niches") + '</legend>' +
      '<p class="meta">' + T("كل اختيار شخص واحد محدد تبني عليه البراند والمحتوى. اخترنا اللي محتواهم لسه قليل. اختياري.", "Each option is one exact person to build the brand and content on. We picked those whose content still looks thin. Optional.") + '</p>' +
      '<p class="meta">' + L(SUB.notice) + ' ' + T("آخر مراجعة", "Last checked") + ': <bdi dir="ltr">' + esc(SUB.checked) + '</bdi></p>' +
      '<label class="chip sub-general" data-checked="' + (S.wizardSub === null) + '"><input type="radio" name="' + name + '" data-sub=""' + (S.wizardSub === null ? " checked" : "") + '> ' + T("عام، من غير تخصص فرعي", "General, no sub-niche") + '</label>' +
      '<ul class="sub-list">' + items.map(function (s) {
        var on = S.wizardSub === s.id, id = name + "-" + s.id;
        return '<li class="card sub-card" data-checked="' + on + '"><label class="sub-pick"><input type="radio" name="' + name + '" data-sub="' + esc(s.id) + '"' + (on ? " checked" : "") + ' aria-describedby="' + id + '-tags ' + id + '-who ' + id + '-promise"><b>' + L(s.name) + '</b>' +
          '<span class="badge ' + (s.evidence === "source" ? "badge-ok" : "badge-soon") + '">' + (s.evidence === "source" ? T("عليه مصدر", "Has a source") : T("مالقيناش مصدر", "No source found")) + '</span>' +
          (s.legal_review ? '<span class="badge badge-warn">' + T("محتاج مراجعة قانونية", "Needs legal review") + '</span>' : "") + '</label>' +
          '<section class="sub-part" aria-labelledby="' + id + '-who-h"><h4 class="sub-h" id="' + id + '-who-h">' + T("مين بالظبط", "Exactly who") + '</h4>' +
          '<ul class="sub-tags" id="' + id + '-tags"><li>' + ageRange(s.age) + '</li><li>' + subGender(s.gender) + '</li><li>' + dialectLabel(s.dialect) + '</li><li>' + L(s.place) + '</li></ul>' +
          '<p class="sub-who" id="' + id + '-who">' + L(s.who) + '</p></section>' +
          '<section class="sub-pitch" aria-labelledby="' + id + '-pitch-h"><h4 class="sub-h" id="' + id + '-pitch-h">' + T("تقدّم نفسك إزاي", "How you position yourself") + '</h4><p id="' + id + '-promise">' + L(s.promise) + '</p></section>' +
          '<details class="sub-more"><summary>' + T("المشكلة والفرصة والمصادر", "Problem, opening and sources") + '</summary>' +
          '<dl class="sub-facts"><dt>' + T("المشكلة", "Their problem") + '</dt><dd>' + L(s.pain) + '</dd><dt>' + T("ليه فرصة", "Why it is open") + '</dt><dd>' + L(s.gap) + '</dd></dl>' +
          (s.sources.length ? '<ul class="sub-sources">' + s.sources.map(function (src) {
            return /^https:\/\//.test(src.url) ? '<li><a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer" dir="auto">' + esc(src.title) + '<span class="visually-hidden"> (' + T("بيفتح في تابة جديدة", "opens in a new tab") + ')</span></a></li>' : "";
          }).join("") + '</ul>' : "") + '</details></li>';
      }).join("") + '</ul></fieldset>';
  }
  function pickedSub() {
    var items = subsOf(S.wizardNiche);
    for (var i = 0; i < items.length; i++) if (items[i].id === S.wizardSub) return items[i];
    return null;
  }

  /* ---------- S2 New client wizard ---------- */
  function newClient() {
    var steps = [T("التخصص", "Niche"), T("الشرايح", "Segments"), T("الهدف", "Goal"), T("المنصات", "Platforms"), T("نبرة الصوت", "Tone"), T("الحسابات المرجعية", "Reference accounts"), T("المراجعين", "Approvers")];
    var stepper = '<ol class="wizard-steps">' + steps.map(function (s, i) {
      var n = i + 1; return '<li' + (n === S.wizardStep ? ' aria-current="step"' : "") + (n < S.wizardStep ? ' class="done"' : "") + '>' + n + '. ' + s + '</li>';
    }).join("") + '</ol>';
    var body = "";
    if (S.wizardStep === 1) {
      body = '<label class="field" style="max-inline-size:420px">' + T("اسم العميل", "Client name") + '<input class="input" value="' + L(D.clients[0].name) + '"></label>' +
        '<h3 style="margin-block:20px 8px">' + T("اختار التخصص", "Pick the niche") + '</h3><div class="grid grid-3">' + D.niches.map(function (n) {
          return '<button type="button" class="card niche-card" data-niche="' + n.id + '" aria-pressed="' + (S.wizardNiche === n.id) + '" data-live="' + !!n.live + '"><b>' + L(n.name) + '</b>' +
            (n.live ? '<span class="badge badge-ok">' + T("متاح", "Live") + '</span>' : '<span class="badge badge-soon">' + T("قريب", "Coming soon") + '</span>') + (n.note ? '<span class="meta">' + L(n.note) + '</span>' : "") + '</button>';
        }).join("") + '</div>' +
        subPicker(S.wizardNiche) +
        (S.wizardNiche === "fitness" ? '<div class="banner banner-ok" style="margin-block-start:16px" role="status"><p>' + T("باكدج الفيتنس 0.1 اتحملت: 4 محاور، 6 أشكال سكريبت، 48 كلمة في القاموس، 7 قواعد مراجعة، مسار موافقة، 3 مقاييس.", "Fitness pack 0.1 loaded: 4 pillars, 6 script formats, 48 dictionary words, 7 review rules, an approval path, 3 metrics.") + '</p></div>' : "");
    } else if (S.wizardStep === 2) {
      body = '<p class="muted">' + T("كل شريحة ليها 5 أبعاد. الذكاء الاصطناعي بيغير النبرة والهوك والشكل على حسبهم.", "Each segment has 5 dimensions. The AI changes the tone, hook and format to fit them.") + '</p><p class="meta">' + T("الشرايح دي هي الجمهور المستهدف. كل حاجة بعد كده لازم تناسبهم.", "These segments are the target audience. Everything after this must fit them.") + '</p>' + (pickedSub() ? '<p class="meta">' + T("ملينا أول شريحة من التخصص الفرعي اللي اخترته. عدّلها لو محتاج.", "We filled the first segment from the sub-niche you picked. Edit it if you need to.") + '</p>' : "") + '<div class="stack">' + (pickedSub() ? [(function (p) {
        return { name: p.name, gender: p.gender === "fem" ? "fem" : "masc", dialect: p.dialect, life: { ar: "من " + p.age[0] + " لحد " + p.age[1] + " سنة، " + p.place.ar, en: "From " + p.age[0] + " to " + p.age[1] + " years, " + p.place.en }, awareness: "discovering", platform: "Reels, TikTok", motivation: "health" };
      })(pickedSub())] : D.segments).map(function (s) {
        return '<div class="card"><div class="spread"><b>' + L(s.name) + '</b><span class="badge">' + dialectLabel(s.dialect) + ' · ' + genderLabel(s.gender) + '</span></div><dl class="dims" style="margin-block:12px 0">' +
          '<div><dt>' + T("السن والمرحلة", "Age and life stage") + '</dt><dd>' + L(s.life) + '</dd></div>' +
          '<div><dt>' + T("اللهجة", "Dialect") + '</dt><dd>' + dialectLabel(s.dialect) + '</dd></div>' +
          '<div><dt>' + T("مرحلة الوعي", "Awareness stage") + '</dt><dd>' + ({ discovering: T("لسه بيكتشفوا", "Just discovering"), comparing: T("بيقارنوا", "Comparing"), ready: T("جاهزين يشتروا", "Ready to buy") })[s.awareness] + '</dd></div>' +
          '<div><dt>' + T("المنصة", "Platform") + '</dt><dd><bdi>' + esc(s.platform) + '</bdi></dd></div>' +
          '<div><dt>' + T("الدافع", "Motivation") + '</dt><dd>' + ({ looks: T("الشكل", "Looks"), health: T("الصحة", "Health"), money: T("الفلوس", "Money"), time: T("الوقت", "Time") })[s.motivation] + '</dd></div></dl></div>';
      }).join("") + '<button class="btn btn-secondary" type="button" data-proto="1">+ ' + T("شريحة جديدة", "New segment") + '</button></div>';
    } else if (S.wizardStep === 3) {
      body = goalStep();
    } else if (S.wizardStep === 4) {
      body = '<div class="chips">' + Object.keys(S.platforms).map(function (p) {
        return '<button type="button" class="chip" data-platform="' + p + '" aria-pressed="' + S.platforms[p] + '"><bdi>' + p + '</bdi></button>';
      }).join("") + '</div><p class="meta" style="margin-block-start:12px">' + T("ContentOS مبينشرش. بيصدّر السكريبتات المتوافق عليها للأداة اللي بتستخدموها.", "ContentOS doesn't publish. It exports approved scripts to the tool you already use.") + '</p>';
    } else if (S.wizardStep === 5) {
      body = '<label class="field">' + T("روابط آخر بوستات أو كابشنز ملزوقة", "Links to recent posts, or pasted captions") + '<textarea class="input" rows="5">https://www.instagram.com/p/EXAMPLE1/\nأول يوم ليا في الجيم وأنا مش فاهم أي حاجة 😅 بس قررت أكمل...</textarea></label>' +
        '<label class="row" style="margin-block-start:12px"><input type="checkbox" id="consent"' + (S.consent ? " checked" : "") + '> ' + T("صاحب الحساب وافق إننا نستخدم بوستاته عشان نتعلم نبرته.", "The account owner agreed we can use their posts to learn their tone.") + '</label>' +
        (!S.consent ? '<p class="meta">' + T("من غير الموافقة دي مش هنتعلم النبرة. ممكن تكمّل وتضيفها بعدين.", "Without this consent we won't learn the tone. You can go on and add it later.") + '</p>' :
        '<div class="card" style="margin-block-start:16px"><b>' + T("نبرة الصوت (معاينة)", "Tone profile (preview)") + '</b><ul class="muted"><li>' + T("جمل قصيرة، بيكلم المتابع بـ\"إنت\"", "Short sentences, talks to the follower as \"you\"") + '</li><li>' + T("هزار خفيف على نفسه", "Light self-deprecating humor") + '</li><li>' + T("بيخلط كلمات جيم إنجليزي: reps, cardio", "Mixes English gym words: reps, cardio") + '</li></ul><span class="meta">' + T("حوالي 2 كريدت", "about 2 credits") + '</span></div>' + toneCountCard());
    } else if (S.wizardStep === 6) {
      body = refsStep();
    } else {
      body = '<div class="stack"><div class="card spread"><div><b>' + T("الكوتش: أنا (صاحب القناة)", "Coach: me (channel owner)") + '</b><div class="meta">' + T("مراجع متخصص · بالرابط من غير تسجيل", "Expert reviewer · by link, no login") + '</div></div><button class="btn btn-secondary btn-sm" type="button" data-copy="1">' + T("انسخ الرابط", "Copy link") + '</button></div>' +
        '<div class="banner" role="status"><p>' + T("مسار الموافقات في باكدج الفيتنس: لو الكوتش هو نفسه العميل، خطوة العميل بتتدمج مع خطوة الكوتش، فالكوتش بيوافق مرة واحدة بس. شيل العلامة لو العميل شخص تاني.", "The Fitness pack's approval path: when the coach is also the client, the client step merges into the coach step, so the coach approves once. Untick if the client is someone else.") + '</p></div>' +
        '<label class="row"><input type="checkbox" checked> ' + T("الكوتش هو نفسه العميل", "The coach is also the client") + '</label></div>';
    }
    var nav = (S.wizardStep === 1 && S.wizardAlert ? '<p class="wiz-alert" role="alert">' + T("التخصص ده لسه مش متاح. تقدر تشوف تخصصاته الفرعية، بس اختار تخصص متاح عشان تكمل.", "This niche is not live yet. You can look at its sub-niches, but pick a live niche to go on.") + '</p>' : "") +
      '<div class="row" style="margin-block-start:24px">' + (S.wizardStep > 1 ? '<button class="btn btn-ghost" type="button" data-wiz="-1">' + ICON_BACK + T("رجوع", "Back") + '</button>' : "") +
      (S.wizardStep < 7 ? '<button class="btn btn-primary" type="button" data-wiz="1">' + T("التالي", "Next") + ICON_NEXT + '</button>' : '<a class="btn btn-primary" href="#/plan">' + T("خلّص وافتح خطة الشهر", "Finish and open the month plan") + '</a>') +
      '<span class="kbd-note">' + T("هدف: أقل من 10 دقايق", "Target: under 10 minutes") + '</span></div>';
    return header(T("عميل جديد", "New client")) + stepper + '<div class="card">' + body + nav + '</div>';
  }

  /* ---------- S3 Niche Pack ---------- */
  function pack() {
    var tabs = [["pillars", "المحاور", "Pillars"], ["formats", "أشكال السكريبت", "Script formats"], ["dictionary", "القاموس", "Dictionary"], ["rules", "قواعد المراجعة", "Review rules"], ["path", "مسار الموافقات", "Approval path"], ["metrics", "مقاييس النجاح", "Success metrics"]];
    var tabBar = '<div class="tabs" role="tablist">' + tabs.map(function (t) { return '<button class="tab" role="tab" data-tab="' + t[0] + '" aria-selected="' + (S.packTab === t[0]) + '">' + T(t[1], t[2]) + '</button>'; }).join("") + '</div>';
    var c = "";
    if (S.packTab === "pillars") {
      c = '<div class="stack">' + D.pillars.map(function (p) { return '<div class="card spread"><b>' + L(p.name) + '</b><span>' + T("نسبة مقترحة ", "Suggested share ") + p.target + '%</span></div>'; }).join("") + '</div>';
    } else if (S.packTab === "formats") {
      var f = [[T("تكنيك في 30 ثانية", "Technique in 30 seconds"), T("باكدج", "Pack")], [T("خرافة وحقيقة", "Myth and fact"), T("باكدج", "Pack")], [T("سؤال من الكومنتات", "Question from the comments"), T("باكدج", "Pack")], [T("يوم في حياة الكوتش", "A day in the coach's life"), T("باكدج", "Pack")], [T("لقاء في دقيقة", "Interview in a minute"), T("شكل الإيجنسي", "Agency format")], [T("رحلة مبتدئ: الأسبوع رقم", "Beginner journey: week N"), T("شكل الإيجنسي", "Agency format")]];
      c = '<div class="grid grid-2">' + f.map(function (x) { return '<div class="card"><div class="spread"><b>' + x[0] + '</b><span class="badge">' + x[1] + '</span></div><p class="meta">' + T("هوك · محتوى · كول تو أكشن", "Hook · body · CTA") + '</p></div>'; }).join("") + '</div><button class="btn btn-secondary" style="margin-block-start:12px" type="button">+ ' + T("ضيف شكل خاص بالإيجنسي", "Add an agency format") + '</button>';
    } else if (S.packTab === "dictionary") {
      c = '<div class="table-wrap"><table class="index"><thead><tr><th>' + T("بدل", "Instead of") + '</th><th>' + T("جمهورك بيقول", "Your audience says") + '</th><th>' + T("النوع", "Type") + '</th></tr></thead><tbody>' +
        '<tr><td>تكرارات</td><td>عدات</td><td><span class="badge badge-info">' + T("كلمة الجمهور", "Audience word") + '</span></td></tr>' +
        '<tr><td>نظام غذائي</td><td>أكل صحي</td><td><span class="badge badge-info">' + T("كلمة الجمهور", "Audience word") + '</span></td></tr>' +
        '<tr><td>حرق الدهون المضمون</td><td>—</td><td><span class="badge badge-stop">' + T("ممنوعة", "Banned") + '</span></td></tr>' +
        '<tr><td>منشطات</td><td>—</td><td><span class="badge badge-warn">' + T("حساسة", "Sensitive") + '</span></td></tr></tbody></table></div>';
    } else if (S.packTab === "rules") {
      var rules = [["fit-promise-weight-001", "warn", T("وعد برقم في نزول الوزن", "Numeric weight-loss promise")], ["fit-consent-002", "needs-approval", T("قبل وبعد من غير موافقة مكتوبة", "Before-and-after without written consent")], ["fit-minors-003", "needs-approval", T("ظهور أطفال أو قُصّر", "Children or minors shown")], ["fit-supplement-005", "warn", T("ادعاء طبي عن مكمل", "Medical claim about a supplement")], ["fit-meta-ads-006", "info", T("إعلانات نزول الوزن 18+ عند Meta", "Meta weight-loss ads are 18+")]];
      c = '<div class="table-wrap"><table class="index"><thead><tr><th>ID</th><th>' + T("القاعدة", "Rule") + '</th><th>' + T("الدرجة", "Severity") + '</th><th>' + T("البلد", "Jurisdiction") + '</th><th>' + T("اتراجع", "Checked") + '</th></tr></thead><tbody>' + rules.map(function (r) {
        var cls = { warn: "badge-warn", "needs-approval": "badge-stop", info: "badge-info" }[r[1]];
        var lab = { warn: T("تنبيه", "Warn"), "needs-approval": T("محتاج موافقة", "Needs approval"), info: T("معلومة", "Info") }[r[1]];
        return '<tr><td class="mono">' + r[0] + '</td><td>' + r[2] + '</td><td><span class="badge ' + cls + '">' + lab + '</span></td><td>EG</td><td>2026-12-02</td></tr>';
      }).join("") + '</tbody></table></div>' + notLegal() + '<p class="meta">' + T("المصادر بتتأكد في المرحلة 4.", "Sources are verified in Stage 4.") + '</p>';
    } else if (S.packTab === "path") {
      c = '<ol class="stepper stepper-vertical"><li data-state="done">1. ' + T("موافقة الفريق", "Team sign-off") + '</li><li data-state="done">2. ' + T("الكوتش يراجع صحة التمرين", "Coach checks exercise correctness") + '</li><li data-state="done">3. ' + T("العميل يوافق (بيتدمج لو الكوتش هو العميل)", "Client approves (merged when the coach is the client)") + '</li></ol>';
    } else {
      c = '<div class="stack">' + D.report.metrics.map(function (m) { return '<div class="card"><b>' + L(m.name) + '</b><p class="meta">' + T("بيتقاس إزاي: ", "How it's measured: ") + L(m.how) + '</p></div>'; }).join("") + '</div>';
    }
    return header(T("باكدج الفيتنس", "Fitness pack"), T("إصدار 0.1 · العميل مثبت على الإصدار ده", "Version 0.1 · this client is pinned to this version"), '<span class="badge badge-niche">' + T("فيتنس", "Fitness") + '</span><button class="btn btn-secondary btn-sm" type="button">' + T("عدّل", "Edit") + '</button>') + tabBar + c;
  }

  /* ---------- S4 Month plan ---------- */
  function plan(state) {
    if (state === "empty") return header(T("خطة ديسمبر", "December plan")) + '<div class="empty"><h3>' + T("بنك الأفكار فاضي", "The Idea Bank is empty") + '</h3><p>' + T("هات أسئلة من الكومنتات، أو حوّل برنامج تمرين لسلسلة، أو ابدأ من أحسن أفكار الشهر اللي فات.", "Pull questions from comments, turn a workout program into a series, or start from last month's best ideas.") + '</p><button class="btn btn-primary" type="button">' + T("هات أفكار", "Get ideas") + '</button></div>';
    if (state === "loading") return header(T("خطة ديسمبر", "December plan")) + skeletonRows(3);
    if (state === "error") return header(T("خطة ديسمبر", "December plan")) + errorBox();
    var src = { comments: T("من الكومنتات", "From comments"), program: T("من برنامج تمرين", "From a program"), own: T("فكرتك", "Your idea"), best: T("من أحسن الشهر اللي فات", "From last month's best") };
    function ideaCard(i) { var p = byId(D.pillars, i.pillar); return '<div class="idea" draggable="true" data-idea="' + i.id + '" tabindex="0"><b>' + L(i.title) + '</b><div class="source-tag">' + L(p.name) + ' · ' + src[i.source] + '</div></div>'; }
    var bank = D.ideas.filter(function (i) { return !i.week; }).map(ideaCard).join("") || '<p class="meta">' + T("كل الأفكار اتوزعت", "All ideas placed") + '</p>';
    var weeks = [1, 2, 3, 4].map(function (w) {
      return '<div class="week" data-week="' + w + '"><b>' + T("الأسبوع ", "Week ") + w + '</b>' + D.ideas.filter(function (i) { return i.week === w; }).map(ideaCard).join("") + '</div>';
    }).join("");
    var mix = D.pillars.map(function (p) {
      var planned = plannedShare(p.id);
      return '<div class="pillar-bar"><span>' + L(p.name) + '</span><div class="pillar-track" aria-hidden="true"><span class="plan" style="inline-size:' + planned + '%"></span><span class="target" style="inset-inline-start:' + p.target + '%"></span></div><span class="meta">' + planned + '% / ' + p.target + '%</span></div>';
    }).join("");
    return header(T("خطة ديسمبر", "December plan"), L(D.clients[0].name), '<a class="btn btn-primary" href="#/studio">' + T("اكتب سكريبت لأول فكرة", "Write the first script") + '</a>') +
      '<div class="grid grid-2 section"><div class="card stack"><div class="spread"><b>' + T("توزيع المحاور: المخطط مقابل الهدف", "Pillar mix: planned against target") + '</b><span class="legend"><span><i class="dot" style="background:var(--color-data)"></i> ' + T("مخطط", "planned") + '</span><span><i class="dot" style="background:var(--color-accent)"></i> ' + T("الهدف", "target") + '</span></span></div>' + mix + '</div>' +
      '<div class="card"><b>' + T("بنك الأفكار", "Idea Bank") + '</b><p class="meta">' + T("اسحب فكرة لأسبوع، أو اختارها واضغط Enter عشان تروح أول أسبوع فاضي.", "Drag an idea into a week, or focus it and press Enter to place it in the first open week.") + '</p><div class="stack week" data-week="0">' + bank + '</div></div></div>' +
      '<div class="weeks">' + weeks + '</div>';
  }
  function plannedShare(pid) {
    var placed = D.ideas.filter(function (i) { return i.week; });
    if (!placed.length) return 0;
    return Math.round(placed.filter(function (i) { return i.pillar === pid; }).length / placed.length * 100);
  }

  /* ---------- S5 Script Studio ---------- */
  function scriptBlocks(segId, dialect, opts) {
    var flag = D.script.flag[dialect], key = segId + "-" + dialect, ed = opts && opts.editable;
    var v = { hook: part(segId, dialect, "hook"), body: part(segId, dialect, "body"), cta: part(segId, dialect, "cta") };
    var body = esc(v.body);
    if (v.body.indexOf(flag) >= 0) body = body.replace(esc(flag), '<mark class="flag">' + esc(flag) + '</mark>');
    function editAttr(name, label) { return ed ? ' contenteditable="true" spellcheck="false" role="textbox" aria-multiline="true" aria-label="' + label + '" data-edit="' + key + "-" + name + '"' : ""; }
    if (dialect === "egyptian") body = body.replace("عدات", '<span class="dict-hint" title="' + esc(D.script.dictHint.note[S.lang]) + '">عدات</span>');
    var dirAttr = dialect === "english" ? ' dir="ltr" lang="en"' : ' dir="rtl" lang="ar"';
    return '<div class="script"' + (opts && opts.label ? ' aria-label="' + esc(opts.label) + '"' : "") + '>' +
      '<div class="script-block"><div class="script-block-label"><span>' + T("الهوك", "Hook") + '</span><bdi dir="ltr">0-3s</bdi></div><p' + dirAttr + editAttr("hook", T("الهوك", "Hook")) + '>' + esc(v.hook) + '</p></div>' +
      '<div class="script-block"><div class="script-block-label"><span>' + T("المحتوى", "Body") + '</span><bdi dir="ltr">3-25s</bdi></div><p' + dirAttr + editAttr("body", T("المحتوى", "Body")) + '>' + body + '</p></div>' +
      '<div class="script-block"><div class="script-block-label"><span>' + T("الكول تو أكشن", "CTA") + '</span><bdi dir="ltr">25-30s</bdi></div><p' + dirAttr + editAttr("cta", T("الكول تو أكشن", "CTA")) + '>' + esc(v.cta) + '</p></div></div>';
  }
  function hasFlag(segId, dialect) { return part(segId, dialect, "body").indexOf(D.script.flag[dialect]) >= 0; }
  function openWarnings() { return hasFlag(S.segment, S.dialect) ? 1 : 0; }
  function studio(state) {
    if (state === "empty") return header(T("استوديو السكريبت", "Script Studio")) + '<div class="empty"><h3>' + T("اختار فكرة وشكل عشان تبدأ", "Pick an idea and a format to start") + '</h3><p>' + T("السكريبت بيتبني من شكل في الباكدج، وبعدين تعمل نسخة لكل شريحة.", "A script starts from a pack format; then you make a variant per segment.") + '</p><a class="btn btn-primary" href="#/plan">' + T("روح لخطة الشهر", "Go to the month plan") + '</a></div>';
    if (state === "loading") return header(T("استوديو السكريبت", "Script Studio")) + '<div class="card stack" aria-busy="true"><span class="muted">' + T("بنكتب نسخة الشريحة… حوالي 2 كريدت", "Writing the variant… about 2 credits") + '</span>' + skeletonRows(1) + '</div>';
    if (state === "error") return header(T("استوديو السكريبت", "Script Studio")) + errorBox(T("التوليد وقف. مخصمناش أي كريدت.", "Generation stopped. No credits were charged."));
    var s = seg(S.segment), cmp = seg(S.compare);
    var chips = D.segments.map(function (x) { return '<button type="button" class="chip" data-seg="' + x.id + '" aria-pressed="' + (S.segment === x.id) + '">' + L(x.name) + ' <span class="chip-meta">' + dialectLabel(x.dialect) + ' · ' + genderLabel(x.gender) + '</span></button>'; }).join("");
    var dialects = ["egyptian", "gulf", "msa", "english"].map(function (d) { return '<button type="button" data-dialect="' + d + '" aria-pressed="' + (S.dialect === d) + '">' + dialectLabel(d) + '</button>'; }).join("");
    var warn = openWarnings() ? '<div class="rule" data-severity="warn" role="note"><div class="rule-head"><span>' + T("تنبيه: ", "Warning: ") + L(D.rule.title) + '</span><span class="mono">' + D.rule.id + '</span></div><p>' + L(D.rule.reason) + '</p>' +
      '<div class="rule-rewrite">' + T("اقتراح: ", "Suggestion: ") + '<bdi dir="' + (S.dialect === "english" ? "ltr" : "rtl") + '">«' + esc(D.script.rewrite[S.dialect]) + '»</bdi></div>' +
      '<div class="rule-foot"><span>' + T("المصدر: ", "Source: ") + L(D.rule.source) + ' · ' + D.rule.checked + '</span><button class="btn btn-secondary btn-sm" type="button" data-fix="1">' + T("استخدم الاقتراح", "Use suggestion") + '</button></div></div>' :
      '<div class="banner banner-ok" role="status"><p>' + T("مفيش تنبيهات مفتوحة في نسخة الشريحة دي.", "No open warnings in this variant.") + '</p></div>';
    var side = '<aside class="stack"><div class="card stack"><b>' + T("الشكل", "Format") + '</b><span>' + L(D.script.format) + '</span><span class="meta">' + T("من باكدج الفيتنس 0.1", "From the Fitness pack 0.1") + '</span></div>' +
      '<div class="card stack"><b>' + T("الشريحة", "Segment") + '</b><span>' + L(s.name) + '</span><span class="meta">' + L(s.life) + '</span><span class="meta">' + dialectLabel(s.dialect) + ' · ' + genderLabel(s.gender) + '</span></div>' +
      '<div class="card stack"><b>' + T("الإصدارات", "Version history") + '</b>' + D.script.history.map(function (h) { return '<div><b>v' + h.v + '</b> · ' + L(h.who) + ' <span class="meta"><bdi>' + esc(h.when) + '</bdi></span><div class="meta">' + L(h.note) + '</div></div>'; }).join("") + '</div></aside>';
    return header(L(byId(D.ideas, "i1").title), L(D.clients[0].name) + ' · ' + T("ريل · إصدار ", "Reel · version ") + D.script.version, '<a class="btn btn-ghost" href="#/plan">' + ICON_BACK + T("خطة الشهر", "Month plan") + '</a>') +
      '<div class="stack section"><div class="chips" role="group" aria-label="' + T("الشرايح", "Segments") + '">' + chips + '</div>' +
      '<div class="row"><span class="meta">' + T("اللهجة", "Dialect") + '</span><div class="lang-switch" role="group" aria-label="' + T("اللهجة", "Dialect") + '" id="dialects">' + dialects + '</div></div></div>' +
      '<p class="meta">' + T("دوس على أي جزء عشان تعدّله. التعديل بيتحفظ لما تخرج منه.", "Click any part to edit it. Changes save when you leave it.") + '</p><div class="studio"><div class="stack">' + scriptBlocks(S.segment, S.dialect, { editable: true }) + warn + notLegal() +
      '<div class="row"><button class="btn btn-primary" type="button" id="send-review">' + T("ابعت للمراجعة", "Send for review") + '</button><button class="btn btn-secondary" type="button" id="regen">' + T("اكتب نسخة تانية للشريحة دي", "Write another variant for this segment") + '</button><span class="meta">' + T("بتكلف حوالي 2 كريدت، وبحد أقصى 6. لو التوليد وقف، مش هنخصم حاجة.", "About 2 credits, at most 6. Nothing is charged if generation fails.") + '</span></div>' +
      '<h2 style="margin-block-start:24px">' + T("نفس الفكرة لشريحتين", "Same idea, two segments") + '</h2><div class="side-by-side"><div><div class="spread"><b>' + L(s.name) + '</b><span class="meta">' + dialectLabel(S.dialect) + '</span></div>' + scriptBlocks(S.segment, S.dialect) + '</div>' +
      '<div><div class="spread"><b>' + L(cmp.name) + '</b><select class="select" id="compare" aria-label="' + T("قارن مع", "Compare with") + '">' + D.segments.filter(function (x) { return x.id !== S.segment; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === S.compare ? " selected" : "") + '>' + L(x.name) + '</option>'; }).join("") + '</select></div>' + scriptBlocks(S.compare, S.dialect) + '</div></div></div>' + side + '</div>';
  }

  /* ---------- S6 Approval path ---------- */
  function approval() {
    var steps = D.approvals.map(function (a) {
      var st = a.state === "skipped" ? "pending" : a.state;
      if (S.approved && a.state === "current") st = "done";
      return '<li data-state="' + st + '"' + (a.state === "current" && !S.approved ? ' aria-current="step"' : "") + '>' + L(a.name) + ' · ' + L(a.who) + (a.when ? ' · <bdi>' + esc(a.when) + '</bdi>' : "") + (a.state === "current" && S.approved ? ' · ' + T("وافق دلوقتي", "approved just now") : "") + '</li>';
    }).join("");
    var s = S.sent, code = "BACK-12";
    var exportText = L(byId(D.ideas, "i1").title) + "\n[" + variantName(s.segment, s.dialect) + "]\n\n" + esc(part(s.segment, s.dialect, "hook")) + "\n" + esc(part(s.segment, s.dialect, "body")) + "\n" + esc(part(s.segment, s.dialect, "cta")) + "\n\n" + T("كود التتبع: ", "Tracking code: ") + code;
    var exportCard = '<div class="card stack"><div class="spread"><b>' + T("صدّر للأداة بتاعتكم", "Export to your tool") + '</b>' + (S.exported ? '<span class="badge badge-ok">' + T("اتصدّر", "Exported") + '</span>' : "") + '</div>' +
      (S.approved ? '<p class="meta">' + T("السكريبت اتوافق عليه. انسخه أو نزّله وحطه في الأداة اللي بتنشروا منها. ContentOS مبينشرش.", "The script is approved. Copy or download it into the tool you publish from. ContentOS doesn't publish.") + '</p>' +
        '<pre class="export-text"' + (s.dialect === "english" ? ' dir="ltr"' : ' dir="rtl"') + '>' + exportText + '</pre>' +
        '<div class="row"><button class="btn btn-primary btn-sm" type="button" data-export="copy">' + T("انسخ النص", "Copy text") + '</button><button class="btn btn-secondary btn-sm" type="button" data-export="whatsapp">' + T("نص للواتساب", "WhatsApp text") + '</button><button class="btn btn-secondary btn-sm" type="button" data-export="csv">CSV</button><button class="btn btn-secondary btn-sm" type="button" data-export="pdf">PDF</button></div>'
        : '<p class="meta">' + T("التصدير بيتفتح بعد آخر موافقة في المسار.", "Export opens after the last approval in the path.") + '</p><div class="row"><button class="btn btn-secondary btn-sm" type="button" disabled>' + T("انسخ النص", "Copy text") + '</button></div>') + '</div>';
    return header(T("مسار الموافقات", "Approval path"), L(byId(D.ideas, "i1").title) + ' · ' + variantName(s.segment, s.dialect) + ' · v' + D.script.version) +
      '<div class="grid grid-2"><div class="stack"><div class="card"><ol class="stepper stepper-vertical">' + steps + '</ol></div>' + exportCard +
      '<div class="card"><b>' + T("التنبيهات اللي اتشافت", "Warnings seen") + '</b><div class="table-wrap" style="margin-block-start:8px"><table class="index"><thead><tr><th>' + T("التنبيه", "Warning") + '</th><th>' + T("شافه", "Seen by") + '</th><th>' + T("القرار", "Decision") + '</th></tr></thead><tbody>' +
      '<tr><td class="mono">fit-promise-weight-001</td><td>' + T("سارة · 11:22", "Sara · 11:22") + '</td><td><span class="badge badge-warn">' + T("اتبعت مفتوح", "Sent open") + '</span></td></tr>' +
      '<tr><td class="mono">fit-promise-weight-001</td><td>' + T("الكوتش · لسه", "Coach · not yet") + '</td><td>—</td></tr></tbody></table></div>' + notLegal() + '</div>' +
      '<div class="card"><b>' + T("رابط المراجعة", "Review link") + '</b><p class="meta">' + T("للسكريبت ده بس · بينتهي بعد 7 أيام · ممكن تلغيه", "This script only · expires in 7 days · can be revoked") + '</p><div class="row"><code class="mono"><bdi>contentos.app/r/k7Qm2xP9</bdi></code><button class="btn btn-secondary btn-sm" type="button" data-copy="1">' + T("انسخ", "Copy") + '</button><button class="btn btn-danger btn-sm" type="button" data-proto="1">' + T("الغي الرابط", "Revoke") + '</button><a class="btn btn-ghost btn-sm" href="#/review">' + T("شوفه زي الكوتش", "Preview as coach") + '</a></div></div></div>' +
      '<div class="stack"><div class="card"><b>' + T("التعليقات", "Comments") + '</b><div class="thread" style="margin-block-start:8px">' + D.comments.map(function (c) { return '<div class="comment"><span class="avatar">' + esc(c.initial) + '</span><div class="comment-body"><div class="comment-head"><b>' + L(c.who) + '</b><span class="meta">' + T("على المحتوى · ", "on the body · ") + esc(c.when) + '</span></div><p>' + L(c.text) + '</p></div></div>'; }).join("") + '</div></div>' +
      '<div class="card"><b>' + T("سجل التغييرات", "Audit trail") + '</b><ul class="stack" style="padding-inline-start:18px;margin-block:8px 0">' + D.audit.map(function (a) { return '<li><span class="meta"><bdi>' + esc(a.when) + '</bdi></span><br>' + L(a.text) + '</li>'; }).join("") + '</ul></div></div></div>';
  }

  /* ---------- S7 Reviewer by link (phone) ---------- */
  function review(state) {
    var inner;
    if (state === "error") inner = '<div class="error-box"><h3>' + T("الرابط ده انتهى", "This link has expired") + '</h3><p class="muted">' + T("اطلب من الإيجنسي رابط جديد. مفيش حاجة اتغيرت في السكريبت.", "Ask the agency for a new link. Nothing in the script changed.") + '</p></div>';
    else if (state === "loading") inner = skeletonRows(2);
    else if (state === "empty") inner = '<div class="empty"><h3>' + T("مفيش حاجة مستنية مراجعتك", "Nothing waiting for you") + '</h3><p>' + T("كل السكريبتات اللي اتبعتتلك اتراجعت. شكرًا!", "Every script sent to you has been reviewed. Thank you!") + '</p></div>';
    else if (S.reviewDecision) {
      var sentNotes = Object.keys(S.notes).filter(function (k) { return S.notes[k]; });
      inner = '<div class="banner banner-ok" role="status" tabindex="-1" id="decision"><p>' + (S.reviewDecision === "approve" ? T("اتسجلت الموافقة. الخطوة الجاية: الإيجنسي بتصدّر السكريبت للأداة بتاعتها وبتبدأ التصوير.", "Approval recorded. Next, the agency exports the script to its tool and starts filming.") : T("اتبعت طلب التعديل للإيجنسي، ومعاه ", "Your change request was sent to the agency with ") + count(sentNotes.length, [["ملاحظة واحدة", "ملاحظتين", "ملاحظات", "ملاحظة"]][0], ["note", "notes"]) + ".") + '</p>' +
        (sentNotes.length ? '<ul class="notes-sent">' + sentNotes.map(function (k) { return '<li>' + esc(S.notes[k]) + '</li>'; }).join("") + '</ul>' : "") + '</div><button class="btn btn-ghost btn-block" type="button" data-undo="1">' + T("تغيير القرار", "Change the decision") + '</button>';
    } else {
      var sv = S.sent, lines = [["hook", T("أول جملة (الهوك)", "Opening line (hook)")], ["body", T("الكلام", "Main part")], ["cta", T("آخر جملة: المطلوب من المتابع", "Last line: what the viewer should do")]];
      var ltr = sv.dialect === "english";
      inner = '<p class="meta">' + T("سارة من استوديو الحركة بعتت سكريبت للمراجعة. من غير تسجيل. خطوتك في المسار: الكوتش (صاحب القناة).", "Sara from Haraka Studio sent a script for review. No sign-up needed. Your step in the path: the coach (channel owner).") + '</p>' +
        '<h2 style="font-size:var(--text-lg)">' + L(byId(D.ideas, "i1").title) + '</h2><p class="meta">' + T("لشريحة: ", "For: ") + variantName(sv.segment, sv.dialect) + '</p>' +
        '<div class="script">' + lines.map(function (l) {
          var raw = part(sv.segment, sv.dialect, l[0]), txt = esc(raw), fl = D.script.flag[sv.dialect];
          if (l[0] === "body" && raw.indexOf(fl) >= 0) txt = txt.replace(esc(fl), '<mark class="flag">' + esc(fl) + '</mark>');
          return '<div class="script-block"><div class="script-block-label"><span>' + l[1] + '</span><button class="line-comment-btn" type="button" data-line="' + l[0] + '" aria-expanded="' + (S.selectedLine === l[0]) + '">' + (S.notes[l[0]] ? T("ملاحظتك ✓", "Your note ✓") : T("تعليق على السطر ده", "Comment on this line")) + '</button></div><p class="script-line' + (S.selectedLine === l[0] ? " selected" : "") + '"' + (ltr ? ' dir="ltr" lang="en"' : ' dir="rtl" lang="ar"') + '>' + txt + '</p>' +
            (S.selectedLine === l[0] ? '<label class="field" style="margin-block-start:8px"><span class="visually-hidden">' + T("ملاحظة على السطر ده", "Note on this line") + '</span><textarea class="input" rows="2" data-note="' + l[0] + '" placeholder="' + T("إيه اللي محتاج يتغير؟", "What should change?") + '">' + esc(S.notes[l[0]] || "") + '</textarea></label><p class="meta">' + T("الملاحظة بتتبعت مع قرارك.", "The note is sent with your decision.") + '</p>' : "") + '</div>';
        }).join("") + '</div>' +
        (hasFlag(sv.segment, sv.dialect) ? '<div class="rule" data-severity="warn" role="note" style="margin-block-start:12px"><div class="rule-head"><span>' + T("الإيجنسي شافت تنبيه وسابت الجملة زي ما هي", "The agency saw a warning and kept the line") + '</span></div><p>' + L(D.rule.title) + ': ' + L(D.rule.reason) + '</p>' +
          '<div class="rule-rewrite">' + T("الاقتراح: ", "Suggestion: ") + '<bdi dir="' + (ltr ? "ltr" : "rtl") + '">«' + esc(D.script.rewrite[sv.dialect]) + '»</bdi></div>' +
          '<div class="rule-foot"><span>' + T("الاختيارات: موافقة زي ما هو، أو طلب الاقتراح.", "Options: approve as it is, or ask for the suggestion.") + '</span><button class="btn btn-secondary btn-sm" type="button" data-asksuggest="1">' + T("اطلب الاقتراح", "Ask for the suggestion") + '</button></div></div>' : "") + notLegal();
    }
    var sticky = (!state && !S.reviewDecision) ? '<div class="phone-sticky"><button class="btn btn-danger" style="flex:1" type="button" data-decide="changes">' + T("طلب تعديل", "Request changes") + '</button><button class="btn btn-approve" style="flex:1" type="button" data-decide="approve">' + T("موافقة", "Approve") + '</button></div>' : "";
    return '<div class="phone-wrap"><div class="row" style="justify-content:center;margin-block-end:12px"><a class="btn btn-ghost btn-sm" href="#/approval">' + ICON_BACK + T("رجوع للبروتوتايب", "Back to prototype") + '</a>' + langSwitch() + '</div>' +
      '<div class="phone" role="region" aria-label="' + T("شاشة موبايل", "Phone screen") + '"><div class="phone-inner"><div class="spread" style="margin-block-end:12px"><b>' + L(D.agency.name) + '</b><span class="badge badge-niche">' + T("فيتنس", "Fitness") + '</span></div>' + inner + '<div style="block-size:16px"></div></div>' + sticky + '</div>' +
      '<p class="kbd-note" style="text-align:center">' + T("الهدف: الكوتش يوافق في أقل من دقيقة", "Target: the coach approves in under 1 minute") + '</p></div>';
  }

  /* ---------- S8 Video review ---------- */
  function video() {
    return header(T("مراجعة الفيديو", "Video review"), L(byId(D.ideas, "i1").title) + ' · v2') +
      '<div class="later-note">' + T("بعدين: الـMVP بيراجع السكريبتات بس. الشاشة دي عشان الفلو يبان كامل.", "Later: the MVP reviews scripts only. This screen shows where the flow goes next.") + '</div>' +
      '<div class="video-desk"><div><div class="video">' + ICON_PLAY + '</div><div class="tabs" role="tablist" style="margin-block-start:12px"><button class="tab" role="tab" aria-selected="false">v1</button><button class="tab" role="tab" aria-selected="true">v2</button></div></div>' +
      '<div class="card"><div class="timeline" aria-label="' + T("شريط الفيديو", "Video timeline") + '"><span class="played" style="inline-size:40%"></span><span class="pin" style="inset-inline-start:13%"></span><span class="pin" style="inset-inline-start:57%"></span></div><div class="thread">' +
      D.videoComments.map(function (c) { return '<div class="comment' + (c.internal ? " comment-internal" : "") + '"><span class="avatar">' + esc(c.who[S.lang].charAt(0)) + '</span><div class="comment-body"><div class="comment-head"><span class="timecode">' + esc(c.t) + '</span><b>' + L(c.who) + '</b>' + (c.internal ? '<span class="badge badge-info">' + T("داخلي", "Internal") + '</span>' : "") + '</div><p>' + L(c.text) + '</p></div></div>'; }).join("") +
      '</div><label class="field" style="margin-block-start:12px">' + T("تعليق على 0:21", "Comment at 0:21") + '<textarea class="input" rows="2"></textarea></label></div></div>';
  }

  /* ---------- S9 Client portal ---------- */
  function portal() {
    return '<div class="later-note">' + T("مش مخططة في الـMVP (التحليل قال نسيبها). الشاشة دي عشان المقارنة بس.", "Not planned for the MVP (the gap analysis says skip). Shown for comparison only.") + '</div>' +
      '<div class="portal-head"><h1>' + L(D.clients[0].name) + '</h1><p>' + T("ديسمبر · 8 سكريبت · 4 اتوافق عليهم · 3 مستنيين رأيك", "December · 8 scripts · 4 approved · 3 waiting for you") + '</p></div>' +
      '<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">' + T("مستني رأيك", "Waiting for you") + '</button><button class="tab" role="tab" aria-selected="false">' + T("الشهر كله", "Whole month") + '</button><button class="tab" role="tab" aria-selected="false">' + T("التقرير", "Report") + '</button></div>' +
      '<div class="stack">' + D.ideas.slice(0, 3).map(function (i, n) { return '<div class="card spread"><b>' + L(i.title) + '</b><div class="row"><span class="badge ' + (n === 0 ? "badge-warn" : "badge-ok") + '">' + (n === 0 ? T("مستني رأيك", "Waiting for you") : T("اتوافق عليه", "Approved")) + '</span><a class="btn btn-secondary btn-sm" href="#/review">' + T("افتح", "Open") + '</a></div></div>'; }).join("") + '</div>';
  }

  /* ---------- S10 Month report ---------- */
  function report() {
    return header(T("تقرير ", "Report · ") + L(D.report.month), L(D.clients[0].name)) +
      '<div class="later-note">' + T("بعدين: في الـMVP بنعد الاستفسارات يدوي بكود التتبع اللي في كل سكريبت متصدّر، قبل ما نبني تقرير.", "Later: in the MVP, inquiries are counted by hand using the tracking code in each exported script, before a report is built.") + '</div>' +
      '<div class="grid grid-3 section">' + D.report.metrics.map(function (m) { return '<div class="card stat"><span class="muted">' + L(m.name) + '</span><b>' + m.value + '</b><span class="badge badge-ok" style="align-self:flex-start">+' + m.delta + T(" عن الشهر اللي فات", " vs last month") + '</span><span class="meta">' + T("اتقاس إزاي: ", "How: ") + L(m.how) + '</span></div>'; }).join("") + '</div>' +
      '<section class="section"><div class="spread"><h2>' + T("أحسن أفكار الشهر", "The month's best ideas") + '</h2>' +
      (S.sentToNext ? '<span class="badge badge-ok">' + T("اتبعتوا لبنك أفكار يناير", "Sent to January's Idea Bank") + '</span>' : '<button class="btn btn-primary" type="button" id="send-next">' + T("ابعتهم لبنك أفكار الشهر الجاي", "Send them to next month's Idea Bank") + '</button>') + '</div>' +
      '<div class="table-wrap" style="margin-block-start:12px"><table class="index"><thead><tr><th>' + T("الفكرة", "Idea") + '</th><th>' + T("رسايل استفسار", "Inquiries") + '</th><th>' + T("كود التتبع", "Tracking code") + '</th></tr></thead><tbody>' +
      D.report.best.map(function (b) { return '<tr><td>' + L(b.idea) + '</td><td>' + b.inquiries + '</td><td class="mono"><bdi>' + esc(b.code) + '</bdi></td></tr>'; }).join("") + '</tbody></table></div></section>' +
      '<p class="meta">' + T("الأرقام دي من روابط التتبع والإدخال اليدوي، مش من الـAPIs بتاعة المنصات.", "These numbers come from tracking links and manual entry, not platform APIs.") + '</p>';
  }

  /* ---------- S11 Settings ---------- */
  function settings() {
    return header(T("الإعدادات", "Settings")) + demoBanner() +
      '<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">' + T("الفريق والمراجعين", "Team and reviewers") + '</button><button class="tab" role="tab" aria-selected="false">' + T("الكريدت", "Credits") + '</button><button class="tab" role="tab" aria-selected="false">' + T("اللغات", "Languages") + '</button></div>' +
      '<div class="grid grid-2"><div class="table-wrap"><table class="index"><thead><tr><th>' + T("الاسم", "Name") + '</th><th>' + T("الدور", "Role") + '</th><th>' + T("النوع", "Type") + '</th></tr></thead><tbody>' +
      D.team.map(function (m) { return '<tr><td>' + L(m.name) + '</td><td>' + L(m.role) + '</td><td>' + (m.kind === "reviewer" ? '<span class="badge badge-ok">' + T("مجاني", "Free") + '</span>' : '<span class="badge">' + T("مقعد", "Seat") + '</span>') + '</td></tr>'; }).join("") + '</tbody></table></div>' +
      '<div class="stack"><div class="card stack"><b>' + T("استخدام الكريدت · ديسمبر", "Credit usage · December") + '</b>' + credits() + '<span class="meta">' + T("سكريبتات 120 · نسخ للشرايح 46 · نبرة صوت 4 · أفكار 20", "Scripts 120 · segment variants 46 · tone 4 · ideas 20") + '</span></div>' +
      '<div class="card stack"><b>' + T("اللغات", "Languages") + '</b><span>' + T("لغة الواجهة لكل شخص لوحده.", "UI language is set per person.") + '</span>' + langSwitch() + '<span class="meta">' + T("الأرقام إنجليزي (0-9) في اللغتين.", "Western digits (0-9) in both languages.") + '</span></div></div></div>';
  }

  /* ---------- S12 States ---------- */
  function states() {
    var screens = [["S1", T("الرئيسية", "Home")], ["S4", T("خطة الشهر", "Month plan")], ["S5", T("استوديو السكريبت", "Script Studio")], ["S7", T("مراجعة بالرابط", "Review by link")]];
    var kinds = [["empty", T("فاضي", "Empty")], ["loading", T("بيحمّل", "Loading")], ["error", T("خطأ", "Error")], ["long", T("نص طويل ومخلوط", "Long and mixed text")]];
    var picker = '<div class="state-picker"><div class="lang-switch" role="group" aria-label="' + T("الشاشة", "Screen") + '">' + screens.map(function (s) { return '<button type="button" data-sscreen="' + s[0] + '" aria-pressed="' + (S.stateScreen === s[0]) + '">' + s[0] + ' ' + s[1] + '</button>'; }).join("") + '</div>' +
      '<div class="lang-switch" role="group" aria-label="' + T("الحالة", "State") + '">' + kinds.map(function (k) { return '<button type="button" data-skind="' + k[0] + '" aria-pressed="' + (S.stateKind === k[0]) + '">' + k[1] + '</button>'; }).join("") + '</div></div>';
    var view;
    if (S.stateKind === "long") view = longText();
    else view = ({ S1: home, S4: plan, S5: studio, S7: review })[S.stateScreen](S.stateKind);
    return header(T("الحالات", "States"), T("فاضي، بيحمّل، خطأ، ونص طويل لكل شاشة مهمة.", "Empty, loading, error and long text for each key screen.")) + picker + '<div class="card">' + view + '</div>';
  }
  function longText() {
    return '<div class="stack long-text"><h3>' + T("اسم عميل طويل جدًا: ", "A very long client name: ") + '<bdi>أكاديمية الكابتن محمد عبد الرحمن للياقة البدنية وكمال الأجسام والتغذية العلاجية</bdi></h3>' +
      '<div class="comment"><span class="avatar">ل</span><div class="comment-body"><p><bdi>أنا بقالي سنتين بتمرن في البيت وعايز أبدأ جيم بس خايف أتعور في الضهر لأني عندي انزلاق غضروفي خفيف والدكتور قالي أبعد عن الرفع التقيل، فأعمل إيه بالظبط في أول أسبوع؟ وكمان هل ينفع أشرب بروتين ولا لأ؟</bdi></p></div></div>' +
      '<p>' + T("مخلوط: ", "Mixed: ") + '<bdi>@coach.ahmed.fit</bdi> ' + T("قال", "said") + ' <bdi>"Progressive overload is everything"</bdi> ' + T("في", "in") + ' <bdi>#LegDay</bdi> · <bdi>https://wa.me/201000000000?text=BACK-12</bdi> · <bdi>3x10 @ 40kg</bdi></p>' +
      '<p><bdi>Supercalifragilisticexpialidocious_hashtag_without_any_spaces_at_all_2026</bdi></p></div>';
  }
  function skeletonRows(n) { var s = '<div class="stack" aria-busy="true" aria-label="' + T("بيحمّل", "Loading") + '">'; for (var i = 0; i < n; i++) s += '<div class="card stack"><div class="skeleton" style="inline-size:40%"></div><div class="skeleton"></div><div class="skeleton" style="inline-size:70%"></div></div>'; return s + '</div>'; }
  function errorBox(msg) { return '<div class="error-box card" role="alert"><h3>' + T("حصلت مشكلة", "Something went wrong") + '</h3><p class="muted">' + (msg || T("مقدرناش نجيب البيانات. مفيش حاجة اتمسحت.", "We couldn't load the data. Nothing was lost.")) + '</p><button class="btn btn-primary" type="button" data-retry="1">' + T("جرّب تاني", "Try again") + '</button></div>'; }

  /* ---------- router and events ---------- */
  function route() { return (location.hash.replace(/^#\//, "") || "home").split("?")[0]; }
  var VIEWS = { home: home, "new-client": newClient, pack: pack, plan: plan, studio: studio, approval: approval, review: review, video: video, portal: portal, report: report, settings: settings, states: states };
  var FOCUS_KEYS = ["data-seg", "data-dialect", "data-tab", "data-wiz", "data-niche", "data-sub", "data-line", "data-sscreen", "data-skind", "data-lang", "data-idea", "data-platform", "data-edit", "data-export"];
  function focusKey() {
    var a = document.activeElement; if (!a || a === document.body) return null;
    for (var i = 0; i < FOCUS_KEYS.length; i++) if (a.hasAttribute(FOCUS_KEYS[i])) return "[" + FOCUS_KEYS[i] + '="' + a.getAttribute(FOCUS_KEYS[i]) + '"]';
    return a.id ? "#" + a.id : null;
  }
  function render(focusSel) {
    var keep = focusSel || focusKey();
    var r = route(), v = VIEWS[r] || home;
    document.title = "ContentOS · " + (NAV.filter(function (n) { return n[0] === r; })[0] || NAV[0])[1];
    document.getElementById("root").innerHTML = r === "review" ? review() : shell(r, v());
    bind();
    var el = keep && document.querySelector(keep); if (el) el.focus();
  }
  function modal(title, text, okLabel, onOk) {
    var wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><h3 id="mt"></h3><p class="muted"></p><div class="modal-actions"><button class="btn btn-ghost" type="button" data-m="no"></button><button class="btn btn-primary" type="button" data-m="ok"></button></div></div>';
    wrap.querySelector("h3").textContent = title; wrap.querySelector("p").textContent = text;
    wrap.querySelector('[data-m="no"]').textContent = T("ارجع", "Go back"); wrap.querySelector('[data-m="ok"]').textContent = okLabel;
    var opener = document.activeElement, root = document.getElementById("root");
    root.setAttribute("inert", ""); root.setAttribute("aria-hidden", "true");
    function close() { wrap.remove(); document.removeEventListener("keydown", onKey); root.removeAttribute("inert"); root.removeAttribute("aria-hidden"); if (opener && document.contains(opener)) opener.focus(); }
    function onKey(e) {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      var f = wrap.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
    wrap.querySelector('[data-m="no"]').onclick = close;
    wrap.querySelector('[data-m="ok"]').onclick = function () { close(); onOk(); };
    document.addEventListener("keydown", onKey);
    document.body.appendChild(wrap);
    wrap.querySelector('[data-m="ok"]').focus();
  }
  function bind() {
    var root = document.getElementById("root");
    root.querySelectorAll("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.getAttribute("data-lang")); }; });
    root.querySelectorAll("[data-sidebar-toggle]").forEach(function (b) { b.onclick = function () { S.sidebarCollapsed = !S.sidebarCollapsed; localStorage.setItem("cos-sidebar", S.sidebarCollapsed ? "collapsed" : "open"); render(); var t = document.querySelector("[data-sidebar-toggle]"); if (t) t.focus(); }; });
    root.querySelectorAll("[data-seg]").forEach(function (b) { b.onclick = function () { S.segment = b.getAttribute("data-seg"); if (S.compare === S.segment) S.compare = D.segments.filter(function (x) { return x.id !== S.segment; })[0].id; render(); }; });
    root.querySelectorAll("[data-dialect]").forEach(function (b) { b.onclick = function () { S.dialect = b.getAttribute("data-dialect"); render(); }; });
    var cmp = document.getElementById("compare"); if (cmp) cmp.onchange = function () { S.compare = cmp.value; render(); };
    root.querySelectorAll("[data-fix]").forEach(function (b) { b.onclick = function () { S.edits[S.segment + "-" + S.dialect + "-body"] = part(S.segment, S.dialect, "body").replace(D.script.flag[S.dialect], D.script.rewrite[S.dialect]); render('[data-edit="' + S.segment + "-" + S.dialect + '-body"]'); toast(T("اتغيرت الجملة للاقتراح", "Replaced with the suggestion")); }; });
    root.querySelectorAll("[data-edit]").forEach(function (el) { el.addEventListener("blur", function () {
      var k = el.getAttribute("data-edit"), before = openWarnings(), txt = el.innerText.replace(/\s+$/, "");
      if (txt === part.apply(null, k.split("-"))) return;
      S.edits[k] = txt; toast(T("اتحفظ", "Saved"));
      if (openWarnings() !== before) render();
    }); });
    root.querySelectorAll("[data-platform]").forEach(function (b) { b.onclick = function () { var p = b.getAttribute("data-platform"); S.platforms[p] = !S.platforms[p]; render(); }; });
    var consent = document.getElementById("consent"); if (consent) consent.onchange = function () { S.consent = consent.checked; render("#consent"); };
    root.querySelectorAll("[data-copy]").forEach(function (b) { b.onclick = function () { toast(T("اتنسخ الرابط", "Link copied")); }; });
    root.querySelectorAll("[data-proto]").forEach(function (b) { b.onclick = function () { toast(T("في البروتوتايب بس: الزرار ده مش متوصل", "Prototype only: this button isn't wired")); }; });
    root.querySelectorAll("[data-export]").forEach(function (b) { b.onclick = function () { S.exported = true; render(); toast({ copy: T("اتنسخ النص", "Text copied"), whatsapp: T("نص الواتساب اتنسخ", "WhatsApp text copied"), csv: T("CSV اتنزل (محاكاة)", "CSV downloaded (simulated)"), pdf: T("PDF اتنزل (محاكاة)", "PDF downloaded (simulated)") }[b.getAttribute("data-export")]); }; });
    root.querySelectorAll("[data-note]").forEach(function (t) { t.oninput = function () { S.notes[t.getAttribute("data-note")] = t.value.trim(); }; });
    root.querySelectorAll("[data-asksuggest]").forEach(function (b) { b.onclick = function () { S.notes.body = T("استخدموا الاقتراح بدل الجملة اللي عليها تنبيه.", "Use the suggestion instead of the flagged line."); render(); toast(T("اتضافت ملاحظة على الكلام. دوس طلب تعديل عشان تتبعت.", "A note was added to the main part. Tap Request changes to send it.")); }; });
    var send = document.getElementById("send-review");
    if (send) send.onclick = function () {
      var name = variantName(S.segment, S.dialect).replace(/&amp;/g, "&");
      function go() { S.sent = { segment: S.segment, dialect: S.dialect }; S.approved = false; S.exported = false; location.hash = "#/approval"; toast(T("اتبعتت للكوتش: ", "Sent to the coach: ") + name); }
      if (openWarnings()) modal(T("تبعت مع تنبيه مفتوح؟", "Send with an open warning?"), T("نسخة الشريحة دي (", "This variant (") + name + T(") فيها تنبيه واحد مش محلول. الكوتش هيشوفه هو كمان، وهيتسجل إنك شفته.", ") has one open warning. The coach will see it too, and it is recorded that you saw it."), T("ابعت برضه", "Send anyway"), go);
      else go();
    };
    var regen = document.getElementById("regen"); if (regen) regen.onclick = function () { toast(T("في البروتوتايب: النسخة الجديدة مش بتتولد فعلًا", "In the prototype: no real generation happens")); };
    root.querySelectorAll("[data-niche]").forEach(function (b) { b.onclick = function () { var id = b.getAttribute("data-niche"); if (id !== S.wizardNiche) S.wizardSub = null; S.wizardNiche = id; S.wizardAlert = false; render(); }; });
    root.querySelectorAll("[data-sub]").forEach(function (b) { b.onchange = function () { S.wizardSub = b.getAttribute("data-sub") || null; render(); }; });
    root.querySelectorAll("[data-wiz]").forEach(function (b) { b.onclick = function () {
      var dir = Number(b.getAttribute("data-wiz"));
      if (dir > 0 && S.wizardStep === 1 && !(niche(S.wizardNiche) || {}).live) { S.wizardAlert = true; render(); return; }
      S.wizardAlert = false;
      S.wizardStep = Math.min(7, Math.max(1, S.wizardStep + dir)); render();
    }; });
    root.querySelectorAll("[data-tab]").forEach(function (b) { b.onclick = function () { S.packTab = b.getAttribute("data-tab"); render(); }; });
    root.querySelectorAll("[data-decide]").forEach(function (b) { b.onclick = function () {
      var d = b.getAttribute("data-decide");
      if (d === "changes" && !Object.keys(S.notes).some(function (k) { return S.notes[k]; })) { S.selectedLine = "body"; render('[data-note="body"]'); toast(T("محتاجين ملاحظة واحدة على الأقل قبل طلب التعديل.", "Add at least one note before requesting changes.")); return; }
      S.reviewDecision = d; if (d === "approve") S.approved = true; render("#decision"); }; });
    root.querySelectorAll("[data-undo]").forEach(function (b) { b.onclick = function () { S.reviewDecision = null; S.approved = false; render('[data-decide="approve"]'); }; });
    root.querySelectorAll("[data-line]").forEach(function (b) { b.onclick = function () { var l = b.getAttribute("data-line"); S.selectedLine = S.selectedLine === l ? null : l; render(S.selectedLine ? '[data-note="' + l + '"]' : null); }; });
    root.querySelectorAll("[data-sscreen]").forEach(function (b) { b.onclick = function () { S.stateScreen = b.getAttribute("data-sscreen"); render(); }; });
    root.querySelectorAll("[data-skind]").forEach(function (b) { b.onclick = function () { S.stateKind = b.getAttribute("data-skind"); render(); }; });
    root.querySelectorAll("[data-retry]").forEach(function (b) { b.onclick = function () { toast(T("بنجرب تاني…", "Retrying…")); }; });
    var sn = document.getElementById("send-next"); if (sn) sn.onclick = function () { S.sentToNext = true; render(); toast(T("3 أفكار اتضافت لبنك أفكار يناير", "3 ideas added to January's Idea Bank")); };
    /* drag and drop ideas into weeks, plus a keyboard path */
    root.querySelectorAll(".idea[draggable]").forEach(function (el) {
      el.addEventListener("dragstart", function (e) { e.dataTransfer.setData("text/plain", el.getAttribute("data-idea")); });
      el.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var idea = byId(D.ideas, el.getAttribute("data-idea"));
        idea.week = idea.week ? null : 1 + [1, 2, 3, 4].map(function (w) { return D.ideas.filter(function (i) { return i.week === w; }).length; }).reduce(function (best, n, i, arr) { return n < arr[best] ? i : best; }, 0);
        render();
      });
    });
    root.querySelectorAll(".week[data-week]").forEach(function (w) {
      w.addEventListener("dragover", function (e) { e.preventDefault(); w.classList.add("drop-over"); });
      w.addEventListener("dragleave", function () { w.classList.remove("drop-over"); });
      w.addEventListener("drop", function (e) { e.preventDefault(); var idea = byId(D.ideas, e.dataTransfer.getData("text/plain")); if (idea) { idea.week = Number(w.getAttribute("data-week")) || null; render(); } });
    });
  }
  window.addEventListener("hashchange", function () { S.reviewDecision = null; S.selectedLine = null; S.notes = {}; render(); var m = document.getElementById("main"); if (m) m.focus(); });
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  render();
})();
