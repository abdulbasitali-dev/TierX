/**
 * ============================================================
 * نظام إدارة مصنع الإطارات — ERP System
 * Dashboard Auth & Role Management Module
 * dashboard-auth.js  (أضف هذا في dashboard.js الخاص بك)
 * ============================================================
 *
 * طريقة الربط:
 * 1. أضف هذا الكود في بداية ملف dashboard.js
 * 2. أضف data-permission="..." على عناصر الـ Sidebar
 * 3. أضف data-user-name / data-user-role / data-logout في الـ HTML
 *
 * مثال على الـ HTML:
 *   <li data-permission="treasury">الخزينة</li>
 *   <span data-user-name></span>
 *   <button data-logout>تسجيل الخروج</button>
 * ============================================================
 */

'use strict';

/* ============================================================
   STORAGE KEYS — يجب أن تطابق login.js
   ============================================================ */
const ERP_SESSION_KEY = 'erp_current_user';
const ERP_REMEMBER_KEY = 'erp_remember';
const ERP_THEME_KEY = 'erp_theme';

/* ============================================================
   ROLE → SIDEBAR PERMISSIONS MAP
   هنا يتم جلب بيانات المستخدم وصلاحياته من قاعدة البيانات مستقبلاً
   // TODO: GET /api/auth/permissions?role={role}
   ============================================================ */
const ROLE_PERMISSIONS_MAP = {
  admin: {
    label: 'مدير النظام',
    color: '#E8600A',
    icon: '👑',
    permissions: ['all'],  // يرى كل شيء
    welcomeMsg: 'أهلاً بك يا مدير النظام — لديك صلاحية الوصول الكامل',
  },
  accountant: {
    label: 'مسؤول المحاسبة',
    color: '#3B82F6',
    icon: '💼',
    permissions: ['treasury', 'banks', 'ledger', 'financial_reports'],
    welcomeMsg: 'أهلاً — يمكنك الوصول إلى الوحدة المالية فقط',
  },
  inventory: {
    label: 'مسؤول المخزون',
    color: '#22C55E',
    icon: '📦',
    permissions: ['inventory', 'products', 'raw_materials', 'production'],
    welcomeMsg: 'أهلاً — يمكنك إدارة المخزون وخطوط الإنتاج',
  },
  hr: {
    label: 'مسؤول الموارد البشرية',
    color: '#A855F7',
    icon: '👥',
    permissions: ['employees', 'salaries', 'attendance', 'leaves'],
    welcomeMsg: 'أهلاً — يمكنك إدارة شؤون الموظفين والرواتب',
  },
};

/* ============================================================
   SIDEBAR ITEMS REGISTRY
   كل عنصر في الـ Sidebar مع الـ Permission المطلوبة
   ============================================================ */
const SIDEBAR_REGISTRY = {
  // Admin only / all
  dashboard:          { label: 'لوحة التحكم',        icon: '🏠', permission: 'all' },
  reports:            { label: 'التقارير العامة',     icon: '📊', permission: 'all' },
  settings:           { label: 'الإعدادات',           icon: '⚙️', permission: 'all' },

  // Accountant
  treasury:           { label: 'الخزينة',             icon: '💰', permission: 'treasury' },
  banks:              { label: 'البنوك',               icon: '🏦', permission: 'banks' },
  ledger:             { label: 'دفتر الأستاذ',        icon: '📒', permission: 'ledger' },
  financial_reports:  { label: 'التقارير المالية',    icon: '📈', permission: 'financial_reports' },

  // Inventory
  inventory:          { label: 'المخزون',             icon: '🗄️', permission: 'inventory' },
  products:           { label: 'المنتجات',            icon: '🔵', permission: 'products' },
  raw_materials:      { label: 'الخامات',              icon: '⚙️', permission: 'raw_materials' },
  production:         { label: 'الإنتاج',             icon: '🏭', permission: 'production' },

  // HR
  employees:          { label: 'الموظفون',            icon: '👤', permission: 'employees' },
  salaries:           { label: 'الرواتب',             icon: '💵', permission: 'salaries' },
  attendance:         { label: 'الحضور والانصراف',   icon: '🕐', permission: 'attendance' },
  leaves:             { label: 'الإجازات',            icon: '📅', permission: 'leaves' },
};

/* ============================================================
   MAIN DashboardAuth OBJECT
   ============================================================ */
const DashboardAuth = {

  session: null,
  role: null,
  permissions: [],

  /* ----------------------------------------------------------
     init() — نقطة الدخول الرئيسية
     استدعِ هذه الدالة في أول سطر من dashboard.js
     ---------------------------------------------------------- */
  init() {
    // هنا يتم التحقق من JWT Token من السيرفر مستقبلاً
    // TODO: await fetch('/api/auth/verify', { headers: { Authorization: `Bearer ${token}` } })
    this.session = this._getSession();

    if (!this.session) {
      this._redirectToLogin();
      return;
    }

    this.role        = this.session.role;
    this.permissions = ROLE_PERMISSIONS_MAP[this.role]?.permissions || [];

    this._applyTheme();
    this._applySidebarPermissions();
    this._renderUserInfo();
    this._bindLogout();
    this._showWelcomeToast();
    this._renderUserBadge();
    this._highlightActiveNav();

    console.info(`[ERP Dashboard] مرحباً ${this.session.name} — الدور: ${this.session.roleLabel}`);

    return this.session;
  },

  /* ----------------------------------------------------------
     _getSession() — جلب بيانات الجلسة
     هنا يتم التحقق من صلاحية الـ Token من السيرفر مستقبلاً
     ---------------------------------------------------------- */
  _getSession() {
    try {
      const raw = sessionStorage.getItem(ERP_SESSION_KEY)
               || localStorage.getItem(ERP_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  /* ----------------------------------------------------------
     _redirectToLogin()
     ---------------------------------------------------------- */
  _redirectToLogin() {
    console.warn('[ERP Dashboard] لم يتم تسجيل الدخول — إعادة التوجيه...');
    window.location.replace('login.html');
  },

  /* ----------------------------------------------------------
     _applyTheme() — تطبيق الثيم المحفوظ
     ---------------------------------------------------------- */
  _applyTheme() {
    const theme = localStorage.getItem(ERP_THEME_KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  },

  /* ----------------------------------------------------------
     _applySidebarPermissions()
     إخفاء / إظهار عناصر الـ Sidebar بناءً على الصلاحيات
     ---------------------------------------------------------- */
  _applySidebarPermissions() {
    const isAdmin = this.permissions.includes('all');

    // طريقة 1: عبر data-permission attribute
    document.querySelectorAll('[data-permission]').forEach(el => {
      const perm    = el.getAttribute('data-permission');
      const allowed = isAdmin || this.permissions.includes(perm) || perm === 'all';
      el.style.display    = allowed ? '' : 'none';
      el.style.visibility = allowed ? '' : 'hidden';
      if (!allowed) {
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('tabindex', '-1');
      }
    });

    // طريقة 2: عبر data-role attribute (إظهار فقط للـ Role المحدد)
    document.querySelectorAll('[data-role]').forEach(el => {
      const roles   = el.getAttribute('data-role').split(',').map(r => r.trim());
      const allowed = roles.includes(this.role) || roles.includes('all');
      el.style.display = allowed ? '' : 'none';
    });

    // طريقة 3: إخفاء sections كاملة غير المصرح بها
    document.querySelectorAll('[data-section]').forEach(section => {
      const sectionName = section.getAttribute('data-section');
      const allowed     = isAdmin || this.permissions.includes(sectionName);
      if (!allowed) {
        section.style.display = 'none';
      }
    });
  },

  /* ----------------------------------------------------------
     _renderUserInfo()
     عرض معلومات المستخدم في جميع أماكن الـ Dashboard
     ---------------------------------------------------------- */
  _renderUserInfo() {
    const s = this.session;
    if (!s) return;

    const fields = {
      '[data-user-name]':     s.name,
      '[data-user-role]':     s.roleLabel,
      '[data-user-avatar]':   s.avatar,
      '[data-user-dept]':     s.department,
      '[data-user-email]':    s.email,
      '[data-user-welcome]':  s.welcome,
      '[data-user-initials]': s.name.split(' ').slice(0,2).map(n => n[0]).join(''),
    };

    Object.entries(fields).forEach(([selector, value]) => {
      document.querySelectorAll(selector).forEach(el => {
        el.textContent = value;
      });
    });

    // تحديث Page Title
    document.title = `${s.name} | نظام الإطارات ERP`;

    // عرض وقت آخر دخول
    document.querySelectorAll('[data-login-time]').forEach(el => {
      el.textContent = this._formatDate(s.loginTime);
    });
  },

  /* ----------------------------------------------------------
     _renderUserBadge()
     إنشاء badge للدور في الـ Navbar
     ---------------------------------------------------------- */
  _renderUserBadge() {
    const badgeContainers = document.querySelectorAll('[data-role-badge]');
    if (!badgeContainers.length) return;

    const roleInfo = ROLE_PERMISSIONS_MAP[this.role];
    if (!roleInfo) return;

    badgeContainers.forEach(container => {
      container.innerHTML = `
        <span style="
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 10px;
          border-radius: 100px;
          font-size: 0.78rem;
          font-weight: 700;
          background: ${roleInfo.color}22;
          color: ${roleInfo.color};
          border: 1px solid ${roleInfo.color}44;
        ">
          ${roleInfo.icon} ${roleInfo.label}
        </span>
      `;
    });
  },

  /* ----------------------------------------------------------
     _bindLogout()
     ربط زر تسجيل الخروج
     هنا يتم إرسال طلب إلغاء الـ Token للسيرفر مستقبلاً
     // TODO: POST /api/auth/logout
     ---------------------------------------------------------- */
  _bindLogout() {
    document.querySelectorAll('[data-logout]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.logout();
      });
    });

    // Keyboard shortcut: Ctrl+Shift+L
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        e.preventDefault();
        this.logout();
      }
    });
  },

  /* ----------------------------------------------------------
     logout()
     تسجيل الخروج وحذف الجلسة
     ---------------------------------------------------------- */
  logout() {
    const confirmed = window.confirm('هل تريد تسجيل الخروج من النظام؟');
    if (!confirmed) return;

    // هنا يتم إرسال طلب إلغاء الـ Token للسيرفر مستقبلاً
    // TODO: await fetch('/api/auth/logout', { method: 'POST' })

    sessionStorage.removeItem(ERP_SESSION_KEY);
    if (localStorage.getItem(ERP_REMEMBER_KEY) !== 'true') {
      localStorage.removeItem(ERP_SESSION_KEY);
    }

    window.location.href = 'login.html';
  },

  /* ----------------------------------------------------------
     _showWelcomeToast()
     إظهار رسالة ترحيب عند دخول الـ Dashboard
     ---------------------------------------------------------- */
  _showWelcomeToast() {
    const s         = this.session;
    const firstName = s.name.split(' ')[0];
    const now       = new Date();
    const hour      = now.getHours();

    let greeting = 'مرحباً';
    if (hour >= 5  && hour < 12) greeting = 'صباح الخير';
    else if (hour >= 12 && hour < 17) greeting = 'مساء النور';
    else if (hour >= 17 && hour < 21) greeting = 'مساء الخير';
    else greeting = 'أهلاً بك';

    // يمكنك استدعاء نظام Toast الخاص بـ dashboard.js هنا
    // أو استخدام alert بسيط مؤقتاً
    console.info(`[ERP] ${greeting} ${firstName} — ${s.roleLabel}`);

    // إذا كان نظام Toast موجود في dashboard.js اربطه هكذا:
    // showDashboardToast('success', `${greeting} ${firstName}، ${s.welcome}`);
  },

  /* ----------------------------------------------------------
     _highlightActiveNav()
     تمييز عنصر الـ Sidebar النشط بناءً على الـ URL
     ---------------------------------------------------------- */
  _highlightActiveNav() {
    const currentPath = window.location.pathname;
    const currentHash = window.location.hash;

    document.querySelectorAll('[data-nav-link]').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href && (currentPath.includes(href) || currentHash.includes(href.replace('#', '')))) {
        link.classList.add('active');
      }
    });
  },

  /* ----------------------------------------------------------
     hasPermission(perm)
     تحقق برمجياً من صلاحية محددة
     ---------------------------------------------------------- */
  hasPermission(perm) {
    return this.permissions.includes('all') || this.permissions.includes(perm);
  },

  /* ----------------------------------------------------------
     getSession()
     جلب بيانات الجلسة الحالية (Public)
     ---------------------------------------------------------- */
  getSession() {
    return this.session;
  },

  /* ----------------------------------------------------------
     _formatDate()
     تنسيق التاريخ بالعربي
     ---------------------------------------------------------- */
  _formatDate(isoString) {
    if (!isoString) return '—';
    try {
      return new Date(isoString).toLocaleString('ar-SA', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  },
};

/* ============================================================
   FAKE DASHBOARD DATA — بيانات وهمية للـ Dashboard
   هنا سيتم جلب هذه البيانات من الـ API مستقبلاً
   // TODO: GET /api/dashboard/stats
   ============================================================ */
const FAKE_DASHBOARD_DATA = {

  // إحصائيات رئيسية
  stats: {
    dailyProduction: 4218,
    monthlyRevenue:  2_850_000,
    totalEmployees:  847,
    activeOrders:    143,
    lowStockItems:   12,
    pendingLeaves:   8,
  },

  // إشعارات وهمية
  notifications: [
    { id: 1, type: 'warning', message: 'مخزون المطاط الطبيعي وصل للحد الأدنى', time: 'منذ 5 دقائق',  read: false },
    { id: 2, type: 'success', message: 'تم اعتماد طلبية العميل #ORD-2025-0891',  time: 'منذ 22 دقيقة', read: false },
    { id: 3, type: 'info',    message: 'اجتماع الإنتاج اليومي — الساعة 2:00 م',   time: 'منذ ساعة',    read: true  },
    { id: 4, type: 'error',   message: 'توقف مؤقت في خط الإنتاج رقم 4',          time: 'منذ ساعتين',  read: false },
    { id: 5, type: 'success', message: 'استلام شحنة خامات خط إنتاج الراديال',    time: 'منذ 3 ساعات', read: true  },
  ],

  // بيانات الموظفين
  employees: [
    { id: 'EMP-001', name: 'أحمد محمد العمري',   dept: 'الإنتاج',          status: 'حاضر',   salary: 8500  },
    { id: 'EMP-002', name: 'سارة خالد الرشيدي',  dept: 'المحاسبة',         status: 'حاضر',   salary: 9200  },
    { id: 'EMP-003', name: 'محمد علي الزهراني',   dept: 'المخزون',          status: 'إجازة',  salary: 7800  },
    { id: 'EMP-004', name: 'نورة عبدالله السالم', dept: 'الموارد البشرية',  status: 'حاضر',   salary: 9500  },
    { id: 'EMP-005', name: 'خالد إبراهيم الحربي', dept: 'الإنتاج',          status: 'حاضر',   salary: 7200  },
    { id: 'EMP-006', name: 'فاطمة يوسف القحطاني', dept: 'مراقبة الجودة',   status: 'متأخر',  salary: 8100  },
    { id: 'EMP-007', name: 'عمر سعد المالكي',     dept: 'الصيانة',          status: 'حاضر',   salary: 6900  },
    { id: 'EMP-008', name: 'ريم ناصر العتيبي',    dept: 'المبيعات',         status: 'حاضر',   salary: 8800  },
  ],

  // بيانات الإنتاج
  productionLines: [
    { id: 'L-01', name: 'خط الراديال',       capacity: 500, actual: 487, efficiency: 97.4, status: 'يعمل'   },
    { id: 'L-02', name: 'خط الـ Bias',       capacity: 400, actual: 395, efficiency: 98.8, status: 'يعمل'   },
    { id: 'L-03', name: 'خط الشاحنات',       capacity: 350, actual: 298, efficiency: 85.1, status: 'يعمل'   },
    { id: 'L-04', name: 'خط الدراجات',       capacity: 600, actual: 0,   efficiency: 0,    status: 'متوقف'  },
    { id: 'L-05', name: 'خط الزراعي',        capacity: 280, actual: 271, efficiency: 96.8, status: 'يعمل'   },
    { id: 'L-06', name: 'خط الصناعي',        capacity: 200, actual: 189, efficiency: 94.5, status: 'يعمل'   },
  ],

  // بيانات المخزون
  inventory: [
    { sku: 'RM-001', name: 'مطاط طبيعي درجة A',   unit: 'طن',   qty: 42,  minQty: 50,  status: 'منخفض' },
    { sku: 'RM-002', name: 'مطاط صناعي SBR',        unit: 'طن',   qty: 128, minQty: 80,  status: 'كافي'  },
    { sku: 'RM-003', name: 'أسود الكربون',          unit: 'طن',   qty: 89,  minQty: 60,  status: 'كافي'  },
    { sku: 'RM-004', name: 'أسلاك فولاذية',         unit: 'كيلو', qty: 3200,minQty: 2000,status: 'كافي'  },
    { sku: 'FG-001', name: 'إطار 205/55R16',        unit: 'قطعة', qty: 1840,minQty: 500, status: 'كافي'  },
    { sku: 'FG-002', name: 'إطار 265/70R17 شاحنة', unit: 'قطعة', qty: 320, minQty: 400, status: 'منخفض' },
  ],

  // بيانات مالية
  financial: {
    revenue:   [850000, 920000, 780000, 1050000, 960000, 1100000],
    expenses:  [620000, 690000, 580000, 790000,  720000, 830000],
    months:    ['يناير','فبراير','مارس','أبريل','مايو','يونيو'],
    balance:   4_280_000,
    receivable: 1_640_000,
    payable:    890_000,
  },

  // العملاء
  clients: [
    { id: 'C-001', name: 'مجموعة الخليج للسيارات',  country: 'السعودية', orders: 48, value: 450000  },
    { id: 'C-002', name: 'شركة المتحدة للتوزيع',    country: 'الإمارات', orders: 32, value: 320000  },
    { id: 'C-003', name: 'مؤسسة النيل لقطع الغيار', country: 'مصر',       orders: 27, value: 180000  },
    { id: 'C-004', name: 'الشركة الكويتية للإطارات', country: 'الكويت',   orders: 19, value: 210000  },
  ],
};

/* ============================================================
   DASHBOARD TOAST SYSTEM (مستقل عن login.js)
   ============================================================ */
function showDashboardToast(type, message, duration = 3500) {
  let container = document.getElementById('dashToastContainer');
  if (!container) {
    container           = document.createElement('div');
    container.id        = 'dashToastContainer';
    container.style.cssText = `
      position: fixed; top: 24px; right: 24px; z-index: 9999;
      display: flex; flex-direction: column; gap: 10px;
      font-family: 'Cairo', 'Tajawal', sans-serif;
    `;
    document.body.appendChild(container);
  }

  const colors = {
    success: { bg: '#16A34A', icon: '✓' },
    error:   { bg: '#DC2626', icon: '✕' },
    warning: { bg: '#D97706', icon: '⚠' },
    info:    { bg: '#E8600A', icon: '◉' },
  };
  const c = colors[type] || colors.info;

  const toast         = document.createElement('div');
  toast.style.cssText = `
    padding: 13px 18px;
    background: linear-gradient(135deg, ${c.bg}, ${c.bg}CC);
    color: white;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 280px;
    max-width: 360px;
    font-size: 0.9rem;
    font-weight: 600;
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
    animation: slideInToast 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
    direction: rtl;
  `;
  toast.innerHTML = `<span style="font-size:1.1rem;flex-shrink:0">${c.icon}</span><span>${message}</span>`;
  container.prepend(toast);

  // Inject animation if not present
  if (!document.getElementById('toastAnimStyle')) {
    const s       = document.createElement('style');
    s.id          = 'toastAnimStyle';
    s.textContent = `
      @keyframes slideInToast { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
      @keyframes slideOutToast { from { opacity:1; transform:translateX(0); } to { opacity:0; transform:translateX(40px); } }
    `;
    document.head.appendChild(s);
  }

  setTimeout(() => {
    toast.style.animation = 'slideOutToast 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ============================================================
   SIDEBAR GENERATOR
   يُنشئ Sidebar تلقائياً بناءً على صلاحيات المستخدم
   استخدامه اختياري إذا كان لديك Sidebar جاهز
   ============================================================ */
function generateSidebar(targetSelector = '#sidebar-menu') {
  const menu = document.querySelector(targetSelector);
  if (!menu) return;

  const session     = DashboardAuth.getSession();
  if (!session) return;

  const permissions = DashboardAuth.permissions;
  const isAdmin     = permissions.includes('all');

  const sections = [
    {
      title: 'الرئيسية',
      items: ['dashboard', 'reports', 'settings'],
    },
    {
      title: 'الإدارة المالية',
      items: ['treasury', 'banks', 'ledger', 'financial_reports'],
    },
    {
      title: 'إدارة المخزون',
      items: ['inventory', 'products', 'raw_materials', 'production'],
    },
    {
      title: 'الموارد البشرية',
      items: ['employees', 'salaries', 'attendance', 'leaves'],
    },
  ];

  let html = '';

  sections.forEach(section => {
    const visibleItems = section.items.filter(key => {
      const item = SIDEBAR_REGISTRY[key];
      if (!item) return false;
      return isAdmin || item.permission === 'all' || permissions.includes(item.permission);
    });

    if (!visibleItems.length) return;

    html += `<li class="sidebar-section-title">${section.title}</li>`;

    visibleItems.forEach(key => {
      const item = SIDEBAR_REGISTRY[key];
      html += `
        <li>
          <a href="#${key}" class="sidebar-link" data-nav-link data-permission="${item.permission}">
            <span class="sidebar-icon">${item.icon}</span>
            <span class="sidebar-label">${item.label}</span>
          </a>
        </li>
      `;
    });
  });

  menu.innerHTML = html;

  // Highlight active
  DashboardAuth._highlightActiveNav();
}

/* ============================================================
   PAGE GUARD — أضف هذا في أول سطر من dashboard.js
   ============================================================ */
(function pageGuard() {
  // هنا يتم التحقق من JWT Token من السيرفر مستقبلاً
  const raw = sessionStorage.getItem(ERP_SESSION_KEY)
           || localStorage.getItem(ERP_SESSION_KEY);

  if (!raw) {
    window.location.replace('login.html');
    return;
  }

  // نفّذ init عند اكتمال تحميل الصفحة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      DashboardAuth.init();
    });
  } else {
    DashboardAuth.init();
  }
})();

/* ============================================================
   EXPORTS (للاستخدام من dashboard.js)
   ============================================================ */
window.DashboardAuth     = DashboardAuth;
window.FAKE_DASHBOARD_DATA = FAKE_DASHBOARD_DATA;
window.showDashboardToast  = showDashboardToast;
window.generateSidebar     = generateSidebar;
window.ROLE_PERMISSIONS_MAP = ROLE_PERMISSIONS_MAP;
window.SIDEBAR_REGISTRY    = SIDEBAR_REGISTRY;

/*
 * ============================================================
 * ملاحظات الربط مع dashboard.html
 * ============================================================
 *
 * 1. في <head> أضف:
 *    <script src="dashboard-auth.js"></script>
 *
 * 2. في عناصر الـ Sidebar أضف:
 *    <li data-permission="treasury">...</li>
 *    <li data-permission="banks">...</li>
 *    <li data-permission="production">...</li>
 *    ... إلخ
 *
 * 3. في الـ Navbar أضف:
 *    <span data-user-name></span>
 *    <span data-user-role></span>
 *    <span data-user-avatar></span>
 *    <span data-role-badge></span>
 *    <span data-login-time></span>
 *
 * 4. لزر Logout أضف:
 *    <button data-logout>تسجيل الخروج</button>
 *
 * 5. للتحقق من صلاحية في الكود:
 *    if (DashboardAuth.hasPermission('treasury')) { ... }
 *
 * 6. لجلب بيانات الجلسة:
 *    const session = DashboardAuth.getSession();
 *    console.log(session.name, session.role);
 *
 * 7. لتوليد Sidebar تلقائياً:
 *    generateSidebar('#sidebar-menu');
 *
 * ============================================================
 */
