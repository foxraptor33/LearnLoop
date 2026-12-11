(function () {
  var G = typeof window !== "undefined" ? window : global;
  var C = G.COURSES, KEY = "learnloop.v1";
  var ICONS = { Programming: "💻", Business: "📈", Design: "🎨", Productivity: "⏱️" };
  var S = { enrolled: {}, done: {}, quiz: {} };

  /* ---------- storage ---------- */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.enrolled && s.done && s.quiz) S = s; } catch (e) {}
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- logic ---------- */
  var find = function (id) { return C.filter(function (c) { return c.id === id; })[0]; };
  function doneIds(c) {
    var d = S.done[c.id] || [];
    return c.lessons.filter(function (l) { return d.indexOf(l.id) > -1; }).map(function (l) { return l.id; });
  }
  function pct(c) { return Math.round(doneIds(c).length / c.lessons.length * 100); }
  function enroll(c) { if (!S.enrolled[c.id]) S.enrolled[c.id] = Date.now(); save(); }
  function toggle(c, lid) {
    var d = S.done[c.id] || [], i = d.indexOf(lid);
    if (i > -1) d.splice(i, 1); else d.push(lid);
    S.done[c.id] = d; enroll(c);
  }
  function score(c, ans) { return c.quiz.reduce(function (n, q, i) { return n + (ans[i] === q.a ? 1 : 0); }, 0); }
  function recordQuiz(c, n) {
    var p = S.quiz[c.id] || { best: 0 };
    S.quiz[c.id] = { last: n, best: Math.max(p.best, n), total: c.quiz.length };
    enroll(c);
  }
  function nextLesson(c) {
    var d = doneIds(c);
    return c.lessons.filter(function (l) { return d.indexOf(l.id) < 0; })[0] || c.lessons[0];
  }
  function minutes(c) { return c.lessons.reduce(function (n, l) { return n + l.min; }, 0); }
  var enrolledCourses = function () { return C.filter(function (c) { return S.enrolled[c.id]; }); };

  if (typeof module !== "undefined") module.exports = { pct: pct, score: score, toggle: toggle, state: function () { return S; } };
  if (typeof document === "undefined") return;

  /* ---------- helpers ---------- */
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; });
  };
  var thumb = function (c) {
    return '<div class="thumb" style="background:linear-gradient(135deg,' + c.grad[0] + "," + c.grad[1] + ')" aria-hidden="true">' + c.emoji + "</div>";
  };
  var bar = function (p) {
    return '<div class="bar' + (p === 100 ? " full" : "") + '" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + p + '%"></i></div>';
  };
  function card(c) {
    var p = pct(c), en = S.enrolled[c.id];
    return '<a class="card" href="#/course/' + c.id + '">' + thumb(c) + '<div class="body"><div class="meta"><span class="tag">' + c.category +
      '</span><span class="lvl ' + c.level.toLowerCase() + '">' + c.level + "</span></div><h3>" + esc(c.title) +
      '</h3><p class="inst">' + esc(c.instructor) + ' (demo instructor)</p><p class="small">' + c.lessons.length + " lessons, " + minutes(c) + " min</p>" +
      (en ? bar(p) + '<p class="small">' + p + "% complete</p>" : "") + "</div></a>";
  }
  function empty(title, text, href, label) {
    return '<div class="empty"><h3>' + title + "</h3><p>" + text + "</p>" + (href ? '<a class="btn" href="' + href + '">' + label + "</a>" : "") + "</div>";
  }

  /* ---------- views ---------- */
  function home() {
    var cats = Object.keys(ICONS), live = enrolledCourses().filter(function (c) { return pct(c) < 100; })[0];
    var panel = live
      ? '<div class="panel"><p class="small">Pick up where you left off</p><h3>' + esc(live.title) + '</h3><div class="big">' + pct(live) + "%</div>" + bar(pct(live)) +
        '<div class="row"><a class="btn" href="#/learn/' + live.id + "/" + nextLesson(live).id + '">Continue lesson</a></div></div>'
      : '<div class="panel"><p class="small">Your learning at a glance</p><div class="big">' + C.length + " courses</div><p>" +
        C.reduce(function (n, c) { return n + c.lessons.length; }, 0) + " short lessons with a quiz at the end of each course. Progress is saved in your browser.</p></div>";
    return '<div class="hero"><div><h1>Learn a little every day. Finish something every week.</h1><p>Short lessons, quick quizzes and clear progress across programming, business, design and productivity.</p>' +
      '<div class="row"><a class="btn" href="#/courses">Browse courses</a><a class="btn alt" href="#/my-learning">My learning</a></div></div>' + panel + "</div>" +
      '<p class="note">LearnLoop is a demo project. All courses, instructors and quiz content are sample material written for this site.</p>' +
      '<section class="blk"><h2>Learning categories</h2><div class="cats">' + cats.map(function (k) {
        var n = C.filter(function (c) { return c.category === k; }).length;
        return '<a class="cat" href="#/courses?cat=' + k + '"><span>' + ICONS[k] + "</span><div><b>" + k + '</b><span class="small" style="font-size:.88rem">' + n + (n === 1 ? " course" : " courses") + "</span></div></a>";
      }).join("") + "</div></section>" +
      '<section class="blk"><div class="head"><h2>Featured courses</h2><a href="#/courses">See all courses</a></div><div class="grid">' +
      C.filter(function (c) { return c.featured; }).map(card).join("") + "</div></section>";
  }

  var F = { q: "", cat: "All", lvl: "All" };
  function filtered() {
    var q = F.q.trim().toLowerCase();
    return C.filter(function (c) {
      var hay = (c.title + " " + c.summary + " " + c.instructor + " " + c.category).toLowerCase();
      return (F.cat === "All" || c.category === F.cat) && (F.lvl === "All" || c.level === F.lvl) && (!q || hay.indexOf(q) > -1);
    });
  }
  function results() {
    var r = filtered();
    return r.length ? '<div class="grid">' + r.map(card).join("") + "</div>"
      : empty("No courses match your search", F.q ? "Nothing found for \u201C" + esc(F.q) + "\u201D with these filters. Try a different word or clear the filters." : "Try a different category or level.", "", "");
  }
  function catalog() {
    var cats = ["All"].concat(Object.keys(ICONS));
    return "<h1>All courses</h1>" +
      '<div class="filters"><input type="search" id="q" placeholder="Search by title, topic or instructor" aria-label="Search courses" value="' + esc(F.q) + '">' +
      '<select id="lvl" aria-label="Filter by level">' + ["All", "Beginner", "Intermediate", "Advanced"].map(function (l) {
        return '<option value="' + l + '"' + (F.lvl === l ? " selected" : "") + ">" + (l === "All" ? "All levels" : l) + "</option>";
      }).join("") + "</select></div>" +
      '<div class="filters" style="margin-top:-6px">' + cats.map(function (k) {
        return '<button class="chip' + (F.cat === k ? " on" : "") + '" data-act="cat" data-v="' + k + '">' + (k === "All" ? "All categories" : k) + "</button>";
      }).join("") + '</div><div id="results">' + results() + "</div>";
  }

  function detail(c) {
    var en = S.enrolled[c.id], p = pct(c), d = doneIds(c), qz = S.quiz[c.id];
    return '<a class="crumb" href="#/courses">Back to all courses</a>' +
      '<div class="banner" style="background:linear-gradient(135deg,' + c.grad[0] + "," + c.grad[1] + ')"><div class="em" aria-hidden="true">' + c.emoji + "</div><div><h1>" + esc(c.title) +
      "</h1><p>" + esc(c.summary) + '</p><div class="meta"><span class="lvl ' + c.level.toLowerCase() + '">' + c.level + "</span><span>" + c.lessons.length + " lessons, " + minutes(c) + " min</span></div></div></div>" +
      '<div class="two"><div><h2>Syllabus</h2><div class="list">' + c.lessons.map(function (l, i) {
        var ok = d.indexOf(l.id) > -1;
        return '<a href="#/learn/' + c.id + "/" + l.id + '"><span class="dot' + (ok ? " done" : "") + '">' + (ok ? "&#10003;" : "") + '</span><span class="t">Lesson ' + (i + 1) + ": " + esc(l.title) +
          '</span><span class="small">' + l.min + " min</span></a>";
      }).join("") + '<a href="#/quiz/' + c.id + '"><span class="dot' + (qz ? " done" : "") + '">' + (qz ? "&#10003;" : "") + '</span><span class="t">Course quiz (' + c.quiz.length + ' questions)</span><span class="small">' +
        (qz ? "Best " + qz.best + "/" + qz.total : "Not taken") + "</span></a></div></div>" +
      '<aside class="panel"><p class="small">Instructor</p><h3>' + esc(c.instructor) + '</h3><p class="small">' + esc(c.role) + ". Fictional persona for this demo.</p><hr style='border:0;border-top:1px solid var(--line)'>" +
      (en ? '<p class="small">' + p + "% complete</p>" + bar(p) + '<div class="row"><a class="btn" href="#/learn/' + c.id + "/" + nextLesson(c).id + '">' + (p === 100 ? "Review lessons" : p ? "Continue" : "Start first lesson") + "</a></div>"
          : '<div class="row"><button class="btn" data-act="enroll" data-c="' + c.id + '">Enroll for free</button></div><p class="small">Demo enrollment is stored only in this browser.</p>') +
      "</aside></div>";
  }

  function lesson(c, lid) {
    var i = c.lessons.map(function (l) { return l.id; }).indexOf(lid);
    if (i < 0) return missing();
    var l = c.lessons[i], ok = doneIds(c).indexOf(l.id) > -1, p = pct(c);
    var prev = c.lessons[i - 1], next = c.lessons[i + 1];
    return '<a class="crumb" href="#/course/' + c.id + '">' + esc(c.title) + "</a>" +
      '<div class="two" style="grid-template-columns:1fr 2.2fr;margin-top:0"><aside><div class="list">' + c.lessons.map(function (x, n) {
        var d = doneIds(c).indexOf(x.id) > -1;
        return '<a class="' + (x.id === lid ? "cur" : "") + '" href="#/learn/' + c.id + "/" + x.id + '"><span class="dot' + (d ? " done" : "") + '">' + (d ? "&#10003;" : "") + '</span><span class="t">' + (n + 1) + ". " + esc(x.title) + "</span></a>";
      }).join("") + '<a href="#/quiz/' + c.id + '"><span class="dot"></span><span class="t">Course quiz</span></a></div><p class="small" style="margin:12px 0 6px">' + p + "% of course complete</p>" + bar(p) + "</aside>" +
      '<article class="lesson"><h2>' + esc(l.title) + '</h2><p class="small">Lesson ' + (i + 1) + " of " + c.lessons.length + ", " + l.min + " min</p>" +
      (l.video ? '<iframe class="video" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(l.video) + '" title="' + esc(l.title) + ' video" allowfullscreen loading="lazy"></iframe>' : "") + l.html +
      '<div class="row"><button class="btn' + (ok ? " alt" : "") + '" data-act="toggle" data-c="' + c.id + '" data-l="' + l.id + '">' + (ok ? "Completed (undo)" : "Mark as completed") + "</button></div>" +
      '<div class="row">' + (prev ? '<a class="btn ghost" href="#/learn/' + c.id + "/" + prev.id + '">Previous lesson</a>' : "") +
      (next ? '<a class="btn ghost" href="#/learn/' + c.id + "/" + next.id + '">Next lesson</a>' : '<a class="btn ghost" href="#/quiz/' + c.id + '">Take the quiz</a>') + "</div></article></div>";
  }

  var Q = { id: null, ans: [] };
  function quiz(c) {
    if (Q.id !== c.id) Q = { id: c.id, ans: c.quiz.map(function () { return null; }) };
    var all = Q.ans.every(function (a) { return a !== null; }), n = score(c, Q.ans);
    return '<a class="crumb" href="#/course/' + c.id + '">' + esc(c.title) + "</a><h1>Quiz: " + esc(c.title) + "</h1>" + c.quiz.map(function (q, i) {
      var a = Q.ans[i], done = a !== null;
      return '<div class="q"><h3>' + (i + 1) + ". " + esc(q.q) + "</h3>" + q.o.map(function (o, j) {
        var cls = done ? (j === q.a ? " right" : j === a ? " wrong" : "") : "";
        return '<button class="opt' + cls + '" data-act="pick" data-q="' + i + '" data-o="' + j + '"' + (done ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("") + (done ? '<p class="fb ' + (a === q.a ? "ok" : "no") + '"><b>' + (a === q.a ? "Correct." : "Not quite.") + "</b> " + esc(q.why) + "</p>" : "") + "</div>";
    }).join("") + (all
      ? '<div class="panel"><p class="small">Your score</p><div class="big">' + n + " / " + c.quiz.length + "</div><p>" + (n === c.quiz.length ? "Perfect score." : n >= 2 ? "Nice work. Review the missed question and try again." : "Review the lessons, then try again.") +
        '</p><div class="row"><button class="btn" data-act="retake">Retake quiz</button><a class="btn alt" href="#/course/' + c.id + '">Back to course</a></div></div>'
      : '<p class="small">Choose an answer for each question to see instant feedback.</p>');
  }

  function mine() {
    var list = enrolledCourses();
    if (!list.length) return "<h1>My learning</h1>" + empty("You have not enrolled in any courses yet", "Enroll in a course and your progress will show up here.", "#/courses", "Find a course");
    var lessons = 0, sum = 0, quizzes = Object.keys(S.quiz).length;
    list.forEach(function (c) { lessons += doneIds(c).length; sum += pct(c); });
    return "<h1>My learning</h1>" + '<div class="stats"><div class="stat"><b>' + list.length + '</b>Courses enrolled</div><div class="stat"><b>' + lessons + '</b>Lessons completed</div><div class="stat"><b>' +
      Math.round(sum / list.length) + '%</b>Average progress</div><div class="stat"><b>' + quizzes + "</b>Quizzes taken</div></div>" +
      '<div class="grid">' + list.map(card).join("") + '</div><div class="row"><button class="btn ghost" data-act="reset">Reset all progress</button></div>';
  }
  var missing = function () { return empty("We could not find that page", "The course or lesson may have moved.", "#/courses", "Browse courses"); };

  /* ---------- router ---------- */
  function route(scroll) {
    var parts = (location.hash.slice(1) || "/").split("?"), p = parts[0].split("/").filter(Boolean), pr = new URLSearchParams(parts[1] || "");
    var c = p[1] && find(p[1]), html;
    if (!p.length) html = home();
    else if (p[0] === "courses") { if (scroll) F = { q: "", cat: pr.get("cat") || "All", lvl: "All" }; html = catalog(); }
    else if (p[0] === "course") html = c ? detail(c) : missing();
    else if (p[0] === "learn") html = c ? lesson(c, p[2]) : missing();
    else if (p[0] === "quiz") html = c ? quiz(c) : missing();
    else if (p[0] === "my-learning") html = mine();
    else html = missing();
    document.getElementById("app").innerHTML = html;
    var n = enrolledCourses().length, key = p[0] === "course" || p[0] === "learn" || p[0] === "quiz" ? "courses" : p[0] || "home";
    document.querySelectorAll("nav a").forEach(function (a) { a.className = a.dataset.nav === key ? "on" : ""; });
    document.getElementById("count").textContent = n || "";
    document.getElementById("count").style.display = n ? "" : "none";
    if (scroll) window.scrollTo(0, 0);
  }

  function init() {
    load();
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var a = b.dataset.act, c = find(b.dataset.c || Q.id);
      if (a === "enroll") enroll(c);
      else if (a === "toggle") toggle(c, b.dataset.l);
      else if (a === "cat") F.cat = b.dataset.v;
      else if (a === "pick") {
        Q.ans[+b.dataset.q] = +b.dataset.o;
        if (Q.ans.every(function (x) { return x !== null; })) recordQuiz(c, score(c, Q.ans));
      } else if (a === "retake") Q.ans = c.quiz.map(function () { return null; });
      else if (a === "reset") { if (confirm("Clear all enrollments, progress and quiz scores?")) { S = { enrolled: {}, done: {}, quiz: {} }; save(); } }
      route(false);
    });
    document.addEventListener("input", function (e) {
      if (e.target.id === "q") F.q = e.target.value;
      else if (e.target.id === "lvl") F.lvl = e.target.value;
      else return;
      document.getElementById("results").innerHTML = results();
    });
    window.addEventListener("hashchange", function () { route(true); });
    route(true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
