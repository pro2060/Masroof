(function () {
  'use strict';

  const STORAGE_KEY = 'masroufi_local_v1';

  const GROUPS = [
    { id: 'income', name: 'واردات', fullName: 'واردات ودخل', type: 'income', colorVar: '--success', icon: 'down' },
    { id: 'living', name: 'معيشة', fullName: 'مصروفات معيشة', type: 'expense', colorVar: '--chart-1', icon: 'home' },
    { id: 'work', name: 'شغل', fullName: 'مصروفات شغل', type: 'expense', colorVar: '--chart-2', icon: 'briefcase' },
    { id: 'recurring', name: 'متكررة', fullName: 'مصروفات متكررة', type: 'expense', colorVar: '--chart-3', icon: 'repeat' },
    { id: 'misc', name: 'نثريات', fullName: 'نثريات', type: 'expense', colorVar: '--chart-4', icon: 'coffee' },
    { id: 'other', name: 'أخرى', fullName: 'مصروفات أخرى', type: 'expense', colorVar: '--chart-6', icon: 'dots' }
  ];

  const DEFAULT_CATEGORIES = [
    // واردات
    { id: 'inc_salary', groupId: 'income', name: 'مرتب' },
    { id: 'inc_free', groupId: 'income', name: 'شغل حر' },
    { id: 'inc_comm', groupId: 'income', name: 'عمولات ومبيعات' },
    { id: 'inc_profit', groupId: 'income', name: 'أرباح' },
    { id: 'inc_transfer', groupId: 'income', name: 'تحويل وارد' },
    { id: 'inc_other', groupId: 'income', name: 'واردات أخرى' },
    // معيشة
    { id: 'liv_food', groupId: 'living', name: 'أكل وشرب' },
    { id: 'liv_market', groupId: 'living', name: 'سوبرماركت وبقالة' },
    { id: 'liv_trans', groupId: 'living', name: 'مواصلات' },
    { id: 'liv_health', groupId: 'living', name: 'صحة وأدوية' },
    { id: 'liv_clothes', groupId: 'living', name: 'ملابس' },
    { id: 'liv_kids', groupId: 'living', name: 'أولاد ومدارس' },
    { id: 'liv_home', groupId: 'living', name: 'مستلزمات منزل' },
    // شغل
    { id: 'wrk_trans', groupId: 'work', name: 'مواصلات شغل' },
    { id: 'wrk_food', groupId: 'work', name: 'غداء وقهوة عمل' },
    { id: 'wrk_tools', groupId: 'work', name: 'أدوات ومستلزمات' },
    { id: 'wrk_net', groupId: 'work', name: 'اتصالات وإنترنت' },
    { id: 'wrk_ship', groupId: 'work', name: 'شحن وتوصيل' },
    { id: 'wrk_subs', groupId: 'work', name: 'اشتراكات عمل' },
    // متكررة
    { id: 'rec_rent', groupId: 'recurring', name: 'إيجار' },
    { id: 'rec_util', groupId: 'recurring', name: 'كهرباء ومياه وغاز' },
    { id: 'rec_net', groupId: 'recurring', name: 'إنترنت منزلي' },
    { id: 'rec_mob', groupId: 'recurring', name: 'باقة موبايل' },
    { id: 'rec_inst', groupId: 'recurring', name: 'أقساط' },
    { id: 'rec_sub', groupId: 'recurring', name: 'اشتراكات شهرية' },
    // نثريات
    { id: 'msc_cafe', groupId: 'misc', name: 'قهوة وسناكس' },
    { id: 'msc_tips', groupId: 'misc', name: 'إكراميات' },
    { id: 'msc_charity', groupId: 'misc', name: 'تبرعات وصدقات' },
    { id: 'msc_gift', groupId: 'misc', name: 'هدايا' },
    { id: 'msc_fun', groupId: 'misc', name: 'ترفيه وخروجات' },
    { id: 'msc_emerg', groupId: 'misc', name: 'طوارئ بسيطة' },
    // أخرى
    { id: 'oth_fix', groupId: 'other', name: 'صيانة' },
    { id: 'oth_gov', groupId: 'other', name: 'رسوم وحكومية' },
    { id: 'oth_misc', groupId: 'other', name: 'متنوعة' }
  ];

  const DEFAULT_RECURRING = [
    { id: 'rec_tpl_1', title: 'إيجار الشقة', amount: 0, day: 1, categoryId: 'rec_rent', loggedMonths: {} },
    { id: 'rec_tpl_2', title: 'الإنترنت المنزلي', amount: 0, day: 5, categoryId: 'rec_net', loggedMonths: {} },
    { id: 'rec_tpl_3', title: 'كهرباء ومياه وغاز', amount: 0, day: 15, categoryId: 'rec_util', loggedMonths: {} },
    { id: 'rec_tpl_4', title: 'باقة الموبايل', amount: 0, day: 20, categoryId: 'rec_mob', loggedMonths: {} }
  ];

  const MONTH_NAMES = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];

  const ICON_PATHS = {
    down: '<path d="M12 5v14M5 12l7 7 7-7"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>',
    dots: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>'
  };

  function iconSvg(name, size) {
    const s = size || 18;
    const p = ICON_PATHS[name] || ICON_PATHS.dots;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  // أدوات التواريخ والدورة الشهرية (من يوم 1 لآخر يوم في الشهر)
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function toDateStr(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function todayStr() {
    return toDateStr(new Date());
  }

  function currentMonthStr() {
    const d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  }

  function daysInMonth(ym) {
    const parts = ym.split('-').map(Number);
    return new Date(parts[0], parts[1], 0).getDate();
  }

  function shiftMonth(ym, delta) {
    const parts = ym.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1 + delta, 1);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  }

  function shiftDate(ds, delta) {
    const parts = ds.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + delta);
    return toDateStr(d);
  }

  function monthBounds(ym) {
    const last = daysInMonth(ym);
    return {
      start: ym + '-01',
      end: ym + '-' + pad2(last),
      days: last
    };
  }

  function formatMonthLabel(ym) {
    const parts = ym.split('-').map(Number);
    return MONTH_NAMES[parts[1] - 1] + ' ' + parts[0];
  }

  function formatMonthRange(ym) {
    const parts = ym.split('-').map(Number);
    const last = daysInMonth(ym);
    return '1 – ' + last + ' ' + MONTH_NAMES[parts[1] - 1];
  }

  function formatDayTitle(ds) {
    const t = todayStr();
    if (ds === t) return 'اليوم';
    if (ds === shiftDate(t, -1)) return 'أمس';
    if (ds === shiftDate(t, 1)) return 'غداً';
    const parts = ds.split('-').map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    try {
      return dt.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
    } catch (e) {
      return parts[2] + ' ' + MONTH_NAMES[parts[1] - 1];
    }
  }

  function fmt(val) {
    const n = Number(val) || 0;
    return n.toLocaleString('en-US', {
      minimumFractionDigits: n % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function countLabel(n) {
    if (n === 0) return 'لا توجد عمليات';
    if (n === 1) return 'عملية واحدة';
    if (n === 2) return 'عمليتان';
    if (n <= 10) return n + ' عمليات';
    return n + ' عملية';
  }

  // التخزين المحلي 100% على جهاز المستخدم فقط
  function createEmptyState() {
    return {
      transactions: [],
      categories: DEFAULT_CATEGORIES.map(c => Object.assign({}, c)),
      recurring: [],
      settings: {
        currency: 'ج.م',
        theme: 'auto',
        monthlyBudget: 0,
        dailyBudget: 0
      },
      isSample: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.transactions)) {
          return {
            transactions: parsed.transactions,
            categories: Array.isArray(parsed.categories) && parsed.categories.length
              ? parsed.categories
              : DEFAULT_CATEGORIES.map(c => Object.assign({}, c)),
            recurring: Array.isArray(parsed.recurring) ? parsed.recurring : [],
            settings: Object.assign({
              currency: 'ج.م',
              theme: 'auto',
              monthlyBudget: 0,
              dailyBudget: 0
            }, parsed.settings || {}),
            isSample: Boolean(parsed.isSample)
          };
        }
      }
    } catch (e) {
      // في حالة تقييد التخزين يعمل التطبيق في الذاكرة المؤقتة
    }
    return createEmptyState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('تعذّر الحفظ المحلي — تأكد من توفر مساحة على الجهاز', false);
    }
  }

  function applyTheme() {
    const t = state.settings.theme || 'auto';
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function buildDemoData() {
    const ym = activeMonth;
    const maxDay = Math.min(daysInMonth(ym), new Date().getDate() || 15);
    function d(day) {
      return ym + '-' + pad2(Math.max(1, Math.min(daysInMonth(ym), day)));
    }
    const now = Date.now();
    const tx = [
      { id: uid('tx'), type: 'income', groupId: 'income', categoryId: 'inc_salary', amount: 14500, note: 'مرتب الشهر', date: d(1), createdAt: now - 100000 },
      { id: uid('tx'), type: 'expense', groupId: 'recurring', categoryId: 'rec_rent', amount: 4500, note: 'إيجار الشقة', date: d(1), createdAt: now - 95000 },
      { id: uid('tx'), type: 'expense', groupId: 'recurring', categoryId: 'rec_net', amount: 290, note: 'الإنترنت المنزلي', date: d(Math.min(5, maxDay)), createdAt: now - 90000 },
      { id: uid('tx'), type: 'expense', groupId: 'living', categoryId: 'liv_market', amount: 640, note: 'طلبات السوبرماركت', date: d(Math.max(1, maxDay - 2)), createdAt: now - 85000 },
      { id: uid('tx'), type: 'expense', groupId: 'work', categoryId: 'wrk_trans', amount: 120, note: 'مواصلات للعملاء', date: d(Math.max(1, maxDay - 1)), createdAt: now - 80000 },
      { id: uid('tx'), type: 'expense', groupId: 'living', categoryId: 'liv_food', amount: 210, note: 'أكل البيت اليومي', date: d(maxDay), createdAt: now - 75000 },
      { id: uid('tx'), type: 'expense', groupId: 'misc', categoryId: 'msc_cafe', amount: 65, note: 'قهوة وسناكس', date: d(maxDay), createdAt: now - 70000 },
      { id: uid('tx'), type: 'income', groupId: 'income', categoryId: 'inc_free', amount: 2200, note: 'شغل حر إضافي', date: d(Math.max(1, maxDay - 3)), createdAt: now - 65000 },
      { id: uid('tx'), type: 'expense', groupId: 'work', categoryId: 'wrk_tools', amount: 310, note: 'أدوات ومستلزمات عمل', date: d(Math.max(1, maxDay - 4)), createdAt: now - 60000 },
      { id: uid('tx'), type: 'expense', groupId: 'misc', categoryId: 'msc_charity', amount: 150, note: 'صدقة', date: d(Math.max(1, maxDay - 1)), createdAt: now - 55000 },
      { id: uid('tx'), type: 'expense', groupId: 'other', categoryId: 'oth_fix', amount: 280, note: 'صيانة سريعة', date: d(Math.max(1, maxDay - 5)), createdAt: now - 50000 }
    ];
    const rec = [
      { id: uid('rec'), title: 'إيجار الشقة', amount: 4500, day: 1, categoryId: 'rec_rent', loggedMonths: { [ym]: tx[1].id } },
      { id: uid('rec'), title: 'الإنترنت المنزلي', amount: 290, day: 5, categoryId: 'rec_net', loggedMonths: { [ym]: tx[2].id } },
      { id: uid('rec'), title: 'كهرباء ومياه', amount: 450, day: 15, categoryId: 'rec_util', loggedMonths: {} },
      { id: uid('rec'), title: 'باقة الموبايل', amount: 165, day: 20, categoryId: 'rec_mob', loggedMonths: {} }
    ];
    return { tx, rec };
  }

  // الحالة العامة
  let state = loadState();
  applyTheme();

  let activeTab = 'home'; // 'home' | 'recurring' | 'reports' | 'settings'
  let activeMonth = currentMonthStr(); // YYYY-MM (الدورة من يوم 1 لآخر الشهر)
  let homeScope = 'month'; // 'month' | 'day'
  let selectedDay = todayStr();
  let filterGroup = 'all';
  let filterCat = 'all';
  let searchQuery = '';
  let reportGroup = 'living';
  let manageGroup = 'living';
  let txModalType = 'expense';
  let txModalGroupId = 'living';
  let txModalCatId = 'liv_food';
  let lastDeletedTx = null;
  let toastTimer = null;
  let promptCallback = null;
  let deferredInstallPrompt = null;

  function getGroup(id) {
    return GROUPS.find(g => g.id === id) || GROUPS[5];
  }

  function getCat(id) {
    return state.categories.find(c => c.id === id) || { id: id, groupId: 'other', name: 'تصنيف عام' };
  }

  function catsInGroup(groupId) {
    return state.categories.filter(c => c.groupId === groupId);
  }

  function monthTransactions(ym) {
    const b = monthBounds(ym);
    return state.transactions.filter(t => t.date >= b.start && t.date <= b.end);
  }

  function syncSelectedDayToMonth() {
    if (selectedDay.slice(0, 7) !== activeMonth) {
      if (activeMonth === currentMonthStr()) {
        selectedDay = todayStr();
      } else {
        selectedDay = activeMonth + '-01';
      }
    }
  }

  // إشعارات التوست
  function showToast(msg, enableUndo) {
    const el = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    document.getElementById('toastUndoBtn').classList.toggle('hidden', !enableUndo);
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
      if (!enableUndo) lastDeletedTx = null;
    }, enableUndo ? 4500 : 2500);
  }

  // نافذة تأكيد أو إدخال نص
  function openPrompt(opts) {
    document.getElementById('promptTitle').textContent = opts.title || 'تأكيد';
    document.getElementById('promptDesc').textContent = opts.desc || '';
    const inp = document.getElementById('promptInput');
    if (opts.input) {
      inp.value = opts.value || '';
      inp.placeholder = opts.placeholder || '';
      inp.classList.remove('hidden');
    } else {
      inp.classList.add('hidden');
    }
    const okBtn = document.getElementById('promptOkBtn');
    okBtn.textContent = opts.okLabel || 'تأكيد';
    okBtn.className = opts.danger ? 'danger-btn' : 'primary-btn';
    okBtn.style.flex = '0 0 auto';
    promptCallback = opts.onOk;
    document.getElementById('promptModal').classList.remove('hidden');
    if (opts.input) setTimeout(() => inp.focus(), 60);
  }

  function closePrompt() {
    document.getElementById('promptModal').classList.add('hidden');
    promptCallback = null;
  }

  // رسم الواجهة
  function render() {
    renderNav();
    if (activeTab === 'home') renderHome();
    if (activeTab === 'recurring') renderRecurring();
    if (activeTab === 'reports') renderReports();
    if (activeTab === 'settings') renderSettings();
  }

  function renderNav() {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });
    ['home', 'recurring', 'reports', 'settings'].forEach(t => {
      document.getElementById('tab-' + t).classList.toggle('hidden', activeTab !== t);
    });
    const subMap = {
      home: formatMonthLabel(activeMonth) + ' · تخزين محلي',
      recurring: 'الالتزامات الشهرية المتكررة',
      reports: 'تحليل ' + formatMonthLabel(activeMonth),
      settings: 'التصنيفات والنسخ الاحتياطي'
    };
    document.getElementById('headerSub').textContent = subMap[activeTab];
  }

  function renderHome() {
    syncSelectedDayToMonth();
    const cur = state.settings.currency;
    const isCurrentMonth = activeMonth === currentMonthStr();

    document.getElementById('activeMonthLabel').textContent = formatMonthLabel(activeMonth);
    document.getElementById('activeMonthRange').textContent = formatMonthRange(activeMonth);
    document.getElementById('jumpCurrentMonthBtn').classList.toggle('hidden', isCurrentMonth && homeScope === 'month');

    document.getElementById('scopeMonthBtn').classList.toggle('active', homeScope === 'month');
    document.getElementById('scopeDayBtn').classList.toggle('active', homeScope === 'day');
    document.getElementById('daySelectorBar').classList.toggle('hidden', homeScope !== 'day');
    document.getElementById('specificDateInput').value = selectedDay;
    document.getElementById('specificDateLabel').textContent = formatDayTitle(selectedDay);

    const monthList = monthTransactions(activeMonth);
    const scopeList = homeScope === 'month'
      ? monthList
      : monthList.filter(t => t.date === selectedDay);

    const totalIncome = scopeList.filter(t => t.type === 'income').reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const totalExpense = scopeList.filter(t => t.type === 'expense').reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const net = totalIncome - totalExpense;

    document.getElementById('netCaption').textContent = homeScope === 'month'
      ? 'الصافي المتبقي في ' + formatMonthLabel(activeMonth)
      : 'صافي يوم ' + formatDayTitle(selectedDay);
    document.getElementById('netAmount').innerHTML =
      (net < 0 ? '−' : '') + fmt(Math.abs(net)) + '<span class="balance-currency">' + esc(cur) + '</span>';
    document.getElementById('sumIncome').textContent = '+' + fmt(totalIncome);
    document.getElementById('sumExpense').textContent = '−' + fmt(totalExpense);

    // شريط الميزانية (شهري في وضع الشهر، يومي في وضع اليوم)
    const budgetBlock = document.getElementById('budgetBlock');
    const budgetVal = homeScope === 'month'
      ? (Number(state.settings.monthlyBudget) || 0)
      : (Number(state.settings.dailyBudget) || 0);
    if (budgetVal > 0) {
      const pct = Math.min(100, Math.round((totalExpense / budgetVal) * 100));
      const rem = budgetVal - totalExpense;
      budgetBlock.classList.remove('hidden');
      document.getElementById('budgetMetaText').textContent =
        (homeScope === 'month' ? 'الحد الشهري: ' : 'الحد اليومي: ') + fmt(budgetVal) + ' ' + cur;
      const st = document.getElementById('budgetStatusText');
      const fill = document.getElementById('budgetBarFill');
      fill.style.width = pct + '%';
      if (rem < 0) {
        st.textContent = 'تجاوزت بـ ' + fmt(Math.abs(rem)) + ' ' + cur;
        st.style.color = 'var(--danger)';
        fill.style.backgroundColor = 'var(--danger)';
      } else if (pct >= 80) {
        st.textContent = 'متبقي ' + fmt(rem) + ' ' + cur + ' (' + pct + '%)';
        st.style.color = 'var(--warning)';
        fill.style.backgroundColor = 'var(--warning)';
      } else {
        st.textContent = 'متبقي ' + fmt(rem) + ' ' + cur + ' (' + pct + '%)';
        st.style.color = 'var(--success)';
        fill.style.backgroundColor = 'var(--success)';
      }
    } else {
      budgetBlock.classList.add('hidden');
    }

    // شريط تصفية الأقسام
    const hasFilters = filterGroup !== 'all' || filterCat !== 'all' || searchQuery.trim() !== '';
    document.getElementById('resetFiltersBtn').classList.toggle('hidden', !hasFilters);

    const gStrip = document.getElementById('groupFilterStrip');
    let gHtml = '<button type="button" data-g="all" class="pill' + (filterGroup === 'all' ? ' active' : '') + '">الكل <span class="tabular" style="opacity:.75">' + scopeList.length + '</span></button>';
    GROUPS.forEach(g => {
      const cnt = scopeList.filter(t => t.groupId === g.id).length;
      const active = filterGroup === g.id;
      gHtml += '<button type="button" data-g="' + g.id + '" class="pill' + (active ? ' active' : '') + '">' +
        '<span class="dot" style="background-color:var(' + (active ? '--primary-fg' : g.colorVar) + ')"></span>' +
        '<span>' + esc(g.name) + '</span>' +
        (cnt > 0 ? '<span class="tabular" style="opacity:.75">' + cnt + '</span>' : '') +
      '</button>';
    });
    gStrip.innerHTML = gHtml;
    gStrip.querySelectorAll('.pill').forEach(b => {
      b.addEventListener('click', () => {
        filterGroup = b.dataset.g;
        filterCat = 'all';
        renderHome();
      });
    });

    // شريط التصنيفات الفرعية عند اختيار قسم
    const subStrip = document.getElementById('subCatFilterStrip');
    if (filterGroup !== 'all') {
      const subCats = catsInGroup(filterGroup);
      let sHtml = '<button type="button" data-c="all" class="sub-pill' + (filterCat === 'all' ? ' active' : '') + '">كل التصنيفات</button>';
      subCats.forEach(c => {
        sHtml += '<button type="button" data-c="' + esc(c.id) + '" class="sub-pill' + (filterCat === c.id ? ' active' : '') + '">' + esc(c.name) + '</button>';
      });
      subStrip.innerHTML = sHtml;
      subStrip.classList.remove('hidden');
      subStrip.querySelectorAll('.sub-pill').forEach(b => {
        b.addEventListener('click', () => {
          filterCat = b.dataset.c;
          renderHome();
        });
      });
    } else {
      subStrip.classList.add('hidden');
    }

    // تطبيق التصفية والبحث
    const q = searchQuery.trim().toLowerCase();
    const filtered = scopeList.filter(t => {
      if (filterGroup !== 'all' && t.groupId !== filterGroup) return false;
      if (filterCat !== 'all' && t.categoryId !== filterCat) return false;
      if (q) {
        const g = getGroup(t.groupId);
        const c = getCat(t.categoryId);
        const hay = ((t.note || '') + ' ' + g.fullName + ' ' + c.name).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    const container = document.getElementById('transactionsContainer');
    if (filtered.length === 0) {
      if (state.transactions.length === 0 && !hasFilters) {
        container.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-icon">' + iconSvg('wallet', 24) + '</div>' +
            '<p class="empty-title">جاهز تبدأ حساب شهر ' + esc(formatMonthLabel(activeMonth)) + '</p>' +
            '<p class="empty-desc">كل بياناتك تتحفظ على موبايلك فقط بدون إنترنت. ابدأ بإضافة أول وارد أو مصروف، أو جرّب البيانات التجريبية.</p>' +
            '<div class="empty-actions">' +
              '<button type="button" id="emptyAddTxBtn" class="primary-btn">+ تسجيل أول عملية</button>' +
              '<button type="button" id="emptyLoadDemoBtn" class="secondary-btn">تجربة بيانات جاهزة</button>' +
            '</div>' +
          '</div>';
        document.getElementById('emptyAddTxBtn').addEventListener('click', () => openTxModal(null));
        document.getElementById('emptyLoadDemoBtn').addEventListener('click', loadDemo);
      } else {
        container.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-icon">' + iconSvg('dots', 22) + '</div>' +
            '<p class="empty-title">' + (hasFilters ? 'لا توجد عمليات مطابقة للبحث أو التصفية' : 'لا توجد عمليات مسجلة في ' + (homeScope === 'month' ? formatMonthLabel(activeMonth) : formatDayTitle(selectedDay))) + '</p>' +
            '<div class="empty-actions">' +
              '<button type="button" id="emptyAddTxBtn" class="primary-btn">+ إضافة عملية</button>' +
            '</div>' +
          '</div>';
        document.getElementById('emptyAddTxBtn').addEventListener('click', () => openTxModal(null));
      }
      return;
    }

    // تجميع العمليات حسب اليوم
    const groupsMap = {};
    const dateOrder = [];
    filtered.forEach(t => {
      if (!groupsMap[t.date]) {
        groupsMap[t.date] = [];
        dateOrder.push(t.date);
      }
      groupsMap[t.date].push(t);
    });

    container.innerHTML = dateOrder.map(d => {
      const items = groupsMap[d];
      const dayExp = items.filter(t => t.type === 'expense').reduce((s, t) => s + (Number(t.amount) || 0), 0);
      const dayInc = items.filter(t => t.type === 'income').reduce((s, t) => s + (Number(t.amount) || 0), 0);
      let sumText = '';
      if (dayExp > 0) sumText += '−' + fmt(dayExp);
      if (dayInc > 0) sumText += (sumText ? ' · ' : '') + '+' + fmt(dayInc);

      const rows = items.map(t => {
        const g = getGroup(t.groupId);
        const c = getCat(t.categoryId);
        const title = t.note && t.note.trim() ? t.note.trim() : c.name;
        const isInc = t.type === 'income';
        return '<div class="tx-row" data-id="' + esc(t.id) + '">' +
          '<div class="tint-icon lg" style="--tint:var(' + g.colorVar + ')">' + iconSvg(g.icon, 19) + '</div>' +
          '<div class="tx-info">' +
            '<p class="tx-title">' + esc(title) + '</p>' +
            '<p class="tx-meta">' + esc(g.name) + ' · ' + esc(c.name) + '</p>' +
          '</div>' +
          '<div class="tx-right">' +
            '<div class="tx-amount-wrap">' +
              '<p class="tx-amount tabular ' + (isInc ? 'text-success' : '') + '">' + (isInc ? '+' : '−') + fmt(t.amount) + '</p>' +
              '<p class="tx-cur">' + esc(cur) + '</p>' +
            '</div>' +
            '<button type="button" class="row-del-btn" data-id="' + esc(t.id) + '" aria-label="حذف">' + iconSvg('trash', 15) + '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      return '<div class="day-group">' +
        '<div class="day-group-head">' +
          '<span class="day-group-title">' + esc(formatDayTitle(d)) + ' <span class="text-muted tabular" style="font-weight:400">(' + esc(d) + ')</span></span>' +
          '<span class="day-group-sum tabular">' + esc(sumText) + ' ' + esc(cur) + '</span>' +
        '</div>' +
        rows +
      '</div>';
    }).join('');

    container.querySelectorAll('.tx-row').forEach(row => {
      row.addEventListener('click', ev => {
        if (ev.target.closest('.row-del-btn')) return;
        const tx = state.transactions.find(x => x.id === row.dataset.id);
        if (tx) openTxModal(tx);
      });
    });

    container.querySelectorAll('.row-del-btn').forEach(btn => {
      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        deleteTx(btn.dataset.id);
      });
    });
  }

  function renderRecurring() {
    const cur = state.settings.currency;
    document.getElementById('recMonthLabel').textContent = formatMonthLabel(activeMonth);

    const total = state.recurring.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const doneCount = state.recurring.filter(r => isRecurringLogged(r, activeMonth)).length;
    document.getElementById('recTotalValue').textContent = fmt(total) + ' ' + cur;
    document.getElementById('recProgressHint').textContent = state.recurring.length
      ? 'تم تسجيل ' + doneCount + ' من أصل ' + state.recurring.length + ' التزام في ' + formatMonthLabel(activeMonth)
      : 'أضف التزاماتك الثابتة (إيجار، نت، أقساط، باقات) لتسجلها بضغطة واحدة كل شهر.';

    const wrap = document.getElementById('recurringList');
    if (state.recurring.length === 0) {
      wrap.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon">' + iconSvg('repeat', 24) + '</div>' +
          '<p class="empty-title">لا توجد التزامات شهرية مضافة بعد</p>' +
          '<p class="empty-desc">احفظ مصروفاتك الثابتة مرة واحدة وسجّلها كل شهر بضغطة واحدة.</p>' +
          '<div class="empty-actions">' +
            '<button type="button" id="emptyAddRecBtn" class="primary-btn">+ إضافة التزام</button>' +
            '<button type="button" id="addDefaultRecsBtn" class="secondary-btn">إضافة قوالب جاهزة</button>' +
          '</div>' +
        '</div>';
      document.getElementById('emptyAddRecBtn').addEventListener('click', () => openRecModal(null));
      document.getElementById('addDefaultRecsBtn').addEventListener('click', () => {
        state.recurring = DEFAULT_RECURRING.map(r => Object.assign({}, r, { id: uid('rec'), loggedMonths: {} }));
        saveState();
        renderRecurring();
        showToast('تمت إضافة القوالب الجاهزة — اضغط على أي التزام لتحديد مبلغه', false);
      });
      return;
    }

    wrap.innerHTML = state.recurring.slice().sort((a, b) => (a.day || 1) - (b.day || 1)).map(r => {
      const cat = getCat(r.categoryId);
      const logged = isRecurringLogged(r, activeMonth);
      return '<div class="rec-card" data-rid="' + esc(r.id) + '">' +
        '<div class="rec-left">' +
          '<div class="tint-icon lg" style="--tint:var(' + (logged ? '--success' : '--chart-3') + ')">' + iconSvg('repeat', 19) + '</div>' +
          '<div style="min-width:0">' +
            '<p class="tx-title">' + esc(r.title) + '</p>' +
            '<p class="tx-meta tabular">' + esc(cat.name) + ' · يوم ' + (r.day || 1) + ' من الشهر</p>' +
            '<div class="rec-mini-actions">' +
              '<button type="button" class="link-btn edit-rec-btn" data-rid="' + esc(r.id) + '">تعديل</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="rec-right">' +
          '<p class="tx-amount tabular">' + (Number(r.amount) > 0 ? fmt(r.amount) + ' ' + esc(cur) : 'حدد المبلغ') + '</p>' +
          (logged
            ? '<span class="status-badge">تم التسجيل ✓</span>'
            : '<button type="button" class="primary-btn log-rec-btn" data-rid="' + esc(r.id) + '" style="padding:6px 12px;font-size:12px;">تسجيل للشهر</button>') +
        '</div>' +
      '</div>';
    }).join('');

    wrap.querySelectorAll('.edit-rec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = state.recurring.find(x => x.id === btn.dataset.rid);
        if (r) openRecModal(r);
      });
    });

    wrap.querySelectorAll('.log-rec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = state.recurring.find(x => x.id === btn.dataset.rid);
        if (!r) return;
        if (!r.amount || Number(r.amount) <= 0) {
          openRecModal(r);
          showToast('حدد مبلغ الالتزام أولاً ثم سجّله', false);
          return;
        }
        const dayClamped = Math.max(1, Math.min(daysInMonth(activeMonth), Number(r.day) || 1));
        const txDate = activeMonth + '-' + pad2(dayClamped);
        const txId = uid('tx');
        state.transactions.push({
          id: txId,
          type: 'expense',
          groupId: 'recurring',
          categoryId: r.categoryId,
          amount: Math.round(Number(r.amount) * 100) / 100,
          note: r.title,
          date: txDate,
          createdAt: Date.now()
        });
        if (!r.loggedMonths) r.loggedMonths = {};
        r.loggedMonths[activeMonth] = txId;
        saveState();
        renderRecurring();
        showToast('تم تسجيل "' + r.title + '" ضمن ' + formatMonthLabel(activeMonth), false);
      });
    });
  }

  function isRecurringLogged(rec, ym) {
    if (!rec.loggedMonths || !rec.loggedMonths[ym]) return false;
    const txId = rec.loggedMonths[ym];
    return state.transactions.some(t => t.id === txId);
  }

  function renderReports() {
    const cur = state.settings.currency;
    document.getElementById('repMonthLabel').textContent = formatMonthLabel(activeMonth);
    document.getElementById('repMonthRange').textContent = formatMonthRange(activeMonth);

    const list = monthTransactions(activeMonth);
    const inc = list.filter(t => t.type === 'income').reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const exp = list.filter(t => t.type === 'expense').reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const net = inc - exp;

    document.getElementById('repIncome').textContent = '+' + fmt(inc);
    document.getElementById('repExpense').textContent = '−' + fmt(exp);
    const netEl = document.getElementById('repNet');
    netEl.textContent = (net < 0 ? '−' : '') + fmt(Math.abs(net));
    netEl.style.color = net < 0 ? 'var(--danger)' : net > 0 ? 'var(--success)' : 'var(--text)';

    const totalDays = daysInMonth(activeMonth);
    const elapsedDays = activeMonth === currentMonthStr()
      ? Math.max(1, new Date().getDate())
      : totalDays;
    document.getElementById('repDailyHint').textContent = 'من 1 حتى ' + totalDays + ' ' + MONTH_NAMES[Number(activeMonth.split('-')[1]) - 1];
    document.getElementById('repDailyAvg').textContent = 'متوسط/يوم: ' + fmt(Math.round(exp / elapsedDays)) + ' ' + cur;

    // رسم بياني يومي لكل أيام الشهر (قابل للتمرير أفقياً بسلاسة على الموبايل)
    const dailyTotals = [];
    for (let day = 1; day <= totalDays; day++) {
      const ds = activeMonth + '-' + pad2(day);
      const sum = list.filter(t => t.type === 'expense' && t.date === ds).reduce((s, t) => s + (Number(t.amount) || 0), 0);
      dailyTotals.push({ day: day, date: ds, sum: sum });
    }
    const maxV = Math.max.apply(null, dailyTotals.map(x => x.sum).concat([50]));
    const colW = 24;
    const W = Math.max(360, totalDays * colW + 16);
    const H = 152;
    const pT = 22;
    const pB = 28;
    const cH = H - pT - pB;
    const barW = 14;

    let svg = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="display:block;" role="img" aria-label="مصروفات أيام الشهر">';
    svg += '<line x1="8" y1="' + (pT + cH) + '" x2="' + (W - 8) + '" y2="' + (pT + cH) + '" stroke="var(--border)" stroke-width="1"/>';
    dailyTotals.forEach((item, idx) => {
      // في العربية: اليوم 1 على اليمين وحتى آخر الشهر على اليسار
      const vIdx = totalDays - 1 - idx;
      const cx = 8 + vIdx * colW + colW / 2;
      const h = item.sum > 0 ? Math.max(5, (item.sum / maxV) * cH) : 2;
      const y = pT + cH - h;
      const isToday = item.date === todayStr();
      const fill = item.sum === 0 ? 'var(--surface-muted)' : (isToday ? 'var(--primary)' : 'var(--chart-2)');
      svg += '<g class="bar-col" data-date="' + item.date + '">';
      svg += '<rect x="' + (cx - colW / 2) + '" y="0" width="' + colW + '" height="' + H + '" fill="transparent"/>';
      svg += '<rect class="bar-fill" x="' + (cx - barW / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="4" fill="' + fill + '"/>';
      if (item.sum > 0) {
        svg += '<title>' + item.date + ': ' + fmt(item.sum) + ' ' + cur + '</title>';
      }
      if (item.day === 1 || item.day % 5 === 0 || item.day === totalDays || isToday) {
        svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="' + (isToday ? 'var(--primary)' : 'var(--text-muted)') + '" font-weight="' + (isToday ? '700' : '400') + '">' + item.day + '</text>';
      }
      svg += '</g>';
    });
    svg += '</svg>';

    const chartWrap = document.getElementById('monthlyChartWrap');
    chartWrap.innerHTML = svg;
    chartWrap.querySelectorAll('.bar-col').forEach(col => {
      col.addEventListener('click', () => {
        selectedDay = col.dataset.date;
        homeScope = 'day';
        activeTab = 'home';
        render();
      });
    });

    // رسم دائري حسب الأقسام (المصروفات)
    const expGroups = GROUPS.filter(g => g.type === 'expense').map(g => ({
      g: g,
      total: list.filter(t => t.groupId === g.id).reduce((s, t) => s + (Number(t.amount) || 0), 0),
      count: list.filter(t => t.groupId === g.id).length
    })).filter(x => x.total > 0).sort((a, b) => b.total - a.total);

    const donutContainer = document.getElementById('donutContainer');
    const secList = document.getElementById('sectionBreakdownList');

    if (expGroups.length === 0 || exp <= 0) {
      donutContainer.innerHTML = '<p class="card-subtitle" style="text-align:center;width:100%;padding:16px 0;">لا توجد مصروفات مسجلة في ' + esc(formatMonthLabel(activeMonth)) + '.</p>';
      secList.innerHTML = '';
    } else {
      const r = 52, cx = 70, cy = 70, circ = 2 * Math.PI * r;
      let offset = 0;
      let dSvg = '<svg width="140" height="140" viewBox="0 0 140 140" style="flex-shrink:0;" role="img" aria-label="توزيع الأقسام">';
      dSvg += '<circle cx="70" cy="70" r="52" fill="none" stroke="var(--surface-muted)" stroke-width="18"/>';
      expGroups.forEach(x => {
        const len = (x.total / exp) * circ;
        const dash = Math.max(1, len - (expGroups.length > 1 ? 2 : 0));
        dSvg += '<circle class="donut-slice" data-g="' + x.g.id + '" cx="70" cy="70" r="52" fill="none" stroke="var(' + x.g.colorVar + ')" stroke-width="18" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 70 70)"/>';
        offset += len;
      });
      dSvg += '<text x="70" y="67" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">' + fmt(Math.round(exp)) + '</text>';
      dSvg += '<text x="70" y="84" text-anchor="middle" font-size="11" fill="var(--text-muted)">' + esc(cur) + '</text></svg>';

      const legend = '<div class="legend-grid">' + expGroups.map(x => {
        const pct = Math.round((x.total / exp) * 100);
        return '<button type="button" class="legend-item sec-pick" data-g="' + x.g.id + '">' +
          '<span class="dot" style="background-color:var(' + x.g.colorVar + ')"></span>' +
          '<span class="legend-name">' + esc(x.g.name) + '</span>' +
          '<span class="legend-pct tabular">' + pct + '%</span>' +
        '</button>';
      }).join('') + '</div>';
      donutContainer.innerHTML = dSvg + legend;

      secList.innerHTML = expGroups.map(x => {
        const pct = Math.round((x.total / exp) * 100);
        return '<button type="button" class="breakdown-btn sec-pick" data-g="' + x.g.id + '">' +
          '<div class="breakdown-top">' +
            '<span style="font-weight:700">' + esc(x.g.fullName) + ' <span class="text-muted tabular" style="font-weight:400">(' + x.count + ')</span></span>' +
            '<span class="tabular" style="font-weight:700">' + fmt(x.total) + ' ' + esc(cur) + ' <span class="text-muted" style="font-weight:400">(' + pct + '%)</span></span>' +
          '</div>' +
          '<div class="progress-track sm">' +
            '<div class="progress-fill" style="width:' + pct + '%;background-color:var(' + x.g.colorVar + ')"></div>' +
          '</div>' +
        '</button>';
      }).join('');

      document.querySelectorAll('.donut-slice, .sec-pick').forEach(el => {
        el.addEventListener('click', () => {
          reportGroup = el.dataset.g;
          document.getElementById('repGroupSelect').value = reportGroup;
          renderSubReport(list);
        });
      });
    }

    const sel = document.getElementById('repGroupSelect');
    sel.innerHTML = GROUPS.map(g => '<option value="' + g.id + '"' + (g.id === reportGroup ? ' selected' : '') + '>' + esc(g.fullName) + '</option>').join('');
    renderSubReport(list);
  }

  function renderSubReport(monthList) {
    const cur = state.settings.currency;
    const g = getGroup(reportGroup);
    document.getElementById('subReportTitle').textContent = 'تصنيفات ' + g.fullName;
    const gTx = monthList.filter(t => t.groupId === reportGroup);
    const total = gTx.reduce((s, t) => s + (Number(t.amount) || 0), 0);
    const byCat = {};
    gTx.forEach(t => {
      if (!byCat[t.categoryId]) byCat[t.categoryId] = { sum: 0, count: 0 };
      byCat[t.categoryId].sum += Number(t.amount) || 0;
      byCat[t.categoryId].count += 1;
    });
    const rows = Object.keys(byCat)
      .map(cid => ({ cat: getCat(cid), sum: byCat[cid].sum, count: byCat[cid].count }))
      .sort((a, b) => b.sum - a.sum);

    const wrap = document.getElementById('subReportList');
    if (rows.length === 0) {
      wrap.innerHTML = '<p class="card-subtitle" style="text-align:center;padding:12px 0;">لا توجد عمليات مسجلة في هذا القسم خلال ' + esc(formatMonthLabel(activeMonth)) + '.</p>';
      return;
    }

    wrap.innerHTML = rows.map(r => {
      const pct = Math.round((r.sum / Math.max(1, total)) * 100);
      return '<div class="breakdown-btn" style="cursor:default;">' +
        '<div class="breakdown-top">' +
          '<span style="font-weight:600">' + esc(r.cat.name) + ' <span class="text-muted tabular">(' + r.count + ')</span></span>' +
          '<span class="tabular" style="font-weight:700">' + fmt(r.sum) + ' ' + esc(cur) + ' (' + pct + '%)</span>' +
        '</div>' +
        '<div class="progress-track sm">' +
          '<div class="progress-fill" style="width:' + pct + '%;background-color:var(' + g.colorVar + ')"></div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderSettings() {
    document.getElementById('currencySelect').value = state.settings.currency;
    document.getElementById('themeSelect').value = state.settings.theme || 'auto';
    document.getElementById('monthlyBudgetInput').value = state.settings.monthlyBudget > 0 ? state.settings.monthlyBudget : '';
    document.getElementById('dailyBudgetInput').value = state.settings.dailyBudget > 0 ? state.settings.dailyBudget : '';
    document.getElementById('backupStats').textContent =
      'المحفوظ حالياً على جهازك: ' + countLabel(state.transactions.length) + ' · ' + state.categories.length + ' تصنيف · ' + state.recurring.length + ' التزام متكرر';

    const strip = document.getElementById('manageGroupStrip');
    strip.innerHTML = GROUPS.map(g => {
      const active = manageGroup === g.id;
      return '<button type="button" data-g="' + g.id + '" class="pill' + (active ? ' active' : '') + '">' +
        '<span class="dot" style="background-color:var(' + (active ? '--primary-fg' : g.colorVar) + ')"></span>' +
        '<span>' + esc(g.name) + '</span>' +
      '</button>';
    }).join('');
    strip.querySelectorAll('.pill').forEach(b => {
      b.addEventListener('click', () => {
        manageGroup = b.dataset.g;
        renderSettings();
      });
    });

    const g = getGroup(manageGroup);
    const list = catsInGroup(manageGroup);
    const catWrap = document.getElementById('manageCatList');
    catWrap.innerHTML = list.map(c => {
      const used = state.transactions.filter(t => t.categoryId === c.id).length;
      return '<div class="cat-manage-row">' +
        '<div class="cat-manage-left">' +
          '<span class="dot" style="background-color:var(' + g.colorVar + ')"></span>' +
          '<div style="min-width:0">' +
            '<div class="cat-manage-name">' + esc(c.name) + '</div>' +
            '<div class="cat-manage-count tabular">' + countLabel(used) + '</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">' +
          '<button type="button" class="link-btn rename-cat-btn" data-cid="' + esc(c.id) + '" style="padding:6px 8px;">تعديل</button>' +
          (list.length > 1
            ? '<button type="button" class="text-danger-btn del-cat-btn" data-cid="' + esc(c.id) + '">حذف</button>'
            : '') +
        '</div>' +
      '</div>';
    }).join('');

    catWrap.querySelectorAll('.rename-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = getCat(btn.dataset.cid);
        openPrompt({
          title: 'تعديل اسم التصنيف',
          desc: 'أدخل الاسم الجديد للتصنيف داخل ' + g.fullName,
          input: true,
          value: cat.name,
          placeholder: 'اسم التصنيف',
          okLabel: 'حفظ',
          onOk: function (val) {
            const name = (val || '').trim();
            if (!name) return;
            cat.name = name;
            saveState();
            renderSettings();
            showToast('تم تعديل اسم التصنيف', false);
          }
        });
      });
    });

    catWrap.querySelectorAll('.del-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.cid;
        const cat = getCat(cid);
        const used = state.transactions.filter(t => t.categoryId === cid).length;
        openPrompt({
          title: 'حذف التصنيف',
          desc: used > 0
            ? 'هذا التصنيف مرتبط بـ ' + used + ' عملية. سيتم نقلها تلقائياً لتصنيف آخر في نفس القسم.'
            : 'هل تريد حذف تصنيف "' + cat.name + '"؟',
          okLabel: 'حذف',
          danger: true,
          onOk: function () {
            const remaining = catsInGroup(cat.groupId).filter(c => c.id !== cid);
            if (!remaining.length) return;
            const fallbackId = remaining[0].id;
            state.categories = state.categories.filter(c => c.id !== cid);
            state.transactions.forEach(t => { if (t.categoryId === cid) t.categoryId = fallbackId; });
            state.recurring.forEach(r => { if (r.categoryId === cid) r.categoryId = fallbackId; });
            if (filterCat === cid) filterCat = 'all';
            saveState();
            renderSettings();
            showToast('تم حذف التصنيف', false);
          }
        });
      });
    });
  }

  // نافذة العملية (إضافة / تعديل)
  function renderTxModalPickers() {
    const isExp = txModalType === 'expense';
    document.getElementById('txTypeExpenseBtn').className = isExp ? 'active-expense' : '';
    document.getElementById('txTypeIncomeBtn').className = !isExp ? 'active-income' : '';
    document.getElementById('txGroupField').classList.toggle('hidden', !isExp);
    document.getElementById('txCatLabel').textContent = isExp ? '2. التصنيف (كاتيجوري)' : 'نوع الوارد';

    if (isExp) {
      if (txModalGroupId === 'income') txModalGroupId = 'living';
      const gs = document.getElementById('txGroupStrip');
      gs.innerHTML = GROUPS.filter(g => g.type === 'expense').map(g => {
        const active = txModalGroupId === g.id;
        return '<button type="button" data-g="' + g.id + '" class="pill' + (active ? ' active' : '') + '">' +
          '<span class="dot" style="background-color:var(' + (active ? '--primary-fg' : g.colorVar) + ')"></span>' +
          '<span>' + esc(g.name) + '</span>' +
        '</button>';
      }).join('');
      gs.querySelectorAll('.pill').forEach(b => {
        b.addEventListener('click', () => {
          txModalGroupId = b.dataset.g;
          const first = catsInGroup(txModalGroupId)[0];
          if (first) txModalCatId = first.id;
          renderTxModalPickers();
        });
      });
    } else {
      txModalGroupId = 'income';
    }

    const sub = catsInGroup(txModalGroupId);
    if (!sub.some(c => c.id === txModalCatId) && sub[0]) {
      txModalCatId = sub[0].id;
    }
    const grid = document.getElementById('txCatGrid');
    grid.innerHTML = sub.map(c =>
      '<button type="button" data-cid="' + esc(c.id) + '" class="cat-pick' + (txModalCatId === c.id ? ' active' : '') + '">' + esc(c.name) + '</button>'
    ).join('');
    grid.querySelectorAll('.cat-pick').forEach(b => {
      b.addEventListener('click', () => {
        txModalCatId = b.dataset.cid;
        renderTxModalPickers();
      });
    });
  }

  function openTxModal(existing) {
    document.getElementById('txFormError').classList.add('hidden');
    document.getElementById('txCurrencyTag').textContent = state.settings.currency;
    if (existing) {
      document.getElementById('txModalTitle').textContent = 'تعديل العملية';
      document.getElementById('editingTxId').value = existing.id;
      document.getElementById('txAmountInput').value = existing.amount;
      document.getElementById('txNoteInput').value = existing.note || '';
      document.getElementById('txDateInput').value = existing.date;
      txModalType = existing.type || 'expense';
      txModalGroupId = existing.groupId || (txModalType === 'income' ? 'income' : 'living');
      txModalCatId = existing.categoryId;
      document.getElementById('deleteTxInModalBtn').classList.remove('hidden');
      document.getElementById('saveTxBtn').textContent = 'حفظ التعديل';
    } else {
      document.getElementById('txModalTitle').textContent = 'تسجيل عملية جديدة';
      document.getElementById('editingTxId').value = '';
      document.getElementById('txAmountInput').value = '';
      document.getElementById('txNoteInput').value = '';
      const defDate = homeScope === 'day'
        ? selectedDay
        : (activeMonth === currentMonthStr() ? todayStr() : activeMonth + '-01');
      document.getElementById('txDateInput').value = defDate;
      txModalType = 'expense';
      if (filterGroup !== 'all') {
        const fg = getGroup(filterGroup);
        txModalType = fg.type;
        txModalGroupId = fg.id;
      } else {
        txModalGroupId = 'living';
      }
      const first = catsInGroup(txModalGroupId)[0];
      if (first) txModalCatId = first.id;
      document.getElementById('deleteTxInModalBtn').classList.add('hidden');
      document.getElementById('saveTxBtn').textContent = 'حفظ العملية';
    }
    renderTxModalPickers();
    document.getElementById('txModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('txAmountInput').focus(), 60);
  }

  function closeTxModal() {
    document.getElementById('txModal').classList.add('hidden');
  }

  function deleteTx(id) {
    const idx = state.transactions.findIndex(t => t.id === id);
    if (idx === -1) return;
    lastDeletedTx = { item: state.transactions[idx], index: idx };
    state.transactions.splice(idx, 1);
    saveState();
    render();
    showToast('تم حذف العملية', true);
  }

  // نافذة الالتزام المتكرر
  function openRecModal(existing) {
    document.getElementById('recFormError').classList.add('hidden');
    const sel = document.getElementById('recCatSelect');
    sel.innerHTML = catsInGroup('recurring').map(c =>
      '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'
    ).join('');

    if (existing) {
      document.getElementById('recModalTitle').textContent = 'تعديل الالتزام';
      document.getElementById('editingRecId').value = existing.id;
      document.getElementById('recTitleInput').value = existing.title;
      document.getElementById('recAmountInput').value = existing.amount > 0 ? existing.amount : '';
      document.getElementById('recDayInput').value = existing.day || 1;
      sel.value = existing.categoryId;
      document.getElementById('deleteRecInModalBtn').classList.remove('hidden');
    } else {
      document.getElementById('recModalTitle').textContent = 'التزام شهري جديد';
      document.getElementById('editingRecId').value = '';
      document.getElementById('recTitleInput').value = '';
      document.getElementById('recAmountInput').value = '';
      document.getElementById('recDayInput').value = 1;
      document.getElementById('deleteRecInModalBtn').classList.add('hidden');
    }
    document.getElementById('recModal').classList.remove('hidden');
  }

  function closeRecModal() {
    document.getElementById('recModal').classList.add('hidden');
  }

  function loadDemo() {
    const demo = buildDemoData();
    state.transactions = demo.tx;
    state.recurring = demo.rec;
    state.isSample = true;
    saveState();
    render();
    showToast('تم تحميل بيانات تجريبية لشهر ' + formatMonthLabel(activeMonth), false);
  }

  // تنزيل ملف محلياً بدون أي سيرفر
  function downloadFile(name, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv(rowsList, filename) {
    if (!rowsList.length) {
      showToast('لا توجد عمليات لتصديرها', false);
      return;
    }
    const lines = [['التاريخ', 'النوع', 'القسم', 'التصنيف', 'الوصف', 'المبلغ', 'العملة']];
    rowsList.slice().sort((a, b) => a.date < b.date ? 1 : -1).forEach(t => {
      const g = getGroup(t.groupId);
      const c = getCat(t.categoryId);
      lines.push([
        t.date,
        t.type === 'income' ? 'وارد' : 'مصروف',
        '"' + g.fullName.replace(/"/g, '""') + '"',
        '"' + c.name.replace(/"/g, '""') + '"',
        '"' + (t.note || '').replace(/"/g, '""') + '"',
        t.amount,
        state.settings.currency
      ]);
    });
    const csv = '\uFEFF' + lines.map(r => r.join(',')).join('\n');
    downloadFile(filename, csv, 'text/csv;charset=utf-8;');
    showToast('تم تصدير ملف Excel (CSV)', false);
  }

  // ربط الأحداث
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // التنقل بين الشهور (موحد على كل الشاشات)
  function changeMonth(delta) {
    activeMonth = shiftMonth(activeMonth, delta);
    syncSelectedDayToMonth();
    render();
  }
  document.getElementById('prevMonthBtn').addEventListener('click', () => changeMonth(-1));
  document.getElementById('nextMonthBtn').addEventListener('click', () => changeMonth(1));
  document.getElementById('recPrevMonthBtn').addEventListener('click', () => changeMonth(-1));
  document.getElementById('recNextMonthBtn').addEventListener('click', () => changeMonth(1));
  document.getElementById('repPrevMonthBtn').addEventListener('click', () => changeMonth(-1));
  document.getElementById('repNextMonthBtn').addEventListener('click', () => changeMonth(1));

  document.getElementById('jumpCurrentMonthBtn').addEventListener('click', () => {
    activeMonth = currentMonthStr();
    selectedDay = todayStr();
    homeScope = 'month';
    render();
  });

  document.getElementById('scopeMonthBtn').addEventListener('click', () => { homeScope = 'month'; renderHome(); });
  document.getElementById('scopeDayBtn').addEventListener('click', () => { homeScope = 'day'; syncSelectedDayToMonth(); renderHome(); });

  document.getElementById('prevDayBtn').addEventListener('click', () => {
    selectedDay = shiftDate(selectedDay, -1);
    activeMonth = selectedDay.slice(0, 7);
    renderHome();
  });
  document.getElementById('nextDayBtn').addEventListener('click', () => {
    selectedDay = shiftDate(selectedDay, 1);
    activeMonth = selectedDay.slice(0, 7);
    renderHome();
  });
  document.getElementById('specificDateInput').addEventListener('change', ev => {
    if (ev.target.value) {
      selectedDay = ev.target.value;
      activeMonth = selectedDay.slice(0, 7);
      renderHome();
    }
  });

  // البحث والتصفية
  document.getElementById('toggleSearchBtn').addEventListener('click', () => {
    if (activeTab !== 'home') {
      activeTab = 'home';
      render();
    }
    const wrap = document.getElementById('searchBarWrap');
    wrap.classList.toggle('hidden');
    if (!wrap.classList.contains('hidden')) {
      document.getElementById('searchInput').focus();
    }
  });
  document.getElementById('searchInput').addEventListener('input', ev => {
    searchQuery = ev.target.value;
    renderHome();
  });
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    filterGroup = 'all';
    filterCat = 'all';
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderHome();
  });

  // نافذة إضافة عملية
  document.getElementById('fabAddBtn').addEventListener('click', () => openTxModal(null));
  document.getElementById('closeTxModalBtn').addEventListener('click', closeTxModal);
  document.getElementById('txModalBackdrop').addEventListener('click', closeTxModal);
  document.getElementById('txTypeExpenseBtn').addEventListener('click', () => { txModalType = 'expense'; renderTxModalPickers(); });
  document.getElementById('txTypeIncomeBtn').addEventListener('click', () => { txModalType = 'income'; renderTxModalPickers(); });

  document.querySelectorAll('.quick-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById('txAmountInput');
      inp.value = (Number(inp.value) || 0) + Number(btn.dataset.amt);
    });
  });

  document.getElementById('txQuickAddCatBtn').addEventListener('click', () => {
    const g = getGroup(txModalGroupId);
    openPrompt({
      title: 'تصنيف جديد في ' + g.fullName,
      desc: 'سيتم حفظ التصنيف محلياً على جهازك واختياره فوراً.',
      input: true,
      placeholder: 'مثال: قهوة، مواصلات، باقة نت...',
      okLabel: 'إضافة',
      onOk: function (val) {
        const name = (val || '').trim();
        if (!name) return;
        const newCat = { id: uid('cat'), groupId: txModalGroupId, name: name };
        state.categories.push(newCat);
        txModalCatId = newCat.id;
        saveState();
        renderTxModalPickers();
        showToast('تمت إضافة "' + name + '"', false);
      }
    });
  });

  document.getElementById('txForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const err = document.getElementById('txFormError');
    const amount = Number(document.getElementById('txAmountInput').value);
    const note = document.getElementById('txNoteInput').value.trim();
    const date = document.getElementById('txDateInput').value || todayStr();
    const editId = document.getElementById('editingTxId').value;

    if (!amount || amount <= 0 || isNaN(amount)) {
      err.textContent = 'أدخل مبلغاً صحيحاً أكبر من صفر.';
      err.classList.remove('hidden');
      return;
    }

    if (editId) {
      const target = state.transactions.find(t => t.id === editId);
      if (target) {
        target.type = txModalType;
        target.groupId = txModalGroupId;
        target.categoryId = txModalCatId;
        target.amount = Math.round(amount * 100) / 100;
        target.note = note;
        target.date = date;
      }
      showToast('تم تحديث العملية', false);
    } else {
      state.transactions.push({
        id: uid('tx'),
        type: txModalType,
        groupId: txModalGroupId,
        categoryId: txModalCatId,
        amount: Math.round(amount * 100) / 100,
        note: note,
        date: date,
        createdAt: Date.now()
      });
      activeMonth = date.slice(0, 7);
      selectedDay = date;
      showToast(txModalType === 'income' ? 'تم تسجيل الوارد' : 'تم تسجيل المصروف', false);
    }

    saveState();
    closeTxModal();
    render();
  });

  document.getElementById('deleteTxInModalBtn').addEventListener('click', () => {
    const id = document.getElementById('editingTxId').value;
    closeTxModal();
    if (id) deleteTx(id);
  });

  // نافذة الالتزام المتكرر
  document.getElementById('addRecurringBtn').addEventListener('click', () => openRecModal(null));
  document.getElementById('closeRecModalBtn').addEventListener('click', closeRecModal);
  document.getElementById('recModalBackdrop').addEventListener('click', closeRecModal);

  document.getElementById('recForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const err = document.getElementById('recFormError');
    const title = document.getElementById('recTitleInput').value.trim();
    const amount = Number(document.getElementById('recAmountInput').value);
    const day = Math.max(1, Math.min(31, Number(document.getElementById('recDayInput').value) || 1));
    const catId = document.getElementById('recCatSelect').value;
    const editId = document.getElementById('editingRecId').value;

    if (!title || !amount || amount <= 0) {
      err.textContent = 'أدخل اسم الالتزام ومبلغاً صحيحاً.';
      err.classList.remove('hidden');
      return;
    }

    if (editId) {
      const target = state.recurring.find(r => r.id === editId);
      if (target) {
        target.title = title;
        target.amount = Math.round(amount * 100) / 100;
        target.day = day;
        target.categoryId = catId;
      }
      showToast('تم تحديث الالتزام', false);
    } else {
      state.recurring.push({
        id: uid('rec'),
        title: title,
        amount: Math.round(amount * 100) / 100,
        day: day,
        categoryId: catId,
        loggedMonths: {}
      });
      showToast('تمت إضافة الالتزام الشهري', false);
    }
    saveState();
    closeRecModal();
    renderRecurring();
  });

  document.getElementById('deleteRecInModalBtn').addEventListener('click', () => {
    const id = document.getElementById('editingRecId').value;
    closeRecModal();
    if (!id) return;
    state.recurring = state.recurring.filter(r => r.id !== id);
    saveState();
    renderRecurring();
    showToast('تم حذف الالتزام', false);
  });

  // تقارير: تغيير القسم المفصل
  document.getElementById('repGroupSelect').addEventListener('change', ev => {
    reportGroup = ev.target.value;
    renderSubReport(monthTransactions(activeMonth));
  });

  // إدارة التصنيفات: إضافة تصنيف داخل القسم المختار
  document.getElementById('addCatForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const inp = document.getElementById('newCatInput');
    const name = inp.value.trim();
    if (!name) return;
    if (catsInGroup(manageGroup).some(c => c.name === name)) {
      showToast('هذا التصنيف موجود بالفعل في هذا القسم', false);
      return;
    }
    state.categories.push({ id: uid('cat'), groupId: manageGroup, name: name });
    inp.value = '';
    saveState();
    renderSettings();
    showToast('تمت إضافة تصنيف "' + name + '"', false);
  });

  // حفظ الإعدادات
  document.getElementById('saveSettingsBtn').addEventListener('click', () => {
    state.settings.currency = document.getElementById('currencySelect').value;
    state.settings.theme = document.getElementById('themeSelect').value;
    const mb = Number(document.getElementById('monthlyBudgetInput').value);
    const db = Number(document.getElementById('dailyBudgetInput').value);
    state.settings.monthlyBudget = !isNaN(mb) && mb > 0 ? mb : 0;
    state.settings.dailyBudget = !isNaN(db) && db > 0 ? db : 0;
    applyTheme();
    saveState();
    render();
    showToast('تم حفظ الإعدادات على جهازك', false);
  });

  // تصدير واستعادة النسخ الاحتياطية
  document.getElementById('exportMonthCsvBtn').addEventListener('click', () => {
    exportCsv(monthTransactions(activeMonth), 'masroufi-' + activeMonth + '.csv');
  });
  document.getElementById('exportAllCsvBtn').addEventListener('click', () => {
    exportCsv(state.transactions, 'masroufi-all-' + todayStr() + '.csv');
  });
  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const payload = JSON.stringify({
      app: 'masroufi-pwa',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state
    }, null, 2);
    downloadFile('masroufi-backup-' + todayStr() + '.json', payload, 'application/json');
    showToast('تم حفظ النسخة الاحتياطية على جهازك', false);
  });

  document.getElementById('importJsonInput').addEventListener('change', ev => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result));
        const d = parsed.data || parsed;
        if (!Array.isArray(d.transactions)) throw new Error('invalid');
        openPrompt({
          title: 'استعادة نسخة احتياطية',
          desc: 'تحتوي النسخة على ' + countLabel(d.transactions.length) + '. سيتم استبدال البيانات الحالية بها على جهازك.',
          okLabel: 'استعادة الآن',
          onOk: function () {
            state.transactions = d.transactions;
            if (Array.isArray(d.categories) && d.categories.length) state.categories = d.categories;
            if (Array.isArray(d.recurring)) state.recurring = d.recurring;
            if (d.settings) state.settings = Object.assign({}, state.settings, d.settings);
            state.isSample = false;
            applyTheme();
            saveState();
            render();
            showToast('تمت استعادة البيانات بنجاح', false);
          }
        });
      } catch (e) {
        showToast('ملف النسخة الاحتياطية غير صالح', false);
      }
      ev.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('loadDemoBtn').addEventListener('click', () => {
    if (state.transactions.length > 0) {
      openPrompt({
        title: 'تحميل بيانات تجريبية',
        desc: 'سيتم استبدال العمليات الحالية ببيانات تجريبية لشهر ' + formatMonthLabel(activeMonth) + '.',
        okLabel: 'استبدال',
        danger: true,
        onOk: loadDemo
      });
    } else {
      loadDemo();
    }
  });

  document.getElementById('clearAllBtn').addEventListener('click', () => {
    openPrompt({
      title: 'مسح كل البيانات من الجهاز',
      desc: 'سيتم حذف جميع العمليات والالتزامات المسجلة محلياً. يفضّل تحميل نسخة احتياطية أولاً.',
      okLabel: 'مسح الكل',
      danger: true,
      onOk: function () {
        state = createEmptyState();
        saveState();
        render();
        showToast('تم مسح جميع البيانات', false);
      }
    });
  });

  // نافذة التأكيد/الإدخال
  document.getElementById('promptCancelBtn').addEventListener('click', closePrompt);
  document.getElementById('promptBackdrop').addEventListener('click', closePrompt);
  document.getElementById('promptOkBtn').addEventListener('click', () => {
    const fn = promptCallback;
    const val = document.getElementById('promptInput').value;
    closePrompt();
    if (fn) fn(val);
  });

  // التراجع عن الحذف
  document.getElementById('toastUndoBtn').addEventListener('click', () => {
    if (lastDeletedTx) {
      state.transactions.splice(Math.min(lastDeletedTx.index, state.transactions.length), 0, lastDeletedTx.item);
      lastDeletedTx = null;
      saveState();
      render();
      showToast('تم استرجاع العملية', false);
    }
  });

  // دعم التثبيت كـ PWA
  window.addEventListener('beforeinstallprompt', ev => {
    ev.preventDefault();
    deferredInstallPrompt = ev;
    document.getElementById('installTopBtn').classList.remove('hidden');
    document.getElementById('installCardBtn').classList.remove('hidden');
  });

  function triggerInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
      deferredInstallPrompt = null;
      document.getElementById('installTopBtn').classList.add('hidden');
      document.getElementById('installCardBtn').classList.add('hidden');
    });
  }
  document.getElementById('installTopBtn').addEventListener('click', triggerInstall);
  document.getElementById('installCardBtn').addEventListener('click', triggerInstall);

  window.addEventListener('appinstalled', () => {
    document.getElementById('installTopBtn').classList.add('hidden');
    document.getElementById('installCardBtn').classList.add('hidden');
    showToast('تم تثبيت مصروفي على جهازك بنجاح', false);
  });

  // تسجيل Service Worker للعمل أوفلاين بالكامل
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // التشغيل الأول
  render();
})();
