import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence, onAuthStateChanged, signOut, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, doc, deleteDoc, updateDoc, writeBatch, serverTimestamp, limit } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDUbd7HtCj-nN4nt-bjTWtqGZlkK1Go8FA",
  authDomain: "climber-5e2a7.firebaseapp.com",
  projectId: "climber-5e2a7",
  storageBucket: "climber-5e2a7.firebasestorage.app",
  messagingSenderId: "629759171677",
  appId: "1:629759171677:web:86c71ab7f826c8d43fc1b4",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const shanghaiGyms = [
  "1778（多个场馆）",
  "5+Rock（多个场馆）",
  "Benchmark",
  "Beta",
  "Bloc",
  "DR CLIMB",
  "Dome（多个场馆）",
  "Dyno park",
  "GOAT",
  "High Five",
  "LAPUTA",
  "Le Mont",
  "NO MOSS",
  "Pongo",
  "Roc811",
  "Rock",
  "SIZER",
  "Stoneheaven",
  "TA山攀岩",
  "Vmone",
  "Wallhoo",
  "优石攀岩",
  "克莱攀岩公园",
  "叶岩",
  "向上",
  "啸岩馆（多个场馆）",
  "攀研学院（AOB）",
  "新世界天宇攀登",
  "无界",
  "星岩",
  "晨道",
  "极壁风暴（多个场馆）",
  "此山",
  "登拓攀岩",
  "粉抱",
  "红攀",
  "迪卡侬",
  "香蕉攀岩",
  "魔岩攀登",
  "嘿抱攀岩",
  "大岩悦动",
  "小树攀岩馆",
  "尽峰（多个场馆）",
  "岩心",
  "岩时",
  "岩次方",
  "岩界",
  "岩舞（多个场馆）",
  "岩风",
  "攀岩主义",
  "攀岩工厂",
  "攀王",
];

const gymAliasMap = {
  "尽峰（多个场馆）": "jin jinfeng jf",
  "岩舞（多个场馆）": "yanwu yw",
  "魔岩攀登": "moyan my",
  "攀岩主义": "panyanzhuyi pyzy",
  "啸岩馆（多个场馆）": "xiaoyanguan xyg",
  "极壁风暴（多个场馆）": "jibifengbao jbfb",
  "攀岩工厂": "panyangongchang pygc",
  "攀王": "panwang pw",
  "无界": "wujie wj",
  "优石攀岩": "youshi yspy",
};
const gymBranches = {
  "尽峰（多个场馆）": [
    { name: "嘉定馆", area: "嘉定", address: "白银路288弄莘潮国际家居东门外街1楼", source: "https://map.gaode.com/place/B0HDJUVLEX" },
    { name: "189馆", area: "普陀", address: "长寿路189弄（189弄购物中心）", source: "https://view.inews.qq.com/k/20240512A07CS100?web_channel=wap&openApp=false&no-redirect=1" },
    { name: "罗锦路店", area: "闵行", address: "罗锦路218号1号门5号楼（麦腾未来城）", source: "http://j.map.baidu.com/YgkRZ" },
  ],
  "岩舞（多个场馆）": [
    { name: "梅奔旗舰店", area: "浦东", address: "世博大道1200号梅赛德斯-奔驰文化中心B1", source: "https://gs.ctrip.com/html5/you/sight/shanghai2/3984913.html" },
    { name: "黄浦滨江店", area: "黄浦", address: "半淞园路376号越界世博园B4-1楼", source: "http://sh.bendibao.com/news/202088/228421.shtm" },
    { name: "临港万达店", area: "浦东", address: "临港万达广场1层", source: "https://huodong.com/venue/detail/eyuK1" },
  ],
  "极壁风暴（多个场馆）": [
    { name: "浦东店", area: "浦东", address: "杨高南路729号1幢101室", source: "https://huodong.com/venue/detail/eyuK0" },
    { name: "百联西郊店", area: "长宁", address: "仙霞西路88号（百联西郊）", source: "https://www.douyin.com/user/MS4wLjABAAAAGspNaoW9MlojIsBa03PKgPLzJwVb7vmoBFCTp-ii4Q_RzMb9ZplResJ_biiLOGmZ" },
  ],
  "啸岩馆（多个场馆）": [
    { name: "虹口店", area: "虹口", address: "花园路128号运动LOFT创意园区", source: "https://www.shhk.gov.cn/xwzx/002008/002008040/20241005/cc24b9df-c257-4acd-b5a6-b90a1612d762.html" },
    { name: "嘉亭荟店", area: "嘉定", address: "墨玉南路1055号嘉亭荟F1", source: "https://huodong.com/venue/detail/eyuKN" },
  ],
  "Dome（多个场馆）": [
    { name: "徐汇万科店", area: "徐汇", address: "沪闵路9191号L2-16", source: "http://map.baidu.com/place/shanghai_2467/9/23" },
    { name: "定西路店", area: "长宁", address: "定西路727号4号楼4B", source: "https://hk.trip.com/travel-guide/attraction/shanghai/city-123861296/" },
  ],
};
const boulderGrades = ["VB", "V0", "V1", "V2", "V3", "V4", "V5", "V6", "V7", "V8", "V9", "V10", "V11+"];
const sportGrades = (() => {
  const base = [];
  const nums = ["5.6", "5.7", "5.8", "5.9", "5.10", "5.11", "5.12", "5.13", "5.14", "5.15"];
  nums.forEach((n) => (n.includes("5.10") || n.includes("5.11") || n.includes("5.12") || n.includes("5.13") || n.includes("5.14") || n.includes("5.15") ? ["a", "b", "c"].forEach((s) => base.push(`${n}${s}`)) : base.push(n)));
  return base;
})();
const statuses = ["flash", "redpoint", "send", "attempt", "repeat"];
const statusLabel = { flash: "Flash", redpoint: "Redpoint", send: "Send", attempt: "Attempt", repeat: "Repeat" };

const $ = (id) => document.getElementById(id);
const authView = $("authView"), mainView = $("mainView"), toast = $("toast"), offlineBanner = $("offlineBanner");
const authForm = $("authForm"), loginBtn = $("loginBtn"), registerBtn = $("registerBtn"), logoutBtn = $("logoutBtn"), rememberToggle = $("rememberToggle"), authWarning = $("authWarning");
const healthPanel = $("healthPanel"), healthList = $("healthList"), rerunCheckBtn = $("rerunCheckBtn");
const climbList = $("climbList"), refreshBtn = $("refreshBtn"), startSessionFab = $("startSessionFab");
const sessionModal = $("sessionModal"), sessionSheetGrabber = $("sessionSheetGrabber"), cancelSessionBtn = $("cancelSessionBtn"), finishSessionBtn = $("finishSessionBtn");
const sessionDateInput = $("sessionDateInput"), sessionGymInput = $("sessionGymInput"), sessionRouteList = $("sessionRouteList"), addRouteBtn = $("addRouteBtn");
const routeEditorModal = $("routeEditorModal"), routeEditorTitle = $("routeEditorTitle"), closeRouteEditorBtn = $("closeRouteEditorBtn"), routeEditorForm = $("routeEditorForm"), saveRouteBtn = $("saveRouteBtn");
const gradeGrid = $("gradeGrid"), statusCards = $("statusCards"), gymQuickList = $("gymQuickList"), gymFilterChips = $("gymFilterChips");
const statusFilterChips = $("statusFilterChips"), gymFilterToggleBtn = $("gymFilterToggleBtn");
const routeInput = $("routeInput"), attemptsInput = $("attemptsInput"), betaInput = $("betaInput"), noteInput = $("noteInput"), betaWrap = $("betaWrap");
const minusAttemptBtn = $("minusAttemptBtn"), plusAttemptBtn = $("plusAttemptBtn");
const actionSheet = $("actionSheet"), confirmDeleteBtn = $("confirmDeleteBtn"), cancelDeleteBtn = $("cancelDeleteBtn");
const privacyModal = $("privacyModal"), privacyBtn = $("privacyBtn"), closePrivacyBtn = $("closePrivacyBtn");
const gymPickerModal = $("gymPickerModal"), openGymPickerBtn = $("openGymPickerBtn"), closeGymPickerBtn = $("closeGymPickerBtn"), gymPickerSearch = $("gymPickerSearch"), gymPickerList = $("gymPickerList");
const branchPickerModal = $("branchPickerModal"), closeBranchPickerBtn = $("closeBranchPickerBtn"), branchPickerTitle = $("branchPickerTitle"), branchPickerList = $("branchPickerList");
const discardSessionSheet = $("discardSessionSheet"), confirmDiscardSessionBtn = $("confirmDiscardSessionBtn"), keepSessionBtn = $("keepSessionBtn");
const pageTitle = $("pageTitle"), pageSubtitle = $("pageSubtitle"), pages = [...document.querySelectorAll(".page")], tabItems = [...document.querySelectorAll(".tab-item")];
const monthCalendarGrid = $("monthCalendarGrid"), monthTitle = $("monthTitle"), prevMonthBtn = $("prevMonthBtn"), nextMonthBtn = $("nextMonthBtn");
const yearOverview = $("yearOverview"), toggleYearViewBtn = $("toggleYearViewBtn"), difficultyLegend = $("difficultyLegend");
const dashboardCards = $("dashboardCards"), gradeBars = $("gradeBars"), distTypeSegment = $("distTypeSegment");
const manualSyncBtn = $("manualSyncBtn"), lastSyncText = $("lastSyncText"), syncBtn = $("syncBtn");
const dayDetailSheet = $("dayDetailSheet"), dayDetailTitle = $("dayDetailTitle"), dayDetailGym = $("dayDetailGym"), dayDetailCount = $("dayDetailCount"), dayDetailTopGrade = $("dayDetailTopGrade"), dayDetailDistribution = $("dayDetailDistribution"), viewDayDetailsBtn = $("viewDayDetailsBtn");

const state = {
  climbs: [],
  gymList: [...shanghaiGyms, ...(JSON.parse(localStorage.getItem("customGyms") || "[]"))],
  filterGym: "全部",
  statusFilter: "",
  gymSearch: "",
  gymPickerSearch: "",
  pendingBranchGym: "",
  selectedType: "boulder",
  selectedGrade: "V0",
  selectedStatus: "attempt",
  calendarMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  calendarYearMode: false,
  filterDate: "",
  selectedDayDetailDate: "",
  deleteId: "",
  editingClimbId: "",
  editingRouteIndex: -1,
  sessionRoutes: [],
  lastGym: localStorage.getItem("lastGym") || "",
  persistedEditMeta: null,
  distType: "boulder",
};
sessionDateInput.value = new Date().toISOString().slice(0, 10);
sessionGymInput.value = state.lastGym;

let toastTimer = 0;
function showToast(message) { toast.textContent = message; toast.classList.remove("hidden"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200); }
function mapAuthError(code = "") {
  const table = {
    "auth/invalid-api-key": "Firebase 配置错误：API Key 无效",
    "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "Firebase 配置错误：API Key 无效（请检查是否粘贴了正确 Web 配置）",
    "auth/app-not-authorized": "当前域名未加入 Firebase 授权域名",
    "auth/operation-not-allowed": "请在 Firebase 开启邮箱密码登录",
    "auth/invalid-email": "邮箱格式不正确",
    "auth/user-not-found": "账号不存在",
    "auth/wrong-password": "密码错误",
    "auth/invalid-credential": "邮箱或密码错误",
    "auth/email-already-in-use": "该邮箱已被注册",
    "auth/network-request-failed": "网络异常，请检查网络后重试",
    "auth/too-many-requests": "请求过多，请稍后重试",
  };
  return table[code] || `认证失败：${code || "未知错误"}`;
}
function isFirebaseConfigured() {
  return !Object.values(firebaseConfig).some((v) => typeof v === "string" && v.includes("YOUR_"));
}
function renderHealthItems(items) {
  healthList.innerHTML = items
    .map((item) => `<li>${item.ok ? "✅" : "❌"} ${escapeHtml(item.label)}${item.detail ? `：${escapeHtml(item.detail)}` : ""}</li>`)
    .join("");
}
async function runStartupChecks() {
  const checks = [];
  checks.push({ ok: isFirebaseConfigured(), label: "Firebase 配置", detail: isFirebaseConfigured() ? "已填写" : "仍是占位符" });
  checks.push({ ok: navigator.onLine, label: "网络连接", detail: navigator.onLine ? "在线" : "离线" });

  if (isFirebaseConfigured() && navigator.onLine) {
    try {
      await fetchSignInMethodsForEmail(auth, "healthcheck@example.com");
      checks.push({ ok: true, label: "Authentication", detail: "可连接" });
    } catch (error) {
      checks.push({ ok: false, label: "Authentication", detail: mapAuthError(error.code) });
    }
    try {
      // Use a normal collection name; "__*__" names are reserved in Firestore.
      await getDocs(query(collection(db, "healthcheck_probe"), limit(1)));
      checks.push({ ok: true, label: "Firestore", detail: "可连接" });
    } catch (error) {
      if (error.code === "permission-denied") {
        checks.push({ ok: true, label: "Firestore", detail: "可连接（规则拒绝匿名读取）" });
      } else {
        checks.push({ ok: false, label: "Firestore", detail: error.code || "连接失败" });
      }
    }
  } else {
    checks.push({ ok: false, label: "Authentication", detail: "等待配置或网络恢复" });
    checks.push({ ok: false, label: "Firestore", detail: "等待配置或网络恢复" });
  }

  healthPanel.classList.remove("hidden");
  renderHealthItems(checks);
}
function setAuthBusy(isBusy, mode) {
  loginBtn.disabled = isBusy;
  registerBtn.disabled = isBusy;
  rememberToggle.disabled = isBusy;
  loginBtn.textContent = isBusy && mode === "login" ? "登录中..." : "登录";
  registerBtn.textContent = isBusy && mode === "register" ? "注册中..." : "注册";
}
function vibrate(ms = 12) { if (navigator.vibrate) navigator.vibrate(ms); }
function escapeHtml(t = "") { return t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }
function isEmailValid(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function toRelativeDate(dateStr) { const now = new Date(); const cur = new Date(dateStr); const one = 24 * 60 * 60 * 1000; const d = Math.floor((new Date(now.toDateString()) - new Date(cur.toDateString())) / one); if (d === 0) return "今天"; if (d === 1) return "昨天"; return dateStr; }
function parseVGrade(value = "") {
  const v = value.toUpperCase();
  if (v.startsWith("VB")) return -1;
  const m = v.match(/V(\d+)/);
  return m ? Number(m[1]) : null;
}
function parseYdsGrade(value = "") {
  const m = value.toLowerCase().match(/5\.(\d{1,2})/);
  return m ? Number(m[1]) : null;
}
function getGradeTierClass(climbType, gradeValue) {
  if (climbType === "sport") {
    const y = parseYdsGrade(gradeValue);
    if (y === null) return "grade-tier-3";
    if (y <= 9) return "grade-tier-1";
    if (y <= 11) return "grade-tier-3";
    return "grade-tier-5";
  }
  const v = parseVGrade(gradeValue);
  if (v === null) return "grade-tier-3";
  if (v <= 1) return "grade-tier-1";
  if (v <= 3) return "grade-tier-2";
  if (v <= 5) return "grade-tier-3";
  if (v <= 7) return "grade-tier-4";
  if (v <= 9) return "grade-tier-5";
  return "grade-tier-6";
}
function isMultiBranchGym(name) { return name.includes("多个场馆"); }
function gymDisplayName(name) { return name.replace("（多个场馆）", ""); }
function resolveGymBranchKey(name) {
  if (gymBranches[name]) return name;
  const withTag = `${gymDisplayName(name)}（多个场馆）`;
  if (gymBranches[withTag]) return withTag;
  return "";
}
function gymSearchKey(name) {
  const compact = name.toLowerCase().replace(/[（()）\s]/g, "");
  return `${compact} ${(gymAliasMap[name] || "").toLowerCase()}`;
}
function sortGymNames(list) {
  return [...new Set(list)].sort((a, b) => a.localeCompare(b, "zh-Hans-CN", { sensitivity: "base", numeric: true }));
}
function matchesGymQuery(name, queryText) {
  if (!queryText) return true;
  const q = queryText.toLowerCase().trim();
  return gymSearchKey(name).includes(q);
}
function getGradeScore(item) {
  if (item.climbType === "sport") {
    const y = parseYdsGrade(item.gradeValue);
    if (y === null) return 0;
    if (y <= 9) return 2;
    if (y <= 11) return 4;
    if (y <= 13) return 7;
    return 9;
  }
  const v = parseVGrade(item.gradeValue);
  if (v === null) return 0;
  if (v <= 1) return 1;
  if (v <= 3) return 3;
  if (v <= 5) return 5;
  if (v <= 7) return 7;
  return 9;
}
function getDayDifficultyClass(items) {
  const top = Math.max(...items.map((x) => getGradeScore(x)), 0);
  if (top <= 1) return "day-lv1";
  if (top <= 3) return "day-lv2";
  if (top <= 5) return "day-lv3";
  if (top <= 7) return "day-lv4";
  return "day-lv5";
}
function formatMonthTitle(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}
function getWeekdayName(dateStr) {
  const names = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  return names[new Date(dateStr).getDay()];
}
function groupClimbsByDate(items) {
  const map = new Map();
  items.forEach((c) => {
    const arr = map.get(c.date) || [];
    arr.push(c);
    map.set(c.date, arr);
  });
  return map;
}

function setActiveTab(id) {
  pages.forEach((p) => p.classList.toggle("active", p.id === id));
  tabItems.forEach((t) => t.classList.toggle("active", t.dataset.tab === id));
  const map = { recordsPage: ["记录", "本月攀爬概览"], calendarPage: ["日历", "年度热力图"], profilePage: ["我的", "统计与同步"] };
  pageTitle.textContent = map[id][0];
  pageSubtitle.textContent = map[id][1];
  syncBtn.classList.toggle("hidden", id !== "profilePage");
}

function renderGymQuickList() {
  const allGyms = sortGymNames(state.gymList).filter((g) => matchesGymQuery(g, state.gymSearch));
  const topSuggestions = allGyms.slice(0, 8);
  gymQuickList.innerHTML = [...topSuggestions, "其他"]
    .map((g) => {
      if (g === "其他") return `<button type="button" class="chip" data-gym="${g}">${g}</button>`;
      const multiTag = isMultiBranchGym(g) ? " ↗ 多店" : "";
      return `<button type="button" class="chip" data-gym="${escapeHtml(g)}">${escapeHtml(gymDisplayName(g))}${multiTag}</button>`;
    })
    .join("");
}
function renderGymPickerList() {
  const gyms = sortGymNames(state.gymList).filter((g) => matchesGymQuery(g, state.gymPickerSearch));
  if (!gyms.length) {
    gymPickerList.innerHTML = "<p class='item-sub'>未找到匹配岩馆，可直接在输入框填写自定义名称。</p>";
    return;
  }
  gymPickerList.innerHTML = gyms
    .map((g) => {
      const tag = isMultiBranchGym(g) ? "<span class='sub'>多家分店</span>" : "";
      return `<button type="button" class="gym-picker-item" data-gym="${escapeHtml(g)}">${escapeHtml(gymDisplayName(g))}${tag}</button>`;
    })
    .join("");
}
function openGymPicker() {
  state.gymPickerSearch = state.gymSearch;
  gymPickerSearch.value = state.gymPickerSearch;
  renderGymPickerList();
  gymPickerModal.classList.remove("hidden");
}
function closeGymPicker() {
  gymPickerModal.classList.add("hidden");
}
function openBranchPicker(rawGymName) {
  const key = resolveGymBranchKey(rawGymName);
  const branches = gymBranches[key] || [];
  if (!branches.length) {
    showToast("该岩馆分店信息补充中");
    return;
  }
  state.pendingBranchGym = key;
  branchPickerTitle.textContent = `${gymDisplayName(key)} · 选择分店`;
  branchPickerList.innerHTML = branches
    .map(
      (b, idx) =>
        `<button type="button" class="gym-picker-item branch-item" data-idx="${idx}">${escapeHtml(b.name)}<span class="sub">${escapeHtml(
          `${b.area} · ${b.address}`
        )}</span></button>`
    )
    .join("");
  branchPickerModal.classList.remove("hidden");
}
function closeBranchPicker() {
  branchPickerModal.classList.add("hidden");
  state.pendingBranchGym = "";
}
function renderGymFilters() {
  const arr = ["全部", ...new Set(state.climbs.map((c) => c.gym))].slice(0, 20);
  gymFilterChips.innerHTML = arr.map((g) => `<button type="button" class="chip ${g === state.filterGym ? "active" : ""}" data-gym="${escapeHtml(g)}">${escapeHtml(g)}</button>`).join("");
}
function renderStatusFilterPills() {
  const defs = [
    { id: "", label: "全部" },
    { id: "flash", label: "Flash" },
    { id: "redpoint", label: "Redpoint" },
    { id: "send", label: "Send" },
    { id: "attempt", label: "Attempt" },
    { id: "repeat", label: "Repeat" },
  ];
  statusFilterChips.innerHTML = defs
    .map((x) => `<button type="button" class="chip ${state.statusFilter === x.id ? `active status-${x.id || "all"}` : ""}" data-status="${x.id}">${x.label}</button>`)
    .join("");
}
function renderGradeGrid() {
  const source = state.selectedType === "boulder" ? boulderGrades : sportGrades;
  gradeGrid.innerHTML = source.map((g) => `<button type="button" class="grade-btn ${g === state.selectedGrade ? "active" : ""}" data-grade="${g}">${g}</button>`).join("");
}
function renderStatusCards() {
  statusCards.innerHTML = statuses.map((s) => `<button type="button" class="status-card status-${s} ${s === state.selectedStatus ? "active" : ""}" data-status="${s}">${statusLabel[s]}</button>`).join("");
}
function syncStatusRules() {
  const lock = state.selectedStatus === "flash";
  attemptsInput.value = lock ? "1" : attemptsInput.value || "1";
  minusAttemptBtn.disabled = lock;
  plusAttemptBtn.disabled = lock;
  betaWrap.classList.toggle("hidden", !["redpoint", "repeat"].includes(state.selectedStatus));
}
function resetRouteEditorForCreate() {
  state.editingClimbId = "";
  state.editingRouteIndex = -1;
  state.persistedEditMeta = null;
  routeEditorTitle.textContent = "添加线路";
  saveRouteBtn.textContent = "添加";
  routeInput.value = "";
  noteInput.value = "";
  betaInput.value = "";
  attemptsInput.value = "1";
  state.selectedType = "boulder";
  state.selectedGrade = "V0";
  state.selectedStatus = "attempt";
  document.querySelectorAll("#climbTypeSegment button").forEach((b) => b.classList.toggle("active", b.dataset.type === "boulder"));
  renderGradeGrid();
  renderStatusCards();
  syncStatusRules();
}
function openPersistedEditModal(climbId) {
  const record = state.climbs.find((c) => c.id === climbId);
  if (!record) return;
  state.editingClimbId = climbId;
  state.persistedEditMeta = { date: record.date, gym: record.gym };
  state.editingRouteIndex = -1;
  routeEditorTitle.textContent = "编辑记录";
  saveRouteBtn.textContent = "保存修改";
  routeInput.value = record.routeName || "";
  noteInput.value = record.note || "";
  betaInput.value = record.beta || "";
  attemptsInput.value = String(record.attempts || 1);
  state.selectedType = record.climbType || "boulder";
  state.selectedGrade = record.gradeValue || (state.selectedType === "boulder" ? "V0" : "5.10a");
  state.selectedStatus = record.status || "attempt";
  document.querySelectorAll("#climbTypeSegment button").forEach((b) => b.classList.toggle("active", b.dataset.type === state.selectedType));
  renderGradeGrid();
  renderStatusCards();
  syncStatusRules();
  routeEditorModal.classList.remove("hidden");
}
function renderSessionRouteList() {
  if (!state.sessionRoutes.length) {
    sessionRouteList.innerHTML = "<div class='session-empty'>还没有添加线路</div>";
    return;
  }
  sessionRouteList.innerHTML = state.sessionRoutes
    .map(
      (r, idx) => `<article class="session-route-item">
      <div class="session-route-head">
        <strong>${escapeHtml(r.gradeValue)}</strong>
        <div class="item-actions">
          <button type="button" class="mini-btn edit-temp-route" data-idx="${idx}">编辑</button>
          <button type="button" class="mini-btn delete-temp-route" data-idx="${idx}">删除</button>
        </div>
      </div>
      <p class="item-sub">${statusLabel[r.status]} · 尝试 ${r.attempts} 次 ${r.routeName ? `· ${escapeHtml(r.routeName)}` : ""}</p>
      ${r.beta ? `<p class="item-sub">Beta: ${escapeHtml(r.beta.slice(0, 50))}</p>` : ""}
    </article>`
    )
    .join("");
}
function openSessionModal() { sessionModal.classList.remove("hidden"); }
function closeSessionModal() { sessionModal.classList.add("hidden"); }
function openRouteEditor() { routeEditorModal.classList.remove("hidden"); }
function closeRouteEditor() { routeEditorModal.classList.add("hidden"); }
function startNewSession() {
  state.sessionRoutes = [];
  state.editingRouteIndex = -1;
  state.editingClimbId = "";
  state.persistedEditMeta = null;
  sessionDateInput.value = new Date().toISOString().slice(0, 10);
  sessionGymInput.value = state.lastGym;
  state.gymSearch = sessionGymInput.value.trim();
  resetRouteEditorForCreate();
  renderGymQuickList();
  renderSessionRouteList();
  openSessionModal();
}

function payloadFromForm() {
  const baseDate = state.persistedEditMeta?.date || sessionDateInput.value;
  const baseGym = state.persistedEditMeta?.gym || sessionGymInput.value.trim();
  return {
    date: baseDate,
    gym: baseGym,
    routeName: routeInput.value.trim(),
    climbType: state.selectedType,
    gradeSystem: state.selectedType === "boulder" ? "V" : "YDS",
    gradeValue: state.selectedGrade,
    status: state.selectedStatus,
    attempts: Number(attemptsInput.value),
    beta: betaInput.value.trim(),
    note: noteInput.value.trim(),
  };
}
function validatePayload(p) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) return "日期格式不正确";
  if (!p.gym) return "请填写岩馆";
  if (!statuses.includes(p.status)) return "状态错误";
  if (!Number.isInteger(p.attempts) || p.attempts < 1) return "尝试次数错误";
  return "";
}

function bindSwipeDelete() {
  [...document.querySelectorAll(".swipe-wrap")].forEach((wrap) => {
    const card = wrap.querySelector(".climb-item");
    let sx = 0;
    card.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; });
    card.addEventListener("touchmove", (e) => {
      const dx = e.touches[0].clientX - sx;
      if (dx < -10) card.style.transform = `translateX(${Math.max(dx, -86)}px)`;
      if (dx > 0) card.style.transform = "translateX(0)";
    });
    card.addEventListener("touchend", () => {
      const moved = Number((card.style.transform.match(/-?\d+/) || [0])[0]);
      card.style.transform = moved < -50 ? "translateX(-86px)" : "translateX(0)";
    });
  });
}

function renderClimbList() {
  let list = state.filterGym === "全部" ? state.climbs : state.climbs.filter((c) => c.gym === state.filterGym);
  if (state.statusFilter) {
    list = list.filter((c) => c.status === state.statusFilter);
  }
  if (state.filterDate) {
    list = list.filter((c) => c.date === state.filterDate);
  }
  if (!list.length) {
    climbList.innerHTML = `
      <li class="section-card empty-records">
        <div class="empty-illustration">⛰️</div>
        <p class="empty-title">还没有攀爬记录</p>
        <p class="item-sub">点击下方岩点，开始你的第一次记录</p>
        <p class="empty-arrow">↘</p>
      </li>`;
    return;
  }
  climbList.innerHTML = list.map((c) => `
    <li class="swipe-wrap">
      <div class="delete-track"><button class="btn danger-fill ask-delete" data-id="${c.id}">删除</button></div>
      <article class="climb-item status-${c.status} open-record" data-id="${c.id}">
        <p class="item-title">${toRelativeDate(c.date)} · ${escapeHtml(c.gym)} ${c.routeName ? `· ${escapeHtml(c.routeName)}` : ""}</p>
        <p class="item-sub">${escapeHtml(c.date)} · ${c.climbType === "boulder" ? "抱石" : "运动攀"}</p>
        <span class="pill grade">${escapeHtml(c.gradeValue)}</span>
        <span class="pill ${c.status}">${statusLabel[c.status]}</span>
        <span class="attempt-num"># ${c.attempts}</span>
        ${c.beta ? `<p class="item-sub">Beta: ${escapeHtml(c.beta.slice(0, 40))}</p>` : ""}
      </article>
    </li>`).join("");
  bindSwipeDelete();
}

function renderDifficultyLegend() {
  difficultyLegend.innerHTML = `
    <span class="legend-dot day-lv1"></span>低难度
    <span class="legend-dot day-lv3"></span>中难度
    <span class="legend-dot day-lv5"></span>高难度
  `;
}
function renderMonthCalendar() {
  const current = state.calendarMonth;
  monthTitle.textContent = formatMonthTitle(current);
  const monthStart = new Date(current.getFullYear(), current.getMonth(), 1);
  const monthEnd = new Date(current.getFullYear(), current.getMonth() + 1, 0);
  const startWeekday = monthStart.getDay();
  const totalCells = Math.ceil((startWeekday + monthEnd.getDate()) / 7) * 7;
  const dayMap = groupClimbsByDate(
    state.climbs.filter((c) => c.date.startsWith(`${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, "0")}`))
  );

  let html = `<div class="calendar-weekdays">${["日", "一", "二", "三", "四", "五", "六"]
    .map((x) => `<span>${x}</span>`)
    .join("")}</div><div class="calendar-days">`;
  for (let i = 0; i < totalCells; i += 1) {
    const dayNum = i - startWeekday + 1;
    if (dayNum < 1 || dayNum > monthEnd.getDate()) {
      html += `<div class="day-cell muted"></div>`;
      continue;
    }
    const ds = `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
    const items = dayMap.get(ds) || [];
    const hasData = items.length > 0;
    const multi = items.length > 1 ? "multi" : "";
    const today = ds === new Date().toISOString().slice(0, 10) ? "today" : "";
    const level = hasData ? getDayDifficultyClass(items) : "";
    const clickable = hasData ? "has-data" : "";
    html += `<button class="day-cell ${clickable} ${today}" data-date="${ds}" type="button"><span class="day-num ${level} ${multi}">${dayNum}</span></button>`;
  }
  html += "</div>";
  monthCalendarGrid.innerHTML = html;
}
function renderYearOverview() {
  const year = state.calendarMonth.getFullYear();
  const months = [];
  for (let m = 0; m < 12; m += 1) {
    const prefix = `${year}-${String(m + 1).padStart(2, "0")}`;
    const list = state.climbs.filter((c) => c.date.startsWith(prefix));
    const byDate = groupClimbsByDate(list);
    const activeDays = byDate.size;
    const topClass = list.length ? getDayDifficultyClass(list) : "day-empty";
    months.push({ m, activeDays, topClass });
  }
  const maxDays = Math.max(...months.map((x) => x.activeDays), 1);
  yearOverview.innerHTML = `<div class="year-bars">${months
    .map(
      (x) =>
        `<button type="button" class="year-bar-wrap" data-month="${x.m}"><span class="year-bar ${x.topClass}" style="height:${Math.max(
          8,
          Math.round((x.activeDays / maxDays) * 86)
        )}px"></span><small>${x.m + 1}月</small></button>`
    )
    .join("")}</div>`;
}
function renderCalendar() {
  renderDifficultyLegend();
  if (state.calendarYearMode) {
    monthCalendarGrid.classList.add("hidden");
    yearOverview.classList.remove("hidden");
    renderYearOverview();
  } else {
    yearOverview.classList.add("hidden");
    monthCalendarGrid.classList.remove("hidden");
    renderMonthCalendar();
  }
}

function renderDashboard() {
  const total = state.climbs.length;
  const sends = state.climbs.filter((c) => ["flash", "redpoint", "send"].includes(c.status)).length;
  const days = new Set(state.climbs.map((c) => c.date)).size;
  const gymCount = {};
  state.climbs.forEach((c) => { gymCount[c.gym] = (gymCount[c.gym] || 0) + 1; });
  const favGym = Object.entries(gymCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
  const cards = [
    ["累计攀爬次数", total, "总记录"],
    ["完攀次数", sends, "Flash/Redpoint/Send"],
    ["完攀率", total ? `${Math.round((sends / total) * 100)}%` : "0%", "完攀 / 总数"],
    ["攀爬天数", days, "去岩馆天数"],
    ["常去岩馆", favGym, "出现次数最多"],
  ];
  dashboardCards.innerHTML = cards.map((c) => `<article class="section-card dash-card"><h4>${c[0]}</h4><strong>${c[1]}</strong><p>${c[2]}</p></article>`).join("");
  renderGradeBars();
}

function renderGradeBars() {
  const rows = {};
  state.climbs.filter((c) => c.climbType === state.distType).forEach((c) => { rows[c.gradeValue] = (rows[c.gradeValue] || 0) + 1; });
  const sorted = Object.entries(rows).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = sorted[0]?.[1] || 1;
  gradeBars.innerHTML = sorted.length ? sorted.map(([label, val]) => `<div class="bar-row"><span>${escapeHtml(label)}</span><div class="bar-track"><div class="bar-fill" style="width:${(val / max) * 100}%"></div></div></div>`).join("") : "<p class='item-sub'>暂无数据</p>";
}

async function loadClimbs() {
  if (!auth.currentUser) return;
  const q = query(collection(db, "users", auth.currentUser.uid, "climbs"), orderBy("date", "desc"));
  const snap = await getDocs(q);
  state.climbs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderGymFilters(); renderClimbList(); renderCalendar(); renderDashboard();
  lastSyncText.textContent = `最后同步：${new Date().toLocaleString()}`;
}

async function applyPersistenceByToggle() { await setPersistence(auth, rememberToggle.checked ? browserLocalPersistence : browserSessionPersistence); }

authForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isFirebaseConfigured()) return showToast("请先在 app.js 填写 Firebase 配置");
  const email = $("emailInput").value.trim();
  const password = $("passwordInput").value;
  if (!isEmailValid(email) || password.length < 6) return showToast("请检查邮箱或密码格式");
  setAuthBusy(true, "login");
  try {
    await applyPersistenceByToggle();
    await signInWithEmailAndPassword(auth, email, password);
    showToast("登录成功");
  } catch (err) {
    showToast(mapAuthError(err.code));
  } finally {
    setAuthBusy(false, "login");
  }
});
registerBtn.addEventListener("click", async () => {
  if (!isFirebaseConfigured()) return showToast("请先在 app.js 填写 Firebase 配置");
  const email = $("emailInput").value.trim();
  const password = $("passwordInput").value;
  if (!isEmailValid(email) || password.length < 6) return showToast("请检查邮箱或密码格式");
  setAuthBusy(true, "register");
  try {
    await applyPersistenceByToggle();
    await createUserWithEmailAndPassword(auth, email, password);
    showToast("注册成功");
  } catch (err) {
    showToast(mapAuthError(err.code));
  } finally {
    setAuthBusy(false, "register");
  }
});
logoutBtn.addEventListener("click", async () => { await signOut(auth); showToast("已退出"); });
onAuthStateChanged(auth, async (user) => {
  authView.classList.toggle("hidden", !!user);
  mainView.classList.toggle("hidden", !user);
  if (user) await loadClimbs();
});

tabItems.forEach((t) => t.addEventListener("click", () => setActiveTab(t.dataset.tab)));
refreshBtn.addEventListener("click", async () => { refreshBtn.classList.add("spinning"); await loadClimbs(); refreshBtn.classList.remove("spinning"); showToast("已刷新"); });
manualSyncBtn.addEventListener("click", async () => { await loadClimbs(); showToast("同步完成"); });
syncBtn.addEventListener("click", async () => { await loadClimbs(); showToast("同步完成"); });

startSessionFab.addEventListener("click", startNewSession);
sessionModal.querySelector(".modal-backdrop").addEventListener("click", () => discardSessionSheet.classList.remove("hidden"));
let pullStartY = 0;
sessionSheetGrabber.addEventListener("touchstart", (e) => { pullStartY = e.touches[0].clientY; });
sessionSheetGrabber.addEventListener("touchend", (e) => { if (e.changedTouches[0].clientY - pullStartY > 30) discardSessionSheet.classList.remove("hidden"); });
cancelSessionBtn.addEventListener("click", () => discardSessionSheet.classList.remove("hidden"));
keepSessionBtn.addEventListener("click", () => discardSessionSheet.classList.add("hidden"));
confirmDiscardSessionBtn.addEventListener("click", () => {
  discardSessionSheet.classList.add("hidden");
  closeSessionModal();
  state.sessionRoutes = [];
  renderSessionRouteList();
});
discardSessionSheet.querySelector(".modal-backdrop").addEventListener("click", () => discardSessionSheet.classList.add("hidden"));
addRouteBtn.addEventListener("click", () => {
  if (!sessionGymInput.value.trim()) return showToast("请先填写岩馆");
  resetRouteEditorForCreate();
  openRouteEditor();
});
closeRouteEditorBtn.addEventListener("click", closeRouteEditor);
routeEditorModal.querySelector(".modal-backdrop").addEventListener("click", closeRouteEditor);

document.querySelectorAll("#climbTypeSegment button").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("#climbTypeSegment button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  state.selectedType = btn.dataset.type;
  state.selectedGrade = state.selectedType === "boulder" ? "V0" : "5.10a";
  renderGradeGrid();
}));
gradeGrid.addEventListener("click", (e) => {
  const target = e.target.closest(".grade-btn"); if (!target) return;
  state.selectedGrade = target.dataset.grade;
  renderGradeGrid();
});
statusCards.addEventListener("click", (e) => {
  const target = e.target.closest(".status-card"); if (!target) return;
  state.selectedStatus = target.dataset.status;
  renderStatusCards(); syncStatusRules(); vibrate();
});
minusAttemptBtn.addEventListener("click", () => { attemptsInput.value = String(Math.max(1, Number(attemptsInput.value) - 1)); });
plusAttemptBtn.addEventListener("click", () => { attemptsInput.value = String(Math.min(99, Number(attemptsInput.value) + 1)); });

gymQuickList.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip"); if (!chip) return;
  const gymName = chip.dataset.gym || "";
  if (gymName === "其他") return sessionGymInput.focus();
  sessionGymInput.value = gymDisplayName(gymName);
  if (isMultiBranchGym(gymName)) openBranchPicker(gymName);
});
openGymPickerBtn.addEventListener("click", openGymPicker);
closeGymPickerBtn.addEventListener("click", closeGymPicker);
gymPickerModal.querySelector(".modal-backdrop").addEventListener("click", closeGymPicker);
gymPickerSearch.addEventListener("input", () => {
  state.gymPickerSearch = gymPickerSearch.value.trim();
  renderGymPickerList();
});
gymPickerList.addEventListener("click", (e) => {
  const btn = e.target.closest(".gym-picker-item");
  if (!btn) return;
  const gymName = btn.dataset.gym || "";
  sessionGymInput.value = gymDisplayName(gymName);
  state.gymSearch = sessionGymInput.value.trim();
  renderGymQuickList();
  closeGymPicker();
  if (isMultiBranchGym(gymName)) openBranchPicker(gymName);
});
closeBranchPickerBtn.addEventListener("click", closeBranchPicker);
branchPickerModal.querySelector(".modal-backdrop").addEventListener("click", closeBranchPicker);
branchPickerList.addEventListener("click", (e) => {
  const btn = e.target.closest(".branch-item");
  if (!btn || !state.pendingBranchGym) return;
  const idx = Number(btn.dataset.idx);
  const branch = (gymBranches[state.pendingBranchGym] || [])[idx];
  if (!branch) return;
  sessionGymInput.value = `${gymDisplayName(state.pendingBranchGym)} · ${branch.name}`;
  state.gymSearch = sessionGymInput.value.trim();
  renderGymQuickList();
  closeBranchPicker();
  showToast(`已选择：${branch.name}`);
});
sessionGymInput.addEventListener("input", () => {
  state.gymSearch = sessionGymInput.value.trim();
  renderGymQuickList();
});
gymFilterChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip"); if (!chip) return;
  state.filterGym = chip.dataset.gym;
  renderGymFilters(); renderClimbList();
});
gymFilterToggleBtn.addEventListener("click", () => {
  gymFilterChips.classList.toggle("hidden");
});
statusFilterChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const picked = chip.dataset.status || "";
  state.statusFilter = state.statusFilter === picked ? "" : picked;
  renderStatusFilterPills();
  renderClimbList();
});

routeEditorForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth.currentUser) return;
  const payload = payloadFromForm();
  const err = validatePayload(payload);
  if (err) return showToast(err);
  try {
    if (state.editingClimbId) {
      await updateDoc(doc(db, "users", auth.currentUser.uid, "climbs", state.editingClimbId), payload);
      showToast("修改成功");
      closeRouteEditor();
      resetRouteEditorForCreate();
      await loadClimbs();
      return;
    }
    const routePayload = {
      climbType: payload.climbType,
      gradeSystem: payload.gradeSystem,
      gradeValue: payload.gradeValue,
      status: payload.status,
      attempts: payload.attempts,
      routeName: payload.routeName,
      beta: payload.beta,
      note: payload.note,
    };
    if (state.editingRouteIndex >= 0) {
      state.sessionRoutes[state.editingRouteIndex] = routePayload;
    } else {
      state.sessionRoutes.push(routePayload);
    }
    renderSessionRouteList();
    closeRouteEditor();
    resetRouteEditorForCreate();
    showToast("已加入攀爬日");
  } catch (error) { showToast(`保存失败：${error.code || ""}`); }
});
finishSessionBtn.addEventListener("click", async () => {
  if (!auth.currentUser) return;
  const sessionGym = sessionGymInput.value.trim();
  if (!sessionGym) return showToast("请填写岩馆");
  if (!state.sessionRoutes.length) return showToast("请先添加至少一条线路");
  const sessionDate = sessionDateInput.value;
  const batch = writeBatch(db);
  const climbsCol = collection(db, "users", auth.currentUser.uid, "climbs");
  state.sessionRoutes.forEach((r) => {
    const ref = doc(climbsCol);
    batch.set(ref, { ...r, date: sessionDate, gym: sessionGym, createdAt: serverTimestamp() });
  });
  try {
    await batch.commit();
    if (!state.gymList.includes(sessionGym)) {
      state.gymList.push(sessionGym);
      localStorage.setItem("customGyms", JSON.stringify(state.gymList.filter((g) => !shanghaiGyms.includes(g))));
    }
    state.lastGym = sessionGym;
    localStorage.setItem("lastGym", sessionGym);
    closeSessionModal();
    state.sessionRoutes = [];
    renderSessionRouteList();
    showToast("已完成本次攀爬记录");
    await loadClimbs();
  } catch (error) {
    showToast(`批量保存失败：${error.code || ""}`);
  }
});
sessionRouteList.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-temp-route");
  if (editBtn) {
    const idx = Number(editBtn.dataset.idx);
    const route = state.sessionRoutes[idx];
    if (!route) return;
    state.editingRouteIndex = idx;
    state.editingClimbId = "";
    routeEditorTitle.textContent = "编辑线路";
    saveRouteBtn.textContent = "保存修改";
    routeInput.value = route.routeName || "";
    noteInput.value = route.note || "";
    betaInput.value = route.beta || "";
    attemptsInput.value = String(route.attempts || 1);
    state.selectedType = route.climbType || "boulder";
    state.selectedGrade = route.gradeValue || "V0";
    state.selectedStatus = route.status || "attempt";
    document.querySelectorAll("#climbTypeSegment button").forEach((b) => b.classList.toggle("active", b.dataset.type === state.selectedType));
    renderGradeGrid();
    renderStatusCards();
    syncStatusRules();
    openRouteEditor();
    return;
  }
  const delBtn = e.target.closest(".delete-temp-route");
  if (!delBtn) return;
  const idx = Number(delBtn.dataset.idx);
  state.sessionRoutes.splice(idx, 1);
  renderSessionRouteList();
});

climbList.addEventListener("click", (e) => {
  const openCard = e.target.closest(".open-record");
  if (openCard && !e.target.closest(".ask-delete, .delete-record, .mini-btn")) {
    openPersistedEditModal(openCard.dataset.id);
    return;
  }
  const editBtn = e.target.closest(".edit-record");
  if (editBtn) {
    openPersistedEditModal(editBtn.dataset.id);
    return;
  }
  const deleteBtn = e.target.closest(".ask-delete, .delete-record");
  if (!deleteBtn) return;
  state.deleteId = deleteBtn.dataset.id;
  actionSheet.classList.remove("hidden");
});
confirmDeleteBtn.addEventListener("click", async () => {
  if (!state.deleteId || !auth.currentUser) return;
  await deleteDoc(doc(db, "users", auth.currentUser.uid, "climbs", state.deleteId));
  actionSheet.classList.add("hidden"); state.deleteId = ""; vibrate(20); showToast("已删除"); await loadClimbs();
});
cancelDeleteBtn.addEventListener("click", () => actionSheet.classList.add("hidden"));
actionSheet.querySelector(".modal-backdrop").addEventListener("click", () => actionSheet.classList.add("hidden"));

privacyBtn.addEventListener("click", () => privacyModal.classList.remove("hidden"));
closePrivacyBtn.addEventListener("click", () => privacyModal.classList.add("hidden"));
privacyModal.querySelector(".modal-backdrop").addEventListener("click", () => privacyModal.classList.add("hidden"));

monthCalendarGrid.addEventListener("click", (e) => {
  const target = e.target.closest(".day-cell.has-data");
  if (!target) return;
  const date = target.dataset.date;
  const list = state.climbs.filter((c) => c.date === date);
  if (!list.length) return;
  const gyms = [...new Set(list.map((x) => x.gym))];
  const grades = {};
  list.forEach((x) => { grades[x.gradeValue] = (grades[x.gradeValue] || 0) + 1; });
  const top = list.slice().sort((a, b) => getGradeScore(b) - getGradeScore(a))[0];
  dayDetailTitle.textContent = `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日 ${getWeekdayName(date)}`;
  dayDetailGym.textContent = `岩馆：${gyms.join(" / ")}`;
  dayDetailCount.textContent = `当日线路数：${list.length}`;
  dayDetailTopGrade.innerHTML = `<span class="pill ${getDayDifficultyClass([top])}">${top.gradeValue}</span>`;
  dayDetailDistribution.innerHTML = Object.entries(grades)
    .sort((a, b) => b[1] - a[1])
    .map(([g, n]) => `<span class="chip">${escapeHtml(g)}×${n}</span>`)
    .join("");
  state.selectedDayDetailDate = date;
  dayDetailSheet.classList.remove("hidden");
});
viewDayDetailsBtn.addEventListener("click", () => {
  if (!state.selectedDayDetailDate) return;
  state.filterDate = state.selectedDayDetailDate;
  dayDetailSheet.classList.add("hidden");
  setActiveTab("recordsPage");
  renderClimbList();
  showToast(`已筛选 ${state.selectedDayDetailDate}`);
});
dayDetailSheet.querySelector(".modal-backdrop").addEventListener("click", () => dayDetailSheet.classList.add("hidden"));
prevMonthBtn.addEventListener("click", () => {
  state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() - 1, 1);
  renderCalendar();
});
nextMonthBtn.addEventListener("click", () => {
  state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + 1, 1);
  renderCalendar();
});
toggleYearViewBtn.addEventListener("click", () => {
  state.calendarYearMode = !state.calendarYearMode;
  toggleYearViewBtn.textContent = state.calendarYearMode ? "月视图" : "年度视图";
  renderCalendar();
});
yearOverview.addEventListener("click", (e) => {
  const target = e.target.closest(".year-bar-wrap");
  if (!target) return;
  const m = Number(target.dataset.month);
  state.calendarMonth = new Date(state.calendarMonth.getFullYear(), m, 1);
  state.calendarYearMode = false;
  toggleYearViewBtn.textContent = "年度视图";
  renderCalendar();
});
distTypeSegment.addEventListener("click", (e) => {
  const target = e.target.closest("button"); if (!target) return;
  [...distTypeSegment.querySelectorAll("button")].forEach((b) => b.classList.remove("active"));
  target.classList.add("active");
  state.distType = target.dataset.type;
  renderGradeBars();
});

window.addEventListener("online", () => offlineBanner.classList.add("hidden"));
window.addEventListener("offline", () => offlineBanner.classList.remove("hidden"));
rerunCheckBtn.addEventListener("click", runStartupChecks);

renderGymQuickList();
renderGradeGrid();
renderStatusCards();
syncStatusRules();
renderSessionRouteList();
renderStatusFilterPills();
setActiveTab("recordsPage");
if (!isFirebaseConfigured()) {
  authWarning.classList.remove("hidden");
  authWarning.textContent = "检测到 Firebase 仍是占位配置。请先编辑 app.js 中 firebaseConfig，登录和注册才能生效。";
}
runStartupChecks();
if ("serviceWorker" in navigator && location.hostname === "localhost") {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .then((reg) => reg.update())
      .catch(() => showToast("离线功能初始化失败"));
  });
}
window.__APP_BOOTED__ = true;
const hardFallback = document.getElementById("hardFallback");
if (hardFallback) {
  hardFallback.classList.add("hidden");
}
