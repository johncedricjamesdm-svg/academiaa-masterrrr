const STORAGE_KEY = "academiaMasterDemo";
const DEMO_STUDENT = {
  email: "lara@academiamaster.com",
  password: "domseb2026",
  name: "Domseb"
};
const DEMO_ADMIN = {
  email: "admin@academiamaster.com",
  password: "admin123",
  name: "Admin"
};

const modules = [
  {
    id: "Algorithm", title: "Algorithm Basics", emoji: "🌐", duration: "12 min",
    summary: "A sets of instructions to solve a problem or accomplish a task.",
    lesson: "Algorithnm is a step-by-step procedure or set of instructions used to solve a problem or accomplish a specific task.",
    points: ["Clear – Each step is easy to understand.", "Ordered – Steps are arranged in the correct sequence.", "Finite – It has a beginning and an end." ,"Effective – Following the steps should solve the problem."],
    questions: [
      ["1. What is an algorithm?", ["A. A step-by-step set of instructions", "B.A programming language", "C. A computer hardware component"," D. A type of computer error"], 0],
      ["2. What does the 'Clear' characteristic of an algorithm mean?", ["A. Steps are arranged randomly", "B. Steps are easy to understand", "C. Steps have no specific purpose", "D. Steps continue without stopping"], 1],
      ["3. True or False: An ordered algorithm has steps arranged in the correct sequence.", ["True", "False"], 0],
      ["4. True or False: A finite algorithm has no beginning and no ending.", ["True", "False"], 1],
      ["5. What happens when an effective algorithm is followed?", ["A. The problem should be solved", "B. The instructions become confusing", "C. The steps are performed randomly", "D. The process continues endlessly"], 0],
      ["6. Which key point means that every step of an algorithm is easy to understand?", ["A. Ordered", "B. Finite", "C. Effective" ,"D. Clear"], 0],
      ["7. What does it mean when an algorithm is ordered?", ["A. Steps are arranged randomly", "B. Steps are arranged in the correct sequence", "C. Steps are difficult to follow" ,"D. Steps have no specific order"], 1],
      ["8. 4. What does finite mean in an algorithm?", ["A. It has unlimited steps", "B. It has confusing instructions", "C. It has a beginning and an end" ,"D. It has no final result"], 2],
      ["9. What makes an algorithm effective?", ["A. It solves the problem by following the steps", "B. It uses complicated instructions", "C. It contains unnecessary steps" ,"D. It has no specific purpose"], 0],
      ["10. Why is it important for an algorithm to be effective?", ["A. To ensure the steps accomplish the intended task", "B. To make the instructions longer", "C. To make the process more confusing" ,"D. To avoid following the instructions"], 0]
    ]
  },
  {
    id: "Flowchart", title: "Flowchart Basics", emoji: "📊", duration: "15 min",
    summary: "Visual representation of an algorithm using standardized symbols.",
    lesson: "Flowcharts is a Graphical representation of an algorithm. It uses standardized symbols connected by arrows to show the sequence of steps in solving a problem or completing a task.",
    points: ["Plan the program before coding.", "Understand the sequence of steps.", "Identify errors more easily.", "Improve communication among programmers.", "Make programs easier to maintain and update."],
    questions: [
      ["1. What is a flowchart?", ["A. Computer hardware", "B. Graphical algorithm representation", "C. Programming language", "D. Computer application"], 1],
      ["2. What is the importance of a flowchart?", ["A. Decorate programs", "B. Replace coding", "C. Plan before coding", "D. Increase computer speed"], 2],
      ["3. How does a flowchart help programmers?", ["A. Understand step sequences", "B. Repair computers", "C. Design hardware", "D. Install software"], 0],
      ["4. What symbol represents Start and End?", ["A. Rectangle", "B. Diamond", "C. Oval", "D. Parallelogram"], 2],
      ["5. What symbol represents an action or instruction?", ["A. Diamond", "B. Rectangle", "C. Oval", "D. Arrow"], 1],
      ["6. What symbol represents Input and Output?", ["A. Oval", "B. Diamond", "C. Rectangle", "D. Parallelogram"], 3],
      ["7. What symbol represents a condition or question?", ["A. Diamond", "B. Oval", "C. Rectangle", "D. Arrow"], 0],
      ["8. What is the purpose of a Flowline?", ["A. Show input", "B. Show direction of progress", "C. End the program", "D. Connect pages"], 1],
      ["9. What is the purpose of a Connector?", ["A. Display output", "B. Show decisions", "C. Connect flowchart parts", "D. Start a process"], 2],
      ["10. What should a flowchart have at the beginning?", ["A. Decision", "B. Start symbol", "C. Process symbol", "D. Arrow"], 1]  
    ]
  },
  {
    id: "Coding", title: " Introduction to Coding", emoji: "👾", duration: "18 min",
    summary: "An introduction to the fundamentals of coding and programming.",
    lesson: "Coding - Coding is the process of writing instructions using a programming language so that a computer can perform a specific task.",
    points: ["Solves Problems – Helps create solutions to different problems through computer programs.", "Develops Critical Thinking – Improves logical thinking and problem-solving skills.", "Creates Applications – Allows people to develop websites, mobile apps, and computer software.", "Improves Creativity – Gives people the opportunity to turn their ideas into working programs.","Automates Tasks – Helps computers perform repetitive tasks faster and more efficiently."],
    questions: [
      [
      ["1. What is coding?", ["A. Writing instructions using a programming language", "B. Repairing computer hardware", "C. Designing computer parts", "D. Browsing the internet"], 0],
      ["2. What is the main purpose of coding?", ["A. To decorate websites", "B. To give instructions to computers", "C. To increase screen brightness", "D. To clean computer files"], 1],
      ["3. Which of the following is an example of a programming language?", ["A. Microsoft Word", "B. Google Chrome", "C. Python", "D. Windows Explorer"], 2],
      ["4. Why is coding important in solving problems?", ["A. It creates solutions through computer programs", "B. It makes computers heavier", "C. It removes computer applications", "D. It slows down computer processes"], 0],
      ["5. How does coding develop critical thinking?", ["A. By avoiding difficult tasks", "B. By memorizing random words", "C. By improving logical thinking and problem-solving skills", "D. By reducing creativity"], 2],
      ["6. What can people create using coding?", ["A. Only computer keyboards", "B. Websites, mobile applications, and software", "C. Only computer monitors", "D. Electrical wires"], 1],
      ["7. How does coding help automate tasks?", ["A. It makes people repeat tasks manually", "B. It removes all computer programs", "C. It makes tasks more complicated", "D. It allows computers to perform repetitive tasks automatically"], 3],
      ["8. How does coding improve creativity?", ["A. By limiting people's ideas", "B. By allowing people to turn their ideas into working programs", "C. By preventing people from creating applications", "D. By removing programming languages"], 1],
      ["9. Which of the following is a career related to coding?", ["A. Software Developer", "B. Professional Athlete", "C. Chef", "D. Painter"], 0],
      ["10. What is one major benefit of learning coding?", ["A. It eliminates the need for technology", "B. It prevents people from using computers", "C. It develops useful skills and provides career opportunities", "D. It makes computer programs unnecessary"], 2]
]
    ]
  },
  {
    id: "Programming", title: "Introduction to Programming", emoji: "🛠️", duration: "16 min",
    summary: "Programming is the process of creating computer programs using programming languages to instruct computers on how to perform specific tasks.",
    lesson: "Programming is a complete process of designing, writing, testing, debugging, and maintaining computer programs. It involves using programming languages to create instructions that a computer can understand and execute. Programming allows developers to build software applications, websites, games, and other digital solutions.",
    points: ["Solves Problems – Helps people develop computer programs that provide solutions to real-world problems.", "Develops Critical Thinking – Improves logical thinking, analysis, and problem-solving skills.", "Creates Applications – Allows developers to build websites, mobile apps, games, and computer software.", "Improves Creativity – Gives people the opportunity to turn their ideas into useful and working programs.","Improves Creativity – Gives people the opportunity to turn their ideas into useful and working programs."],
    questions: [
      [
      ["1. What is programming?", ["A. Playing computer games", "B. Designing, writing, testing, and maintaining computer programs", "C. Browsing the internet", "D. Repairing computer hardware"], 1],
      ["2. What is the main purpose of programming?", ["A. To give computers instructions to perform tasks", "B. To decorate computer screens", "C. To increase internet speed", "D. To repair computer parts"], 0],
      ["3. Which of the following can be created through programming?", ["A. Websites", "B. Mobile applications", "C. Computer games", "D. All of the above"], 3],
      ["4. What does testing mean in programming?", ["A. Changing the computer's appearance", "B. Checking if a program works correctly", "C. Deleting program files", "D. Turning off the computer"], 1],
      ["5. What is debugging?", ["A. Finding and fixing errors in a program", "B. Creating a computer virus", "C. Installing applications", "D. Designing a website logo"], 0],
      ["6. How does programming help solve problems?", ["A. By making computers slower", "B. By removing the need for technology", "C. By creating digital solutions", "D. By limiting computer functions"], 2],
      ["7. Which skills can programming develop?", ["A. Logical thinking", "B. Problem-solving", "C. Creativity", "D. All of the above"], 3],
      ["8. What is the role of a programming language?", ["A. To clean computer files", "B. To write instructions that computers can understand", "C. To connect computer cables", "D. To protect computer screens"], 1],
      ["9. Why is maintaining a program important?", ["A. To keep it updated and working properly", "B. To make it impossible to use", "C. To remove all its features", "D. To stop it from running"], 0],
      ["10. What is one major benefit of learning programming?", ["A. It removes the need for education", "B. It prevents people from using technology", "C. It provides useful skills and career opportunities", "D. It makes every task difficult"], 2]
]
    ]
  },
  {
    id: "Code", title: "What is Code?", emoji: "💻", duration: "14 min",
    summary: "A code is a set of Instructions.",
    lesson: "Code is a set of instructions written in a programming language that tells a computer how to perform specific tasks. It is the foundation of software applications, websites, and digital systems. Code can be written in various programming languages, each with its own syntax and rules. It allows developers to create functionality, manipulate data, and control the behavior of computer programs.",
    points: ["Gives Instructions to Computers – Tells computers what actions to perform and how to complete specific tasks.", "Builds Software and Applications – Provides the instructions needed to create websites, mobile apps, games, and software.", "Controls Program Functions – Determines how a computer program behaves and responds to user actions.","Processes and Manages Data – Allows programs to store, organize, calculate, and manipulate information.","Solves Problems – Helps developers create instructions that address different problems through technology."],
    questions: [
      [
      ["1. What is code?", ["A. A computer device", "B. A set of instructions written in a programming language", "C. A type of hardware", "D. An internet connection"], 1],
      ["2. What is the main purpose of code?", ["A. To tell computers how to perform specific tasks", "B. To decorate computer screens", "C. To increase internet speed", "D. To repair computer hardware"], 0],
      ["3. What is the foundation of software applications and websites?", ["A. Hardware", "B. Electricity", "C. Code", "D. Computer monitors"], 2],
      ["4. What are programming languages used for?", ["A. Cleaning computer files", "B. Writing instructions that computers can execute", "C. Connecting computer cables", "D. Designing keyboards"], 1],
      ["5. What does syntax refer to in programming? ", ["A. The rules and structure of writing code", "B. The computer's physical parts", "C. The speed of the internet", "D. The size of a computer screen"], 0],
      ["6. What can developers create using code?", ["A. Websites", "B. Mobile applications", "C. Digital systems", "D. All of the above"], 3],
      ["7. What does code allow developers to manipulate?", ["A. Computer screens", "B. Electrical wires", "C. Data", "D. Computer keyboards"], 2],
      ["8. How does code control a computer program?", ["A. By changing its physical appearance", "B. By defining its functions and behavior", "C. By removing its instructions", "D. By turning off the computer"], 1],
      ["9. Why is code important in digital systems?", ["A. It provides instructions that make them work", "B. It replaces all computer hardware", "C. It prevents computers from processing data", "D. It removes the need for software"], 0],
      ["10. What is one major benefit of learning code?", ["A. It prevents people from using technology", "B. It makes computers unnecessary", "C. It helps people understand and create digital technologies", "D. It eliminates programming languages"], 2]
]
    ]
  }
];


const KEY = "freeBuffData", $ = id => document.getElementById(id);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
const fmt = d => d ? new Intl.DateTimeFormat(undefined, {dateStyle:"medium", timeStyle:"medium"}).format(new Date(d)) : "—";
const MOD_COST = [0, 0, 0, 15, 25];
const TASKS = [
  {lang:"js", id:"t1", title:"Hello, World", desc:"Print exactly: Hello, World!", start:'console.log("");', expect:"Hello, World!", stars:3},
  {lang:"js", id:"t2", title:"Sum of 1 to 10", desc:"Use a loop to add the numbers 1 to 10, then print the total.", start:"let sum = 0;\n// add your loop here\nconsole.log(sum);", expect:"55", stars:5},
  {lang:"js", id:"t3", title:"Fizz for 3", desc:"Print 1 to 5, one per line, but print Fizz instead of 3.", start:"for (let i = 1; i <= 5; i++) {\n  // your code\n}", expect:"1\n2\nFizz\n4\n5", stars:8},
  {lang:"java", id:"t4", title:"Hello, Java!", desc:"Print exactly: Hello, Java!", start:"public class Main {\n  public static void main(String[] args) {\n    // print here\n  }\n}", expect:"Hello, Java!", stars:6}
];
const SHOP = [
  {id:"c-teal", type:"color", name:"Teal", val:"#14b8a6", cost:10}, {id:"c-pink", type:"color", name:"Pink", val:"#ec4899", cost:10},
  {id:"c-orange", type:"color", name:"Orange", val:"#f97316", cost:10}, {id:"c-blue", type:"color", name:"Sky blue", val:"#3b82f6", cost:10},
  {id:"t-matrix", type:"theme", name:"Matrix", val:"matrix", cost:20}, {id:"t-sunset", type:"theme", name:"Sunset", val:"sunset", cost:20},
  {id:"b-rocket", type:"badge", name:"Rocket", val:"🚀", cost:8}, {id:"b-bug", type:"badge", name:"Bug hunter", val:"🐛", cost:8},
  {id:"b-fire", type:"badge", name:"On fire", val:"🔥", cost:12}, {id:"b-crown", type:"badge", name:"Crown", val:"👑", cost:20}
];


modules.forEach(m => { if (Array.isArray(m.questions[0][0])) m.questions = m.questions[0]; });
modules[0].lesson = modules[0].lesson.replace("Algorithnm", "An algorithm");
modules[0].questions[5][2] = 3;
modules[0].questions[7][0] = "8. What does finite mean in an algorithm?";
modules[3].points = [...new Set(modules[3].points)];

const newUser = (email, name, id, section, role = "student", password = "student123") => ({
  email, name, id, section, role, password, completed: [], correct: 0, stars: 0, owned: [], tasksDone: [],
  prefs: {theme: "dark", color: "", badge: "", shield: true}
});
function seed() {
  const d = {version: 2, users: {}, logins: [], activity: [], submissions: []};
  const add = u => d.users[u.email] = u;
  add(newUser(DEMO_STUDENT.email, DEMO_STUDENT.name, "2026-0001", "IC2DA", "student", DEMO_STUDENT.password));
  add(newUser("peralta@academiamaster.com", "Cyrus Peralta", "2026-0002", "IC2DA"));
  add(newUser("ponce@academiamaster.com", "Jasper Aldrich Ponce", "2026-0003", "ICMB"));
  add(newUser("doctor@academiamaster.com", "Jared James Doctor", "2026-0004", "IC2MA"));
  add(newUser(DEMO_ADMIN.email, "Admin", "ADMIN", "Staff", "admin", DEMO_ADMIN.password));
  return d;
}
function loadData() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.version === 2) {
      const d = s.users?.[DEMO_STUDENT.email]; // upgrade a saved demo account that still has the old name/password
      if (d && d.name === "Dion Lara") d.name = DEMO_STUDENT.name;
      if (d && d.password === "student123") d.password = DEMO_STUDENT.password;
      return s;
    }
  } catch (e) {}
  const d = seed();
  try { 
    const old = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const u = old?.users?.[DEMO_STUDENT.email];
    if (u) Object.assign(d.users[u.email], {completed: u.completed || [], correct: u.correctAnswers || 0});
    if (old?.logins) d.logins = old.logins.map(l => ({email: l.email, name: l.name, role: l.role, in: l.time, out: null}));
  } catch (e) {}
  localStorage.setItem(KEY, JSON.stringify(d));
  return d;
}
let data = loadData(), me = null, session = null, role = "student", mod = null, qi = 0, score = 0, locked = false, task = TASKS[0], toastT, studentOpen = null;
function save() { if (me && me.role === "student") checkBadges(); localStorage.setItem(KEY, JSON.stringify(data)); }
const students = () => Object.values(data.users).filter(u => u.role === "student");
const nameTag = (email, name) => `<span class="hover-name" data-hover="${esc(email)}" tabindex="0">${esc(name)}</span>`;
const log = (u, text) => { data.activity.unshift({email: u.email, name: u.name, text, time: new Date().toISOString()}); data.activity.length = Math.min(data.activity.length, 300); };
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2500); }
function award(n, why) { me.stars += n; log(me, `${why} (+${n} ★)`); toast(`+${n} stars: ${why}`); }

function applyPrefs(u) {
  const p = u?.prefs || {theme: localStorage.getItem("fbTheme") || "dark"}, r = document.documentElement;
  r.dataset.theme = p.theme; localStorage.setItem("fbTheme", p.theme);
  if (p.color) { r.style.setProperty("--accent", p.color); r.style.setProperty("--accent-soft", p.color + "29"); }
  else { r.style.removeProperty("--accent"); r.style.removeProperty("--accent-soft"); }
}
function setTheme(t) { me.prefs.theme = t; save(); applyPrefs(me); renderSettings(); }


function chooseRole(r) {
  role = r;
  document.querySelectorAll(".role-option").forEach(b => { const on = b.dataset.role === r; b.classList.toggle("selected", on); b.setAttribute("aria-selected", on); });
  const d = r === "student" ? DEMO_STUDENT : DEMO_ADMIN;
  $("demoCredentials").textContent = `${d.email} · ${d.password}`; $("loginError").textContent = "";
}
function signIn(e) {
  e.preventDefault(); data = loadData(); // always sign in against the latest saved accounts
  const u = data.users[$("emailInput").value.trim().toLowerCase()];
  if (!u || u.role !== role || u.password !== $("passwordInput").value) { $("loginError").textContent = `The ${role} email or password is incorrect.`; return; }
  me = u; ensure(me); session = {email: u.email, name: u.name, role: u.role, in: new Date().toISOString(), out: null};
  data.logins.unshift(session); if (u.role === "student") log(u, "Signed in"); save();
  $("loginOverlay").classList.add("hidden"); $("loginForm").reset();
  applyPrefs(me); renderApp(); toast(`Welcome, ${u.name.split(" ")[0]}!`);
}
function endSession() { if (session && !session.out) { session.out = new Date().toISOString(); if (me?.role === "student") log(me, "Signed out"); save(); } }
function signOut() {
  endSession(); me = session = null; applyPrefs(null); $("appShell").classList.remove("blurred");
  $("loginOverlay").classList.remove("hidden"); $("sidebar").classList.remove("open");
}
function forgotPassword() {
  showModal(`<div class="modal-kicker">ACCOUNT RECOVERY</div><h2 class="modal-title">Reset your password</h2>
  <p class="muted small">Verify with the email and student ID on your school record. Admin accounts must be reset by the school.</p>
  <form id="resetForm" class="settings-card" style="padding:0">
  <label class="field wide"><span>EMAIL</span><input id="rEmail" type="email" required></label>
  <label class="field wide"><span>STUDENT ID</span><input id="rId" required placeholder="e.g. 2026-0001"></label>
  <label class="field wide"><span>NEW PASSWORD (6+ characters)</span><input id="rPass" type="password" minlength="6" required></label>
  <p class="form-error" id="rErr"></p><button class="primary-button" type="submit">Reset password</button></form>`);
  $("resetForm").addEventListener("submit", ev => {
    ev.preventDefault();
    const u = data.users[$("rEmail").value.trim().toLowerCase()];
    if (!u || u.role !== "student" || u.id.toLowerCase() !== $("rId").value.trim().toLowerCase()) { $("rErr").textContent = "No student matches that email and ID."; return; }
    u.password = $("rPass").value; log(u, "Password reset"); save(); closeModal(); toast("Password updated. You can sign in now.");
  });
}


function renderApp() { paintDashboard(); showView("dashboard"); }
function paintDashboard() {
  const admin = me.role === "admin";
  document.querySelectorAll(".student-only").forEach(el => el.classList.toggle("hidden", admin));
  document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !admin));
  $("studentDashboard").classList.toggle("hidden", admin); $("adminDashboard").classList.toggle("hidden", !admin);
  $("roleBadge").textContent = admin ? "Teacher / Admin" : "Student";
  $("welcomeTitle").textContent = `Welcome back, ${me.name.split(" ")[0]}!`;
  $("welcomeSubtitle").textContent = admin ? "Here's what's happening across your classes." : "Ready to write some code today?";
  $("dateLabel").textContent = new Intl.DateTimeFormat(undefined, {weekday:"long", month:"long", day:"numeric"}).format(new Date()).toUpperCase();
  refreshChrome();
  if (admin) {
    $("totalStudents").textContent = students().length;
    $("pendingCount").textContent = data.submissions.filter(s => s.status === "pending").length;
    $("studentLogins").textContent = data.logins.filter(l => l.role === "student").length;
    $("activityLog").innerHTML = data.activity.slice(0, 10).map(a => `<tr><td>${fmt(a.time)}</td><td>${nameTag(a.email, a.name)}</td><td>${esc(a.text)}</td></tr>`).join("") || `<tr class="empty-row"><td colspan="3">No activity yet.</td></tr>`;
  } else {
    const pct = Math.round(me.completed.length / modules.length * 100);
    $("progressNumber").textContent = $("ringValue").textContent = pct + "%";
    $("progressRing").style.background = `conic-gradient(var(--accent) ${pct}%, var(--panel-2) 0)`;
    $("completedCount").textContent = me.completed.length; $("starCount").textContent = me.stars;
    $("progressHint").textContent = pct === 100 ? "All lessons complete!" : pct ? "Great momentum" : "Your journey starts here";
    $("achievements").innerHTML = BADGES.map(b => `<span class="status-pill ${me.badges[b.id] ? "" : "pending"}" title="${esc(b.desc)}">${me.badges[b.id] ? b.icon : "🔒"} ${esc(b.name)}</span>`).join("");
    const cards = modules.map(moduleCard).join(""); $("dashboardModules").innerHTML = $("allModules").innerHTML = cards;
  }
}
function refreshChrome() {
  $("userAvatar").dataset.hover = me.email; $("userAvatar").tabIndex = 0;
  $("userAvatar").style.backgroundImage = me.avatarImg ? `url(${me.avatarImg})` : ""; $("userAvatar").innerHTML = `${me.avatarImg ? "" : esc(me.name[0].toUpperCase())}${me.prefs.badge ? `<i class="avatar-badge">${me.prefs.badge}</i>` : ""}`;
  $("starChip").textContent = `★ ${me.stars}`; $("sideStars").textContent = `★ ${me.stars} stars`;
}
let curView = "dashboard";
function showView(name) {
  const adminViews = ["students", "submissions"], studentViews = ["modules", "lab", "shop", "profile"];
  if ((me.role === "student" && adminViews.includes(name)) || (me.role === "admin" && studentViews.includes(name))) name = "dashboard";
  curView = name;
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === name + "View"));
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  $("breadcrumbPage").textContent = ({dashboard:"Dashboard", modules:"Lessons", lab:"Code lab", profile:"Profile", shop:"Rewards", students:"Students", submissions:"Submissions", history:"Login history", settings:"Settings"})[name];
  ({modules: () => $("allModules").innerHTML = modules.map(moduleCard).join(""), lab: renderLab, profile: renderProfile, shop: renderShop, students: renderStudents, submissions: renderSubs, history: renderHistory, settings: renderSettings})[name]?.();
  $("sidebar").classList.remove("open"); window.scrollTo({top: 0});
}


const unlocked = i => !MOD_COST[i] || me.owned.includes("m-" + modules[i].id);
function moduleCard(m, i) {
  const done = me.completed.includes(m.id), open = unlocked(i);
  return `<article class="module-card ${open ? "" : "locked"}" role="button" tabindex="0" data-module="${m.id}">
    <div class="module-card-top"><span class="module-emoji">${m.emoji}</span><span class="module-status ${done ? "done" : open ? "" : "locked"}">${done ? "✓ COMPLETED" : open ? "READY TO LEARN" : "🔒 " + MOD_COST[i] + " ★ TO UNLOCK"}</span></div>
    <h3>${esc(m.title.trim())}</h3><p>${esc(m.summary)}</p>
    <div class="module-card-footer"><span>${m.duration} · 10 questions</span><span class="module-arrow">→</span></div></article>`;
}
function openModule(id) {
  if (me.role !== "student") return;
  mod = modules.find(m => m.id === id); const i = modules.indexOf(mod);
  if (!unlocked(i)) {
    showModal(`<div class="modal-kicker">LOCKED LESSON</div><h2 class="modal-title">${mod.emoji} ${esc(mod.title.trim())}</h2>
    <p class="lesson-copy">Unlock this advanced lesson with ${MOD_COST[i]} stars. You have ${me.stars}.</p>
    <div class="modal-actions"><button class="secondary-button" id="cancelBuy" type="button">Not now</button><button class="primary-button" id="unlockBtn" type="button" ${me.stars < MOD_COST[i] ? "disabled" : ""}>Unlock for ${MOD_COST[i]} ★</button></div>`);
    $("cancelBuy").onclick = closeModal;
    $("unlockBtn").onclick = () => { me.stars -= MOD_COST[i]; me.owned.push("m-" + mod.id); log(me, `Unlocked lesson: ${mod.title.trim()}`); save(); renderApp(); openModule(id); };
    return;
  }
  lessonStep(0);
}
function lessonSteps(m) { const s = [{h: "Overview", t: m.lesson}]; for (let i = 0; i < m.points.length; i += 2) s.push({h: "Key points", l: m.points.slice(i, i + 2)}); return s; }
function lessonStep(n) {
  const steps = lessonSteps(mod), s = steps[n], last = n === steps.length - 1;
  showModal(`<div class="modal-kicker">LESSON · STEP ${n + 1} OF ${steps.length}</div><h2 class="modal-title">${mod.emoji} ${esc(mod.title.trim())}</h2>
  <div class="lesson-progress">${steps.map((_, i) => `<span class="${i <= n ? "on" : ""}"></span>`).join("")}</div>
  <div class="lesson-box"><strong>${s.h}</strong>${s.t ? `<p class="lesson-copy">${esc(s.t)}</p>` : `<ul>${s.l.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`}</div>
  <div class="modal-actions"><button class="secondary-button" id="stepBack" type="button" ${n ? "" : "disabled"}>← Back</button>
  <button class="primary-button" id="stepNext" type="button">${last ? "Start activity →" : "Next →"}</button></div>`);
  $("stepBack").onclick = () => lessonStep(n - 1); $("stepNext").onclick = () => last ? startQuiz() : lessonStep(n + 1);
}
function startQuiz() { qi = 0; score = 0; locked = false; renderQuestion(); }
function renderQuestion() {
  const q = mod.questions[qi];
  showModal(`<div class="modal-kicker">ACTIVITY · QUESTION ${qi + 1} OF 10</div><h2 class="modal-title">${esc(mod.title.trim())}</h2>
  <div class="lesson-box"><strong>${esc(q[0])}</strong><div class="answer-list" style="display:grid;gap:8px;margin-top:12px">
  ${q[1].map((o, i) => `<button class="secondary-button answer-option" style="text-align:left" type="button" data-answer="${i}">${esc(o)}</button>`).join("")}</div>
  <p id="qFeedback" class="modal-note" aria-live="polite">Choose the best answer.</p></div>
  <div class="modal-actions"><span class="muted small">Score: ${score}</span><button id="nextQ" class="primary-button hidden" type="button">${qi === 9 ? "See results" : "Next →"}</button></div>`);
  document.querySelectorAll(".answer-option").forEach(b => b.onclick = () => pick(+b.dataset.answer));
  $("nextQ").onclick = () => qi < 9 ? (qi++, locked = false, renderQuestion()) : finishQuiz();
}
function pick(c) {
  if (locked) return; locked = true; const q = mod.questions[qi], fb = $("qFeedback");
  document.querySelectorAll(".answer-option").forEach((b, i) => { b.disabled = true; if (i === q[2]) b.style.borderColor = "var(--green)"; else if (i === c) b.style.borderColor = "var(--red)"; });
  if (c === q[2]) { score++; fb.textContent = "Correct, nice work!"; fb.style.color = "var(--green)"; }
  else { fb.textContent = "Not quite. Correct answer: " + q[1][q[2]]; fb.style.color = "var(--red)"; }
  $("nextQ").classList.remove("hidden");
}
function finishQuiz() {
  const pass = score >= 7, first = pass && !me.completed.includes(mod.id);
  me.correct += score; if (first) me.completed.push(mod.id);
  const earned = score + (first ? 5 : 0);
  if (earned) award(earned, `${mod.title.trim()} activity: ${score}/10`); else log(me, `${mod.title.trim()} activity: 0/10`);
  save(); renderApp();
  showModal(`<div class="modal-kicker">ACTIVITY COMPLETE</div><h2 class="modal-title">${pass ? "🎉 Great work!" : "Keep practicing!"}</h2>
  <div class="lesson-box">You answered <strong>${score} of 10</strong> correctly and earned <strong>${earned} ★</strong>.
  <p class="lesson-copy">${pass ? "This lesson is complete." + (first ? " Bonus +5 stars for passing!" : "") : "Review the lesson and retry. You need 7 correct answers to complete it."}</p></div>
  <div class="modal-actions"><button class="secondary-button" id="closeRes" type="button">Close</button><button class="primary-button" id="retry" type="button">Try again</button></div>`);
  $("closeRes").onclick = closeModal; $("retry").onclick = startQuiz;
}


function renderShop() {
  $("shopBalance").textContent = `★ ${me.stars}`;
  $("shopGrid").innerHTML = SHOP.map(it => {
    const own = me.owned.includes(it.id);
    return `<article class="shop-card"><span class="shop-icon" style="${it.type === "color" ? `--swatch:${it.val}` : ""}">${it.type === "badge" ? it.val : it.type === "theme" ? "◐" : "🎨"}</span><h3>${it.name}</h3><p>${it.type}</p>
    <div class="shop-actions">${own ? `<span class="owned-tag">✓ Owned</span><button class="secondary-button" data-equip="${it.id}" type="button">Equip</button>` : `<button class="primary-button" data-buy="${it.id}" type="button" ${me.stars < it.cost ? "disabled" : ""}>★ ${it.cost}</button>`}</div></article>`;
  }).join("");
}
function equip(it) { if (it.type === "color") me.prefs.color = it.val; if (it.type === "theme") me.prefs.theme = it.val; if (it.type === "badge") me.prefs.badge = it.val; save(); applyPrefs(me); refreshChrome(); }


function renderSettings() {
  const ok = ["dark", "light", ...SHOP.filter(i => i.type === "theme" && me.owned.includes(i.id)).map(i => i.val)];
  $("themeOptions").innerHTML = ok.map(t => `<button class="theme-chip ${me.prefs.theme === t ? "active" : ""}" data-theme-set="${t}" type="button">${t[0].toUpperCase() + t.slice(1)}</button>`).join("");
  const own = type => SHOP.filter(i => i.type === type && me.owned.includes(i.id));
  $("colorOptions").innerHTML = `<button class="swatch ${me.prefs.color ? "" : "active"}" data-color="" style="background:#6c63e8" aria-label="Default"></button>` + own("color").map(i => `<button class="swatch ${me.prefs.color === i.val ? "active" : ""}" data-color="${i.val}" style="background:${i.val}" aria-label="${i.name}"></button>`).join("");
  $("badgeOptions").innerHTML = `<button class="badge-option ${me.prefs.badge ? "" : "active"}" data-badge="" type="button">∅</button>` + own("badge").map(i => `<button class="badge-option ${me.prefs.badge === i.val ? "active" : ""}" data-badge="${i.val}" type="button">${i.val}</button>`).join("");
  $("profileList").innerHTML = [["Name", me.name], ["Email", me.email], ["Student ID", me.id], ["Section", me.section], ["Role", me.role]].map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  $("shieldToggle").checked = me.prefs.shield;
}

function renderStudents() {
  const q = $("studentSearch").value.trim().toLowerCase();
  const list = students().filter(s => [s.name, s.id, s.section, s.email].some(v => v.toLowerCase().includes(q)));
  const sections = [...new Set(list.map(s => s.section))].sort();
  $("studentList").innerHTML = sections.map(sec => `<div class="sub-heading"><h2>Section ${esc(sec)}</h2><span class="muted small">${list.filter(s => s.section === sec).length} students</span></div>
  <div class="panel table-wrap" style="margin-bottom:18px"><table><thead><tr><th>NAME</th><th>ID</th><th>LESSONS</th><th>STARS</th><th>LAST LOGIN</th><th>ACTIONS</th></tr></thead><tbody>
  ${list.filter(s => s.section === sec).map(s => `<tr><td>${nameTag(s.email, s.name)}</td><td class="mono">${esc(s.id)}</td><td>${s.completed.length} / 5</td><td class="stars-cell">★ ${s.stars}</td><td>${fmt(data.logins.find(l => l.email === s.email)?.in)}</td><td><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="secondary-button" data-student="${esc(s.email)}" type="button">Record</button><button class="secondary-button" data-pw="${esc(s.email)}" type="button">Reset password</button><button class="secondary-button" data-del="${esc(s.email)}" type="button">Remove</button></div></td></tr>`).join("")}</tbody></table></div>`).join("") || `<div class="panel form-panel muted">No students match your search.</div>`;
}
function studentRecordBase(email) {
  const s = data.users[email]; if (!s) return;
  const sess = data.logins.filter(l => l.email === email).slice(0, 10), acts = data.activity.filter(a => a.email === email).slice(0, 12), subs = data.submissions.filter(x => x.email === email);
  showModal(`<div class="modal-kicker">STUDENT RECORD</div><div class="profile-head"><span class="avatar">${esc(s.name[0])}</span><div><h2 class="modal-title" style="margin:0">${esc(s.name)}</h2><span class="muted small">${esc(s.id)} · ${esc(s.section)} · ${esc(s.email)}</span></div></div>
  <div class="profile-grid"><div class="profile-stat"><span>STARS</span><strong>★ ${s.stars}</strong></div><div class="profile-stat"><span>LESSONS</span><strong>${s.completed.length}/5</strong></div><div class="profile-stat"><span>CODE TASKS</span><strong>${s.tasksDone.length}/${TASKS.length}</strong></div><div class="profile-stat"><span>SUBMISSIONS</span><strong>${subs.length}</strong></div></div>
  <div class="profile-section"><h3>Login sessions</h3><ul>${sess.map(l => `<li>In ${fmt(l.in)} → Out ${l.out ? fmt(l.out) : "still active / not recorded"}</li>`).join("") || "<li>None yet</li>"}</ul></div>
  <div class="profile-section"><h3>Recent activity</h3><ul>${acts.map(a => `<li>${fmt(a.time)}: ${esc(a.text)}</li>`).join("") || "<li>None yet</li>"}</ul></div>`, true);
}
function renderHistory() {
  const admin = me.role === "admin", q = ($("historySearch").value || "").trim().toLowerCase();
  $("historyDescription").textContent = admin ? "Every student login and logout, with exact date and time." : "Your recent sign-ins and sign-outs.";
  $("historyHead").innerHTML = admin ? "<tr><th>STUDENT</th><th>ID</th><th>SECTION</th><th>LOGIN</th><th>LOGOUT</th></tr>" : "<tr><th>LOGIN</th><th>LOGOUT</th></tr>";
  let rows = data.logins.filter(l => admin ? l.role === "student" : l.email === me.email);
  if (admin && q) rows = rows.filter(l => { const u = data.users[l.email] || {}; return [l.name, l.email, u.id, u.section].some(v => (v || "").toLowerCase().includes(q)); });
  $("fullHistory").innerHTML = rows.slice(0, 200).map(l => { const u = data.users[l.email] || {}; const out = l.out ? fmt(l.out) : (session === l ? "Active now" : "Not recorded");
    return admin ? `<tr><td>${nameTag(l.email, l.name)}</td><td class="mono">${esc(u.id)}</td><td>${esc(u.section)}</td><td>${fmt(l.in)}</td><td>${out}</td></tr>` : `<tr><td>${fmt(l.in)}</td><td>${out}</td></tr>`; }).join("") || `<tr class="empty-row"><td colspan="${admin ? 5 : 2}">No sign-in activity found.</td></tr>`;
}
function renderSubs() {
  $("allSubs").innerHTML = data.submissions.map(s => `<tr><td>${fmt(s.time)}</td><td>${nameTag(s.email, s.name)}</td><td>${esc(s.section)}</td><td class="mono">${esc(s.file)}</td><td><span class="status-pill ${s.status === "pending" ? "pending" : ""}">${s.status === "pending" ? "Pending" : "Reviewed · ★ " + s.stars}</span></td><td><button class="secondary-button" data-review="${s.id}" type="button">Review</button></td></tr>`).join("") || `<tr class="empty-row"><td colspan="6">No submissions yet.</td></tr>`;
}
function reviewSub(id) {
  const s = data.submissions.find(x => x.id == id); if (!s) return;
  showModal(`<div class="modal-kicker">REVIEW SUBMISSION</div><h2 class="modal-title">${esc(s.file)}</h2><div class="review-meta"><span>${esc(s.name)}</span><span>${esc(s.section)}</span><span>${fmt(s.time)}</span></div>
  <pre class="code-block">${esc(s.code)}</pre>
  <form class="review-form" id="reviewForm"><label class="field"><span>STARS TO AWARD (0 to 10)</span><input id="rvStars" type="number" min="0" max="10" value="${s.stars}" required></label>
  <label class="field"><span>FEEDBACK</span><textarea id="rvFb">${esc(s.feedback)}</textarea></label><button class="primary-button" type="submit">Save review</button></form>`, true);
  $("reviewForm").addEventListener("submit", e => {
    e.preventDefault(); const n = Math.max(0, Math.min(10, +$("rvStars").value || 0)), st = data.users[s.email];
    if (st) { st.stars += n - s.stars; log(st, `Teacher reviewed ${s.file} (${n} ★)`); }
    Object.assign(s, {stars: n, feedback: $("rvFb").value.trim(), status: "reviewed"}); save(); closeModal(); renderSubs(); toast("Review saved.");
  });
}

function showModal(html, wide) { $("modalContent").innerHTML = html; $("modalBox").classList.toggle("wide", !!wide); $("moduleModal").classList.remove("hidden"); }
function closeModal() { $("moduleModal").classList.add("hidden"); }
const shield = on => { if (me?.prefs.shield) $("appShell").classList.toggle("blurred", on); };

document.querySelectorAll(".role-option").forEach(b => b.onclick = () => chooseRole(b.dataset.role));
$("loginForm").addEventListener("submit", signIn); $("forgotLink").onclick = forgotPassword; $("logoutButton").onclick = signOut;
$("menuButton").onclick = () => $("sidebar").classList.toggle("open");
$("closeModal").onclick = closeModal; $("moduleModal").addEventListener("click", e => { if (e.target.id === "moduleModal") closeModal(); });
$("themeToggle").onclick = () => me ? setTheme(me.prefs.theme === "light" ? "dark" : "light") : 0;
$("studentSearch").addEventListener("input", renderStudents); $("historySearch").addEventListener("input", renderHistory);
$("shieldToggle").onchange = e => { me.prefs.shield = e.target.checked; save(); if (!e.target.checked) $("appShell").classList.remove("blurred"); };
$("passwordForm").addEventListener("submit", e => {
  e.preventDefault(); const m = $("settingsMsg");
  if ($("oldPass").value !== me.password) { m.style.color = "var(--red)"; m.textContent = "Current password is incorrect."; return; }
  me.password = $("newPass").value; save(); e.target.reset(); m.style.color = "var(--green)"; m.textContent = "Password updated.";
});
document.addEventListener("click", e => {
  const c = s => e.target.closest(s);
  if (c("[data-view]")) showView(c("[data-view]").dataset.view);
  if (c("[data-go]")) showView(c("[data-go]").dataset.go);
  if (c("[data-module]")) openModule(c("[data-module]").dataset.module);
  if (c("[data-equipb]")) equipBadge(c("[data-equipb]").dataset.equipb);
  if (c("[data-unequip]")) { me.showcase = me.showcase.filter(x => x !== c("[data-unequip]").dataset.unequip); save(); renderProfile(); }
  if (c("#addStudentBtn")) addStudentForm();
  if (c("[data-pw]")) resetStudentPassword(c("[data-pw]").dataset.pw);
  if (c("[data-del]")) removeStudent(c("[data-del]").dataset.del);
  if (c("[data-student]")) studentRecord(c("[data-student]").dataset.student);
  if (c("[data-review]")) reviewSub(c("[data-review]").dataset.review);
  if (c("[data-theme-set]")) setTheme(c("[data-theme-set]").dataset.themeSet);
  if (c("[data-color]")) { me.prefs.color = c("[data-color]").dataset.color; save(); applyPrefs(me); renderSettings(); }
  if (c("[data-badge]")) { me.prefs.badge = c("[data-badge]").dataset.badge; save(); refreshChrome(); renderSettings(); }
  if (c("[data-equip]")) { equip(SHOP.find(i => i.id === c("[data-equip]").dataset.equip)); toast("Equipped!"); }
  if (c("[data-buy]")) {
    const it = SHOP.find(i => i.id === c("[data-buy]").dataset.buy);
    if (me.stars >= it.cost && !me.owned.includes(it.id)) { me.stars -= it.cost; me.owned.push(it.id); log(me, `Bought ${it.name} (−${it.cost} ★)`); equip(it); renderShop(); toast(`${it.name} unlocked and equipped!`); }
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
  const card = e.target.closest?.(".module-card"); if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModule(card.dataset.module); }
  if (e.key === "PrintScreen") { shield(true); try { navigator.clipboard.writeText(""); } catch (x) {} setTimeout(() => shield(false), 1500); }
});
document.addEventListener("contextmenu", e => { if (me?.prefs.shield && !e.target.closest("#codeEditor")) e.preventDefault(); });
window.addEventListener("blur", () => shield(true)); window.addEventListener("focus", () => shield(false));
document.addEventListener("visibilitychange", () => shield(document.hidden));
window.addEventListener("pagehide", endSession);
// ===== Modular IDE: language tabs, highlighting, preview, runners =====
const JAVA_API = "https://emkc.org/api/v2/piston/execute"; // Piston-compatible endpoint; swap for your own server
const FILES = {html: "index.html", css: "style.css", js: "script.js", java: "Main.java"};
const DEFAULT_FILES = {
  html: '<h1>Hello, Academia!</h1>\n<button id="btn">Click me</button>\n<p id="out"></p>',
  css: "body { font-family: sans-serif; padding: 16px; }\nh1 { color: #6c63e8; }",
  js: 'console.log("Hello, Academia!");\ndocument.getElementById("btn").onclick = () => {\n  document.getElementById("out").textContent = "Clicked!";\n};',
  java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}'
};
let lang = "js", outTab = "console", pendingRun = null;

const STR = `("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')`;
const HL = {
  js: new RegExp(`(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)|${STR.slice(0, -1)}|\`(?:[^\`\\\\]|\\\\.)*\`)|\\b(const|let|var|function|return|if|else|for|while|class|new|true|false|null|await|async|document|console)\\b|\\b(\\d+\\.?\\d*)\\b`, "g"),
  java: new RegExp(`(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)|${STR}|\\b(public|private|static|void|class|int|double|String|boolean|if|else|for|while|return|new|true|false|null|import|final|System)\\b|\\b(\\d+\\.?\\d*)\\b`, "g"),
  css: new RegExp(`(\\/\\*[\\s\\S]*?\\*\\/)|${STR}|([\\w-]+(?=\\s*:))|(#[0-9a-fA-F]{3,8}\\b|\\b\\d+\\.?\\d*(?:px|em|rem|%|vh|vw|s)?)`, "g"),
  html: new RegExp(`(<!--[\\s\\S]*?-->)|${STR}|(<\\/?[\\w-]+|\\/?>)|([\\w-]+(?==))`, "g")
};
function highlight(l, text) {
  const re = HL[l]; re.lastIndex = 0; let out = "", last = 0, m;
  while ((m = re.exec(text))) {
    if (!m[0]) { re.lastIndex++; continue; }
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "n";
    out += esc(text.slice(last, m.index)) + `<span class="tk-${cls}">${esc(m[0])}</span>`; last = m.index + m[0].length;
  }
  return out + esc(text.slice(last)) + "\n";
}

const buf = () => me.files[lang];
function paintEditor() {
  const ta = $("codeEditor"); if (ta.value !== buf()) ta.value = buf(); $("fileName").textContent = FILES[lang];
  $("hl").innerHTML = highlight(lang, ta.value);
  $("gutter").innerHTML = ta.value.split("\n").map((_, i) => `<span>${i + 1}</span>`).join("");
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  $("hl").scrollTop = $("gutter").scrollTop = ta.scrollTop; $("hl").scrollLeft = ta.scrollLeft; // keep layers aligned after repaint
}
function onEdit() { me.files[lang] = $("codeEditor").value; paintEditor(); $("codeEditor").setSelectionRange(selPos, selPos); clearTimeout(onEdit.t); onEdit.t = setTimeout(save, 600); }
let selPos = 0;
function setLang(l) { lang = l; paintEditor(); if (!$("labMain").dataset.pane) $("labMain").dataset.pane = "code"; setOut(l === "java" || l === "js" ? "console" : "preview"); }
function setOut(t) { outTab = t; $("previewFrame").classList.toggle("hidden", t !== "preview"); $("consoleOut").classList.toggle("hidden", t !== "console"); document.querySelectorAll("[data-out]").forEach(b => b.classList.toggle("active", b.dataset.out === t)); }
function setPane(p) { $("labMain").dataset.pane = p; document.querySelectorAll("[data-pane-btn]").forEach(b => b.classList.toggle("active", b.dataset.paneBtn === p)); }

// --- runners: each returns console text; web runner also fills the preview ---
function runWeb() {
  return new Promise(res => {
    const f = $("previewFrame"), out = []; let done = false;
    const finish = () => { if (done) return; done = true; removeEventListener("message", h); res(out.join("\n")); };
    const h = e => { if (e.source !== f.contentWindow) return; e.data.t === "log" ? out.push(e.data.m) : finish(); };
    addEventListener("message", h);
    const safe = s => s.replace(/<\/script/gi, "<\\/script");
    const spy = `const s=(t,m)=>parent.postMessage({t,m},"*"),f=a=>a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" ");console.log=(...a)=>s("log",f(a));console.warn=console.log;console.error=(...a)=>s("log","Error: "+f(a));addEventListener("error",e=>s("log","Error: "+e.message));addEventListener("load",()=>setTimeout(()=>s("end"),50));`;
    f.srcdoc = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width"><style>${safe(me.files.css)}</style></head><body>${me.files.html}<script>${spy}<\/script><script>${safe(me.files.js)}<\/script></body></html>`;
    setTimeout(finish, 2500);
  });
}
async function runJava(code) {
  try {
    const r = await fetch(JAVA_API, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({language: "java", version: "*", files: [{name: "Main.java", content: code}]})});
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json(); return [((j.compile?.code ? j.compile.output : j.run?.output) || "").trim(), ""];
  } catch (err) { // offline fallback: shows only simple System.out.print/println calls with literals
    const re = /System\.out\.(println|print)\s*\(\s*((?:"(?:[^"\\]|\\.)*"|[\w.]+)(?:\s*\+\s*(?:"(?:[^"\\]|\\.)*"|[\w.]+))*)\s*\)\s*;/g; let o = "", m;
    while ((m = re.exec(code))) { o += m[2].split(/\s*\+\s*(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(p => p.startsWith('"') ? p.slice(1, -1).replace(/\\n/g, "\n").replace(/\\"/g, '"') : /^[\d.]+$/.test(p) ? p : "?").join("") + (m[1] === "println" ? "\n" : ""); }
    return [o.trimEnd(), `[Java server unreachable (${err.message}). Offline preview shows only print statements with literals.]\n`];
  }
}
async function onRun() {
  $("consoleOut").textContent = "Running…"; setPane("out");
  const isJava = lang === "java", [text, note] = isJava ? await runJava(me.files.java) : [await runWeb(), ""];
  $("consoleOut").textContent = note + (text.trim() || "(no console output)");
  setOut(isJava || lang === "js" ? "console" : "preview");
  me.stats.runs++; me.stats[isJava ? "java" : "web"]++; if (!isJava && me.files.js.trim()) me.stats.js++;
  const ok = text.trim() === task.expect && (task.lang === "java") === isJava;
  if (ok && !me.tasksDone.includes(task.id)) { me.tasksDone.push(task.id); award(task.stars, `Solved "${task.title}"`); renderLab(true); }
  else if (ok) toast("Correct! (already solved)");
  save(); refreshChrome();
}
function onSubmit() {
  const web = lang !== "java", code = web ? ["html", "css", "js"].map(k => `/* ==== ${FILES[k]} ==== */\n${me.files[k]}`).join("\n\n") : me.files.java;
  if (!code.trim()) return toast("Write some code first.");
  data.submissions.unshift({id: Date.now(), email: me.email, name: me.name, section: me.section, file: web ? "Web project (HTML+CSS+JS)" : "Main.java", code, time: new Date().toISOString(), status: "pending", stars: 0, feedback: ""});
  log(me, "Submitted " + (web ? "web project" : "Main.java")); save(); renderLab(true); toast("Submitted to your teacher.");
}
function loadTask(t, fresh) {
  task = t; if (fresh) { if (t.start) me.files[t.lang] = t.start; setLang(t.lang); }
  $("taskBox").innerHTML = `<h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><div class="task-meta"><span>${t.lang === "java" ? "Java" : "JavaScript"} · ★ ${t.stars}</span><span>${me.tasksDone.includes(t.id) ? "Solved ✓" : "Unsolved"}</span></div>`;
}
function renderLab(keep) {
  $("taskSelect").innerHTML = TASKS.map(t => `<option value="${t.id}" ${t.id === task.id ? "selected" : ""}>${esc(t.title)}${me.tasksDone.includes(t.id) ? " ✓" : ""}</option>`).join("");
  if (keep === true) $("taskBox").querySelector(".task-meta span:last-child").textContent = me.tasksDone.includes(task.id) ? "Solved ✓" : "Unsolved"; else { paintEditor(); setLang(lang); setPane($("labMain").dataset.pane || "code"); loadTask(task, false); }
  $("mySubs").innerHTML = data.submissions.filter(s => s.email === me.email).map(s => `<tr><td>${fmt(s.time)}</td><td class="mono">${esc(s.file)}</td><td><span class="status-pill ${s.status === "pending" ? "pending" : ""}">${s.status === "pending" ? "Awaiting review" : "Reviewed"}</span></td><td class="stars-cell">${s.status === "pending" ? "—" : "★ " + s.stars}</td><td class="wrap">${esc(s.feedback || "—")}</td></tr>`).join("") || `<tr class="empty-row"><td colspan="5">Nothing submitted yet.</td></tr>`;
}
function initLab() {
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => setLang(b.dataset.lang));
  document.querySelectorAll("[data-out]").forEach(b => b.onclick = () => setOut(b.dataset.out));
  document.querySelectorAll("[data-pane-btn]").forEach(b => b.onclick = () => setPane(b.dataset.paneBtn));
  $("taskSelect").onchange = e => loadTask(TASKS.find(t => t.id === e.target.value), true);
  $("resetCode").onclick = () => { me.files[lang] = (task.lang === lang && task.start) || DEFAULT_FILES[lang]; paintEditor(); };
  $("runCode").onclick = onRun; $("submitCode").onclick = onSubmit; $("clearConsole").onclick = () => $("consoleOut").textContent = "";
  const ta = $("codeEditor");
  ta.addEventListener("input", () => { selPos = ta.selectionStart; onEdit(); });
  ta.addEventListener("scroll", () => { $("hl").scrollTop = $("gutter").scrollTop = ta.scrollTop; $("hl").scrollLeft = ta.scrollLeft; });
  ta.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end"); selPos = ta.selectionStart; onEdit(); } if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun(); } });
  $("fileInput").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return; if (f.size > 200000) return toast("File is too large (200 KB max).");
    const ext = f.name.split(".").pop().toLowerCase(), target = {html: "html", htm: "html", css: "css", js: "js", java: "java"}[ext] || lang;
    const r = new FileReader(); r.onload = () => { me.files[target] = r.result; setLang(target); toast(`${f.name} loaded into the ${FILES[target]} tab.`); }; r.readAsText(f);
  });
}


const BADGES = [
  {id: "first-run", icon: "🖥️", name: "Hello, World", desc: "Run your first program", test: u => u.stats.runs >= 1},
  {id: "runner", icon: "▶️", name: "Run It Back", desc: "Run code 10 times", test: u => u.stats.runs >= 10},
  {id: "web-dev", icon: "🌐", name: "Web Dev", desc: "Run an HTML/CSS/JS page", test: u => u.stats.web >= 1},
  {id: "java-brew", icon: "☕", name: "Java Brewer", desc: "Run a Java program", test: u => u.stats.java >= 1},
  {id: "polyglot", icon: "🧩", name: "Polyglot", desc: "Run both web code and Java", test: u => u.stats.web >= 1 && u.stats.java >= 1},
  {id: "solver", icon: "🧠", name: "Problem Solver", desc: "Solve a coding challenge", test: u => u.tasksDone.length >= 1},
  {id: "champion", icon: "🏆", name: "Challenge Champion", desc: "Solve every coding challenge", test: u => u.tasksDone.length >= TASKS.length},
  {id: "scholar", icon: "📘", name: "Scholar", desc: "Complete a lesson", test: u => u.completed.length >= 1},
  {id: "graduate", icon: "🎓", name: "Graduate", desc: "Complete all lessons", test: u => u.completed.length >= modules.length},
  {id: "collector", icon: "⭐", name: "Star Collector", desc: "Hold 50 stars at once", test: u => u.stars >= 50},
  {id: "shipper", icon: "📤", name: "Shipper", desc: "Submit code to a teacher", test: () => data.submissions.some(s => s.email === me.email)},
  {id: "identity", icon: "🪪", name: "Identity", desc: "Write your profile bio", test: u => u.bio.trim().length > 0}
];
function ensure(u) {
  u.stats ||= {runs: 0, web: 0, java: 0, js: 0}; u.badges ||= {}; u.showcase ||= []; u.bio ||= "";
  u.files ||= {...DEFAULT_FILES}; if (u.role === "student") u.files.js = u.files.js ?? DEFAULT_FILES.js;
}
function checkBadges() { 
  if (!me || me.role !== "student") return;
  BADGES.filter(b => !me.badges[b.id] && b.test(me)).forEach(b => { me.badges[b.id] = new Date().toISOString(); log(me, `Earned badge: ${b.name}`); toast(`${b.icon} Badge unlocked: ${b.name}`); });
}
function renderProfile() {
  $("pfAvatar").dataset.hover = me.email;
  const earned = id => me.badges[id];
  $("pfAvatar").innerHTML = me.avatarImg ? "" : esc(me.name[0]); $("pfAvatar").style.backgroundImage = me.avatarImg ? `url(${me.avatarImg})` : "";
  $("pfName").textContent = me.name; $("pfTag").textContent = `#${me.id} · ${me.section}`; $("bioInput").value = me.bio;
  $("pfStats").innerHTML = [["★ " + me.stars, "STARS"], [Object.keys(me.badges).length + "/" + BADGES.length, "BADGES"], [me.completed.length + "/" + modules.length, "LESSONS"], [me.stats.runs, "RUNS"]].map(([v, l]) => `<div class="profile-stat"><span>${l}</span><strong>${v}</strong></div>`).join("");
  $("rack").innerHTML = [0, 1, 2].map(i => { const b = BADGES.find(x => x.id === me.showcase[i]); return b ? `<button class="rack-slot filled" data-unequip="${b.id}" title="${esc(b.name)} (click to remove)" type="button">${b.icon}<small>${esc(b.name)}</small></button>` : `<div class="rack-slot"><small>Empty slot</small></div>`; }).join("");
  $("badgeGrid").innerHTML = BADGES.map(b => `<div class="badge-card ${earned(b.id) ? "" : "dim"}"><span class="bi">${earned(b.id) ? b.icon : "🔒"}</span><div><strong>${esc(b.name)}</strong><p>${esc(b.desc)}</p>${earned(b.id) ? `<button class="secondary-button" data-equipb="${b.id}" type="button">${me.showcase.includes(b.id) ? "Equipped" : "Equip"}</button>` : ""}</div></div>`).join("");
}
function equipBadge(id) { if (me.showcase.includes(id)) return; if (me.showcase.length >= 3) return toast("Rack is full. Remove a badge first."); me.showcase.push(id); save(); renderProfile(); }
function initProfile() {
  $("saveBio").onclick = () => { me.bio = $("bioInput").value.trim().slice(0, 160); save(); renderProfile(); toast("Bio saved."); };
  $("avatarInput").addEventListener("change", e => { // resize to a 96px square so it fits in localStorage
    const f = e.target.files[0]; if (!f) return; const img = new Image(), r = new FileReader();
    r.onload = () => { img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 96; const s = Math.min(img.width, img.height); c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 96, 96); me.avatarImg = c.toDataURL("image/jpeg", .8); save(); refreshChrome(); renderProfile(); }; img.src = r.result; };
    r.readAsDataURL(f);
  });
}

function studentRecord(email) { 
  studentRecordBase(email); const s = data.users[email]; if (!s) return;
  const bs = Object.keys(s.badges || {}).map(id => BADGES.find(b => b.id === id)).filter(Boolean);
  $("modalContent").insertAdjacentHTML("beforeend", `<div class="profile-section"><h3>Badges earned</h3><p>${bs.map(b => `<span class="status-pill">${b.icon} ${esc(b.name)}</span>`).join(" ") || "<span class='muted small'>None yet</span>"}</p></div>
  <form class="review-form" id="starForm"><label class="field"><span>ADJUST STARS (negative number deducts)</span><input id="sfAmt" type="number" min="-100" max="100" required></label>
  <label class="field"><span>NOTE FOR THE RECORD</span><input id="sfNote" maxlength="80" placeholder="e.g. Great participation"></label><button class="primary-button" type="submit">Apply</button></form>`);
  $("starForm").addEventListener("submit", e => {
    e.preventDefault(); const n = Math.round(+$("sfAmt").value) || 0; if (!n) return;
    s.stars = Math.max(0, s.stars + n); log(s, `Teacher adjusted stars ${n > 0 ? "+" : ""}${n}${$("sfNote").value.trim() ? ": " + $("sfNote").value.trim() : ""}`);
    save(); studentRecord(email); renderStudents(); toast("Stars updated.");
  });
}
function addStudentForm() {
  const secs = [...new Set(students().map(x => x.section))];
  showModal(`<div class="modal-kicker">NEW ACCOUNT</div><h2 class="modal-title">Add a student</h2>
  <form id="addForm" class="review-form" style="border:0;padding:0">
  <label class="field wide"><span>FULL NAME</span><input id="aName" required maxlength="60"></label>
  <label class="field wide"><span>EMAIL</span><input id="aEmail" type="email" required></label>
  <label class="field wide"><span>STUDENT ID</span><input id="aId" required maxlength="20" placeholder="2026-0005"></label>
  <label class="field wide"><span>SECTION</span><input id="aSec" list="secList" required maxlength="20" placeholder="10-Newton"><datalist id="secList">${secs.map(x => `<option value="${esc(x)}">`).join("")}</datalist></label>
  <label class="field wide"><span>TEMPORARY PASSWORD (6+ characters)</span><input id="aPass" minlength="6" required value="student123"></label>
  <p class="form-error" id="aErr"></p><button class="primary-button" type="submit">Create account</button></form>`);
  $("addForm").addEventListener("submit", e => {
    e.preventDefault(); const email = $("aEmail").value.trim().toLowerCase(), id = $("aId").value.trim();
    if (data.users[email]) return $("aErr").textContent = "That email already has an account.";
    if (students().some(x => x.id.toLowerCase() === id.toLowerCase())) return $("aErr").textContent = "That student ID is already used.";
    const u = newUser(email, $("aName").value.trim(), id, $("aSec").value.trim(), "student", $("aPass").value); ensure(u); data.users[email] = u;
    log(u, "Account created by teacher"); save(); closeModal(); renderStudents(); toast(`${u.name} was added.`);
  });
}
function resetStudentPassword(email) {
  const s = data.users[email]; if (!s) return;
  showModal(`<div class="modal-kicker">RESET PASSWORD</div><h2 class="modal-title">${esc(s.name)}</h2><form id="pwForm" class="review-form" style="border:0;padding:0">
  <label class="field wide"><span>NEW TEMPORARY PASSWORD (6+ characters)</span><input id="tpPass" minlength="6" required value="student123"></label><button class="primary-button" type="submit">Save password</button></form>`);
  $("pwForm").addEventListener("submit", e => { e.preventDefault(); s.password = $("tpPass").value; log(s, "Password reset by teacher"); save(); closeModal(); toast("Password reset."); });
}
function removeStudent(email) {
  const s = data.users[email]; if (!s) return;
  showModal(`<div class="modal-kicker">REMOVE ACCOUNT</div><h2 class="modal-title">Remove ${esc(s.name)}?</h2><p class="lesson-copy">This deletes the account, progress and submissions. Login history is kept for your records. This can't be undone.</p>
  <div class="modal-actions"><button class="secondary-button" id="noDel" type="button">Cancel</button><button class="primary-button" id="yesDel" type="button">Remove student</button></div>`);
  $("noDel").onclick = closeModal;
  $("yesDel").onclick = () => { delete data.users[email]; data.submissions = data.submissions.filter(x => x.email !== email); save(); closeModal(); renderStudents(); toast("Student removed."); };
}

addEventListener("storage", e => {
  if (e.key !== KEY || !e.newValue) return;
  data = JSON.parse(e.newValue); if (!me) return; 
  const before = me.stars;
  const fresh = data.users[me.email];
  if (!fresh) { closeModal(); me = session = null; applyPrefs(null); $("loginOverlay").classList.remove("hidden"); toast("Your account was removed by an administrator."); return; }
  me = fresh; ensure(me); applyPrefs(me); session = data.logins.find(l => l.email === me.email && l.in === session?.in) || session;
  if (me.role === "student" && me.stars > before) toast(`★ +${me.stars - before} stars added to your account`);
  refreshChrome(); if (!$("moduleModal").classList.contains("hidden")) return; // never interrupt an open dialog
  ({dashboard: paintDashboard, modules: paintDashboard, students: renderStudents, submissions: renderSubs, history: renderHistory, shop: renderShop, profile: renderProfile, lab: () => renderLab(true)})[curView]?.();
});

function hoverHTML(u) {
  const rack = (u.showcase || []).map(id => BADGES.find(b => b.id === id)).filter(Boolean), n = Object.keys(u.badges || {}).length;
  const av = u.avatarImg ? `style="background-image:url(${u.avatarImg})"` : "";
  return `<div class="hc-banner"></div><span class="avatar hc-avatar" ${av}>${u.avatarImg ? "" : esc(u.name[0])}</span>
  <div class="hc-body"><strong>${esc(u.name)}</strong><span class="muted small">${u.role === "admin" ? "Teacher / Admin" : `#${esc(u.id)} · ${esc(u.section)}`}</span>
  ${u.bio ? `<p>${esc(u.bio)}</p>` : ""}
  ${u.role === "student" ? `<h4>BADGES · ${n}/${BADGES.length}</h4><div class="hc-badges">${rack.length ? rack.map(b => `<span class="status-pill">${b.icon} ${esc(b.name)}</span>`).join("") : "<em class='muted small'>No badges equipped</em>"}</div>` : ""}</div>`;
}
function showHover(el) {
  const u = data.users[el.dataset.hover]; if (!u) return;
  const c = $("hoverCard"); c.innerHTML = hoverHTML(u); c.classList.remove("hidden");
  const r = el.getBoundingClientRect(), w = c.offsetWidth, h = c.offsetHeight;
  c.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
  c.style.top = (r.bottom + h + 12 > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + "px";
}
const hideHover = () => $("hoverCard").classList.add("hidden");
document.addEventListener("mouseover", e => { const t = e.target.closest("[data-hover]"); if (t) showHover(t); });
document.addEventListener("mouseout", e => { if (e.target.closest("[data-hover]")) hideHover(); });
document.addEventListener("focusin", e => { const t = e.target.closest?.("[data-hover]"); if (t) showHover(t); });
document.addEventListener("focusout", hideHover);
document.addEventListener("click", e => { const t = e.target.closest("[data-hover]"); t ? showHover(t) : hideHover(); }); // tap support on touch screens
addEventListener("scroll", hideHover, {passive: true});

initLab(); initProfile();
applyPrefs(null); chooseRole("student");