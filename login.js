/**
 * ============================================================
 * نظام إدارة مصنع الإطارات — ERP System
 * Login & Authentication Module — login.js
 * ============================================================
 *
 * هذا الملف يحتوي على نظام مصادقة وهمي كامل يعمل عبر LocalStorage
 * مستقبلاً سيتم استبدال هذا بـ PHP API حقيقي مع JWT Tokens
 *
 * المستقبل:
 *   - هنا سيتم إرسال بيانات تسجيل الدخول إلى PHP API مستقبلاً
 *   - هنا يتم التحقق من JWT Token من السيرفر
 *   - هنا يتم جلب بيانات المستخدم وصلاحياته من قاعدة البيانات
 * ============================================================
 */

'use strict';

/* ============================================================
   1. CONSTANTS & CONFIGURATION
   ============================================================ */

const CONFIG = {
  STORAGE_KEY_USERS:   'erp_users_db',
  STORAGE_KEY_SESSION: 'erp_current_user',
  STORAGE_KEY_REMEMBER:'erp_remember',
  STORAGE_KEY_THEME:   'erp_theme',
  DASHBOARD_URL:       'dashboard.html',
  LOGIN_DELAY_MS:      1800,  // simulate network latency
  TOAST_DURATION_MS:   3200,
  COUNTER_DURATION_MS: 1600,
};

/* ============================================================
   2. FAKE USERS DATABASE
   هنا سيتم استبدال هذه البيانات بـ API Call حقيقي مستقبلاً
   // TODO: POST /api/auth/login  →  { token, user, permissions }
   ============================================================ */

const FAKE_USERS = [
  {
    id: 1,
    username: 'admin',
    password: '123456',   // TODO: في الإنتاج سيكون Hash مشفر bcrypt
    name: 'أحمد محمد العمري',
    email: 'admin@gulf-tires.com',
    role: 'admin',
    roleLabel: 'مدير النظام',
    avatar: 'أ',
    department: 'الإدارة العليا',
    lastLogin: null,
    permissions: ['all'],
    welcome: 'أهلاً بك يا مدير النظام، لديك صلاحية الوصول الكامل.',
  },
  {
    id: 2,
    username: 'accountant',
    password: '123456',
    name: 'سارة خالد الرشيدي',
    email: 'accountant@gulf-tires.com',
    role: 'accountant',
    roleLabel: 'مسؤول المحاسبة',
    avatar: 'س',
    department: 'الإدارة المالية',
    lastLogin: null,
    permissions: ['treasury', 'banks', 'ledger', 'financial_reports'],
    welcome: 'أهلاً سارة، يمكنك الوصول إلى التقارير المالية والمحاسبة.',
  },
  {
    id: 3,
    username: 'inventory',
    password: '123456',
    name: 'محمد علي الزهراني',
    email: 'inventory@gulf-tires.com',
    role: 'inventory',
    roleLabel: 'مسؤول المخزون',
    avatar: 'م',
    department: 'إدارة المخزون',
    lastLogin: null,
    permissions: ['inventory', 'products', 'raw_materials', 'production'],
    welcome: 'أهلاً محمد، يمكنك إدارة المخزون وخطوط الإنتاج.',
  },
  {
    id: 4,
    username: 'hr',
    password: '123456',
    name: 'نورة عبدالله السالم',
    email: 'hr@gulf-tires.com',
    role: 'hr',
    roleLabel: 'مسؤول الموارد البشرية',
    avatar: 'ن',
    department: 'الموارد البشرية',
    lastLogin: null,
    permissions: ['employees', 'salaries', 'attendance', 'leaves'],
    welcome: 'أهلاً نورة، يمكنك إدارة شؤون الموظفين والرواتب.',
  },
];

/* ============================================================
   3. ROLE PERMISSIONS MAP
   هنا سيتم جلب الصلاحيات من قاعدة البيانات مستقبلاً
   // TODO: GET /api/auth/permissions?role={role}
   ============================================================ */

const ROLE_PERMISSIONS = {
  admin: {
    label: 'مدير النظام',
    color: '#E8600A',
    badge: 'admin-badge',
    sidebarItems: ['all'],   // يرى كل شيء
  },
  accountant: {
    label: 'مسؤول المحاسبة',
    color: '#3B82F6',
    badge: 'accountant-badge',
    sidebarItems: ['treasury', 'banks', 'ledger', 'financial_reports'],
  },
  inventory: {
    label: 'مسؤول المخزون',
    color: '#22C55E',
    badge: 'inventory-badge',
    sidebarItems: ['inventory', 'products', 'raw_materials', 'production'],
  },
  hr: {
    label: 'مسؤول الموارد البشرية',
    color: '#A855F7',
    badge: 'hr-badge',
    sidebarItems: ['employees', 'salaries', 'attendance', 'leaves'],
  },
};

/* ============================================================
   4. FACTORY STATS (Fake Data)
   ============================================================ */

const FACTORY_STATS = {
  employees:  847,
  lines:      12,
  production: 4200,
  clients:    230,
};

/* ============================================================
   5. USERS DB SEEDER
   ============================================================ */

/**
 * تهيئة قاعدة البيانات الوهمية في LocalStorage عند أول تشغيل
 * هنا سيتم استبدال هذا بـ API حقيقي مستقبلاً
 */
function seedUsersDB() {
  if (!localStorage.getItem(CONFIG.STORAGE_KEY_USERS)) {
    localStorage.setItem(CONFIG.STORAGE_KEY_USERS, JSON.stringify(FAKE_USERS));
    console.info('[ERP Auth] تم تهيئة قاعدة بيانات المستخدمين بنجاح.');
  }
}

/**
 * جلب قائمة المستخدمين من LocalStorage
 * // هنا سيتم جلب بيانات المستخدم وصلاحياته من قاعدة البيانات مستقبلاً
 */
function getUsersFromDB() {
  try {
    return JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY_USERS)) || FAKE_USERS;
  } catch {
    return FAKE_USERS;
  }
}

/* ============================================================
   6. AUTHENTICATION FUNCTIONS
   ============================================================ */

/**
 * التحقق من بيانات تسجيل الدخول
 * هنا سيتم إرسال بيانات تسجيل الدخول إلى PHP API مستقبلاً
 * // TODO: await fetch('/api/auth/login', { method:'POST', body: JSON.stringify({username, password}) })
 *
 * @param {string} username
 * @param {string} password
 * @returns {object|null}
 */
function authenticateUser(username, password) {
  const users = getUsersFromDB();
  const user  = users.find(
    u => u.username.toLowerCase() === username.trim().toLowerCase()
      && u.password === password
  );
  return user || null;
}

/**
 * حفظ بيانات جلسة المستخدم
 * // هنا يتم حفظ JWT Token من السيرفر مستقبلاً
 *
 * @param {object} user
 * @param {boolean} remember
 */
function saveSession(user, remember) {
  const sessionData = {
    id:          user.id,
    username:    user.username,
    name:        user.name,
    email:       user.email,
    role:        user.role,
    roleLabel:   user.roleLabel,
    avatar:      user.avatar,
    department:  user.department,
    permissions: user.permissions,
    welcome:     user.welcome,
    loginTime:   new Date().toISOString(),
    // هنا سيتم حفظ JWT Token من السيرفر مستقبلاً
    // token: response.token,
  };

  // حفظ في sessionStorage دائماً
  sessionStorage.setItem(CONFIG.STORAGE_KEY_SESSION, JSON.stringify(sessionData));

  // حفظ في localStorage إذا اختار "تذكرني"
  if (remember) {
    localStorage.setItem(CONFIG.STORAGE_KEY_SESSION, JSON.stringify(sessionData));
    localStorage.setItem(CONFIG.STORAGE_KEY_REMEMBER, 'true');
  } else {
    localStorage.removeItem(CONFIG.STORAGE_KEY_SESSION);
    localStorage.setItem(CONFIG.STORAGE_KEY_REMEMBER, 'false');
  }

  // تحديث وقت آخر دخول في قاعدة البيانات الوهمية
  updateLastLogin(user.id);
}

/**
 * تحديث وقت آخر دخول للمستخدم
 */
function updateLastLogin(userId) {
  try {
    const users = getUsersFromDB();
    const idx   = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
      users[idx].lastLogin = new Date().toISOString();
      localStorage.setItem(CONFIG.STORAGE_KEY_USERS, JSON.stringify(users));
    }
  } catch (e) {
    console.warn('[ERP Auth] فشل تحديث وقت آخر دخول:', e);
  }
}

/**
 * جلب بيانات الجلسة الحالية
 * // هنا يتم التحقق من JWT Token من السيرفر مستقبلاً
 */
function getCurrentSession() {
  try {
    const sess = sessionStorage.getItem(CONFIG.STORAGE_KEY_SESSION)
              || localStorage.getItem(CONFIG.STORAGE_KEY_SESSION);
    return sess ? JSON.parse(sess) : null;
  } catch {
    return null;
  }
}

/**
 * تسجيل الخروج
 * // TODO: POST /api/auth/logout لإلغاء الـ Token من السيرفر
 */
function logout() {
  sessionStorage.removeItem(CONFIG.STORAGE_KEY_SESSION);
  if (localStorage.getItem(CONFIG.STORAGE_KEY_REMEMBER) !== 'true') {
    localStorage.removeItem(CONFIG.STORAGE_KEY_SESSION);
  }
  window.location.href = 'login.html';
}

/* ============================================================
   7. ROUTE PROTECTION
   تحقق: هل المستخدم مسجل الدخول؟
   يُستدعى من dashboard.js
   // هنا يتم التحقق من صلاحية الـ Token من السيرفر مستقبلاً
   ============================================================ */

function isAuthenticated() {
  return getCurrentSession() !== null;
}

/**
 * حماية مسار الـ Dashboard — اربط هذا في dashboard.js
 * إذا لم يكن المستخدم مسجلاً سيُحوَّل إلى صفحة تسجيل الدخول
 */
function guardRoute() {
  if (!isAuthenticated()) {
    window.location.replace('login.html');
  }
}

/* ============================================================
   8. REMEMBER ME — PRE-FILL
   ============================================================ */

function loadRememberedCredentials() {
  const remember = localStorage.getItem(CONFIG.STORAGE_KEY_REMEMBER) === 'true';
  if (remember) {
    const session = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY_SESSION) || 'null');
    if (session) {
      const usernameInput = document.getElementById('username');
      const rememberCheck = document.getElementById('rememberMe');
      if (usernameInput) usernameInput.value = session.username;
      if (rememberCheck) rememberCheck.checked = true;
    }
  }
}

/* ============================================================
   9. FORM VALIDATION
   ============================================================ */

function validateForm(username, password) {
  let valid = true;

  clearErrors();

  if (!username || username.trim().length < 2) {
    showFieldError('username', 'الرجاء إدخال اسم المستخدم');
    valid = false;
  }

  if (!password || password.length < 4) {
    showFieldError('password', 'كلمة المرور يجب أن تكون 4 أحرف على الأقل');
    valid = false;
  }

  return valid;
}

function showFieldError(field, msg) {
  const input  = document.getElementById(field);
  const errDiv = document.getElementById(field + 'Error');
  const errTxt = document.getElementById(field + 'ErrorText');

  if (input)  { input.classList.add('is-invalid'); input.classList.remove('is-valid'); }
  if (errDiv) errDiv.style.display = 'flex';
  if (errTxt) errTxt.textContent = msg;
}

function clearErrors() {
  ['username', 'password'].forEach(field => {
    const input  = document.getElementById(field);
    const errDiv = document.getElementById(field + 'Error');
    if (input)  { input.classList.remove('is-invalid', 'is-valid'); }
    if (errDiv) errDiv.style.display = 'none';
  });
  hideAlert();
}

function markFieldValid(field) {
  const input = document.getElementById(field);
  if (input) { input.classList.remove('is-invalid'); input.classList.add('is-valid'); }
}

/* ============================================================
   10. ALERT / TOAST SYSTEM
   ============================================================ */

function showAlert(type, message) {
  const alertEl = document.getElementById('alertMsg');
  if (!alertEl) return;

  const icon = type === 'error'
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

  alertEl.className = `alert-msg alert-${type}`;
  alertEl.innerHTML = icon + message;
  alertEl.style.display = 'flex';
}

function hideAlert() {
  const alertEl = document.getElementById('alertMsg');
  if (alertEl) alertEl.style.display = 'none';
}

let toastCount = 0;

function showToast(type, message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const id   = 'toast-' + (++toastCount);
  const icons = { success: '✓', error: '✕', info: '◉' };

  const toast       = document.createElement('div');
  toast.id          = id;
  toast.className   = `toast toast-${type}`;
  toast.innerHTML   = `<span class="toast-icon">${icons[type] || '◉'}</span><span>${message}</span>`;
  container.prepend(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, CONFIG.TOAST_DURATION_MS);
}

/* ============================================================
   11. LOADING STATE
   ============================================================ */

function setLoading(loading) {
  const btn        = document.getElementById('loginBtn');
  const btnText    = document.getElementById('btnText');
  const btnLoading = document.getElementById('btnLoading');

  if (!btn) return;

  if (loading) {
    btn.classList.add('loading');
    btnText.style.display    = 'none';
    btnLoading.style.display = 'flex';
    btnLoading.style.alignItems = 'center';
    btnLoading.style.justifyContent = 'center';
    btnLoading.style.gap    = '10px';
  } else {
    btn.classList.remove('loading');
    btnText.style.display    = 'flex';
    btnLoading.style.display = 'none';
  }
}

/* ============================================================
   12. SUCCESS ANIMATION
   ============================================================ */

function showSuccessOverlay(userName) {
  const overlay = document.getElementById('successOverlay');
  const msg     = document.getElementById('successMsg');

  if (overlay) {
    overlay.style.display = 'flex';
    if (msg) msg.textContent = `مرحباً ${userName}، جارٍ تحميل النظام...`;
  }
}

/* ============================================================
   13. COUNTER ANIMATION (Stats)
   ============================================================ */

function animateCounter(elementId, target, duration = CONFIG.COUNTER_DURATION_MS, suffix = '') {
  const el = document.getElementById(elementId);
  if (!el) return;

  const start    = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutExpo
    const eased    = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current  = Math.floor(eased * (target - start) + start);

    el.textContent = current.toLocaleString('ar-EG') + suffix;

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString('ar-EG') + suffix;
  }

  requestAnimationFrame(update);
}

function startCounterAnimations() {
  setTimeout(() => {
    animateCounter('statEmployees', FACTORY_STATS.employees);
    animateCounter('statLines',     FACTORY_STATS.lines);
    animateCounter('statProduction',FACTORY_STATS.production, CONFIG.COUNTER_DURATION_MS, '+');
    animateCounter('statClients',   FACTORY_STATS.clients);
  }, 400);
}

/* ============================================================
   14. TIRE SPOKES BUILDER
   ============================================================ */

function buildTireSpokes() {
  const container = document.getElementById('tirSpokes');
  if (!container) return;

  const angles = [0, 60, 120, 180, 240, 300];
  angles.forEach(angle => {
    const spoke       = document.createElement('div');
    spoke.className   = 'spoke';
    spoke.style.transform = `rotate(${angle}deg)`;
    container.appendChild(spoke);
  });
}

/* ============================================================
   15. THEME TOGGLE
   ============================================================ */

function initTheme() {
  const saved = localStorage.getItem(CONFIG.STORAGE_KEY_THEME) || 'dark';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(CONFIG.STORAGE_KEY_THEME, theme);

  const sunIcon  = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');

  if (theme === 'dark') {
    if (sunIcon)  sunIcon.style.display  = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  } else {
    if (sunIcon)  sunIcon.style.display  = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

/* ============================================================
   16. PASSWORD TOGGLE
   ============================================================ */

function initPasswordToggle() {
  const toggle   = document.getElementById('passwordToggle');
  const passInput = document.getElementById('password');
  const eyeIcon  = document.getElementById('eyeIcon');
  const eyeOff   = document.getElementById('eyeOffIcon');

  if (!toggle || !passInput) return;

  toggle.addEventListener('click', () => {
    const isPassword = passInput.type === 'password';
    passInput.type   = isPassword ? 'text' : 'password';
    if (eyeIcon) eyeIcon.style.display  = isPassword ? 'none'  : 'block';
    if (eyeOff)  eyeOff.style.display   = isPassword ? 'block' : 'none';
  });
}

/* ============================================================
   17. FORGOT PASSWORD (UI ONLY)
   ============================================================ */

function initForgotPassword() {
  const link = document.getElementById('forgotLink');
  if (!link) return;

  link.addEventListener('click', e => {
    e.preventDefault();
    showToast('info', 'يرجى التواصل مع مسؤول النظام لإعادة تعيين كلمة المرور');
    // TODO: window.location.href = 'forgot-password.html';
  });
}

/* ============================================================
   18. DEMO QUICK-FILL
   ============================================================ */

function fillDemo(username, password) {
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');

  if (usernameInput) {
    usernameInput.value = username;
    usernameInput.classList.add('is-valid');
    usernameInput.classList.remove('is-invalid');
  }
  if (passwordInput) {
    passwordInput.value = password;
    passwordInput.classList.add('is-valid');
    passwordInput.classList.remove('is-invalid');
  }

  hideAlert();
  showToast('info', `تم تعبئة بيانات حساب: ${username}`);
}

/* ============================================================
   19. MAIN LOGIN HANDLER
   ============================================================ */

function handleLogin(e) {
  e.preventDefault();

  const usernameVal = document.getElementById('username')?.value?.trim() || '';
  const passwordVal = document.getElementById('password')?.value || '';
  const rememberVal = document.getElementById('rememberMe')?.checked || false;

  // Client-side validation
  if (!validateForm(usernameVal, passwordVal)) {
    showToast('error', 'يرجى تعبئة جميع الحقول المطلوبة');
    return;
  }

  // Mark fields as valid
  markFieldValid('username');
  markFieldValid('password');

  // Show loading state
  setLoading(true);
  hideAlert();

  // Simulate network request delay
  // هنا سيتم إرسال بيانات تسجيل الدخول إلى PHP API مستقبلاً
  // await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) })
  setTimeout(() => {

    const user = authenticateUser(usernameVal, passwordVal);

    if (!user) {
      // Authentication failed
      setLoading(false);
      showAlert('error', 'اسم المستخدم أو كلمة المرور غير صحيحة');
      showFieldError('username', ' ');
      showFieldError('password', 'بيانات الدخول غير صحيحة');
      showToast('error', 'فشل تسجيل الدخول — تحقق من بياناتك');

      // Shake card animation
      const card = document.getElementById('loginCard');
      if (card) {
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = 'shakeCard 0.5s ease';
      }
      return;
    }

    // Authentication succeeded
    // هنا يتم حفظ JWT Token من السيرفر مستقبلاً
    saveSession(user, rememberVal);

    setLoading(false);
    showToast('success', `مرحباً ${user.name.split(' ')[0]}، تم تسجيل الدخول بنجاح`);
    showSuccessOverlay(user.name.split(' ')[0]);

    // Redirect to Dashboard
    // هنا يتم التوجيه بعد التحقق من صلاحية الـ Token مستقبلاً
    setTimeout(() => {
      window.location.href = CONFIG.DASHBOARD_URL;
    }, 1600);

  }, CONFIG.LOGIN_DELAY_MS);
}

/* ============================================================
   20. DASHBOARD.JS INTEGRATION SNIPPET
   ============================================================
   أضف هذا الكود في dashboard.js الخاص بك:

   (function () {
     // حماية المسار — يُحوَّل للـ Login إن لم يكن مسجلاً
     // هنا يتم التحقق من JWT Token من السيرفر مستقبلاً
     const session = JSON.parse(
       sessionStorage.getItem('erp_current_user') ||
       localStorage.getItem('erp_current_user') || 'null'
     );
     if (!session) { window.location.replace('login.html'); return; }

     const role = session.role;
     const ROLE_SIDEBAR_MAP = {
       admin:      ['all'],
       accountant: ['treasury','banks','ledger','financial_reports'],
       inventory:  ['inventory','products','raw_materials','production'],
       hr:         ['employees','salaries','attendance','leaves'],
     };

     const allowed = ROLE_SIDEBAR_MAP[role] || [];

     // إخفاء/إظهار عناصر الـ Sidebar بناءً على data-permission
     document.querySelectorAll('[data-permission]').forEach(el => {
       const perm = el.getAttribute('data-permission');
       if (allowed.includes('all') || allowed.includes(perm)) {
         el.style.display = '';
       } else {
         el.style.display = 'none';
       }
     });

     // عرض اسم المستخدم
     document.querySelectorAll('[data-user-name]').forEach(el => {
       el.textContent = session.name;
     });

     // عرض الصلاحية
     document.querySelectorAll('[data-user-role]').forEach(el => {
       el.textContent = session.roleLabel;
     });

     // زر Logout
     document.querySelectorAll('[data-logout]').forEach(btn => {
       btn.addEventListener('click', () => {
         sessionStorage.removeItem('erp_current_user');
         if (localStorage.getItem('erp_remember') !== 'true') {
           localStorage.removeItem('erp_current_user');
         }
         window.location.href = 'login.html';
       });
     });
   })();
   ============================================================ */

/* ============================================================
   21. INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // Seed users database on first run
  seedUsersDB();

  // Initialize theme
  initTheme();

  // Build tire spokes
  buildTireSpokes();

  // Start counter animations
  startCounterAnimations();

  // Password show/hide toggle
  initPasswordToggle();

  // Forgot password UI
  initForgotPassword();

  // Load remembered credentials
  loadRememberedCredentials();

  // Theme toggle button
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLogin);

  // Inline validation on input
  ['username', 'password'].forEach(field => {
    const input = document.getElementById(field);
    if (!input) return;

    input.addEventListener('input', () => {
      if (input.value.trim().length >= (field === 'password' ? 4 : 2)) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        const errDiv = document.getElementById(field + 'Error');
        if (errDiv) errDiv.style.display = 'none';
      } else {
        input.classList.remove('is-valid');
      }
    });

    // Clear main alert when user starts typing
    input.addEventListener('input', hideAlert);
  });

  // Redirect if already logged in
  // هنا يتم التحقق من صلاحية الـ Token من السيرفر مستقبلاً
  const existingSession = getCurrentSession();
  if (existingSession) {
    showToast('info', `أنت بالفعل مسجل الدخول كـ ${existingSession.name}`);
    setTimeout(() => { window.location.href = CONFIG.DASHBOARD_URL; }, 800);
  }

  // Inject shake keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shakeCard {
      0%, 100% { transform: translateX(0); }
      15%       { transform: translateX(-8px); }
      30%       { transform: translateX(8px); }
      45%       { transform: translateX(-6px); }
      60%       { transform: translateX(6px); }
      75%       { transform: translateX(-4px); }
      90%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);

});

/* ============================================================
   22. DASHBOARD.JS ADDON — ROLE MANAGEMENT MODULE
   نسخ هذا الكود كاملاً وأضفه في ملف dashboard.js الخاص بك
   ============================================================ */

/**
 * DashboardAuth — نظام الصلاحيات للـ Dashboard
 * أضف هذا في dashboard.js
 *
 * الاستخدام في الـ HTML:
 *   <li data-permission="treasury">الخزينة</li>
 *   <li data-permission="banks">البنوك</li>
 *   <span data-user-name></span>
 *   <span data-user-role></span>
 *   <button data-logout>تسجيل الخروج</button>
 */
window.DashboardAuth = {

  /**
   * تهيئة نظام الصلاحيات في الـ Dashboard
   * استدعِ هذه الدالة عند تحميل صفحة الـ Dashboard
   */
  init() {
    // هنا يتم التحقق من JWT Token من السيرفر مستقبلاً
    const session = this.getSession();

    if (!session) {
      window.location.replace('login.html');
      return null;
    }

    this.applyPermissions(session);
    this.renderUserInfo(session);
    this.bindLogout();

    return session;
  },

  getSession() {
    try {
      const raw = sessionStorage.getItem('erp_current_user')
               || localStorage.getItem('erp_current_user');
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  // هنا يتم جلب بيانات المستخدم وصلاحياته من قاعدة البيانات مستقبلاً
  PERMISSIONS: {
    admin:      ['all'],
    accountant: ['treasury','banks','ledger','financial_reports'],
    inventory:  ['inventory','products','raw_materials','production'],
    hr:         ['employees','salaries','attendance','leaves'],
  },

  applyPermissions(session) {
    const allowed = this.PERMISSIONS[session.role] || [];
    const isAdmin = allowed.includes('all');

    document.querySelectorAll('[data-permission]').forEach(el => {
      const perm    = el.getAttribute('data-permission');
      const visible = isAdmin || allowed.includes(perm);
      el.style.display = visible ? '' : 'none';
    });
  },

  renderUserInfo(session) {
    document.querySelectorAll('[data-user-name]').forEach(el => {
      el.textContent = session.name;
    });
    document.querySelectorAll('[data-user-role]').forEach(el => {
      el.textContent = session.roleLabel;
    });
    document.querySelectorAll('[data-user-avatar]').forEach(el => {
      el.textContent = session.avatar;
    });
    document.querySelectorAll('[data-user-dept]').forEach(el => {
      el.textContent = session.department;
    });
    document.querySelectorAll('[data-user-welcome]').forEach(el => {
      el.textContent = session.welcome;
    });
  },

  bindLogout() {
    // هنا يتم إرسال طلب إلغاء الـ Token للسيرفر مستقبلاً
    // TODO: POST /api/auth/logout
    document.querySelectorAll('[data-logout]').forEach(btn => {
      btn.addEventListener('click', () => this.logout());
    });
  },

  logout() {
    sessionStorage.removeItem('erp_current_user');
    if (localStorage.getItem('erp_remember') !== 'true') {
      localStorage.removeItem('erp_current_user');
    }
    window.location.href = 'login.html';
  },
};

// Make fillDemo globally accessible (called from HTML onclick)
window.fillDemo = fillDemo;
