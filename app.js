/**
 * ================================================
 * نظام إدارة مصنع الإطارات - ERP Dashboard
 * app.js - Main Application Logic
 * SPA - Single Page Application (Vanilla JS)
 * ================================================
 *
 * Architecture:
 * - ERPApp         : Main application controller
 * - Data           : All mock/fake data (replace with PHP API calls)
 * - Router         : Page routing & rendering
 * - Charts         : Chart.js chart instances
 * - UI             : UI helpers & animations
 */

'use strict';

/* ================================================
   MOCK DATA - بيانات وهمية واقعية
   // هنا يتم استبدال هذه البيانات ببيانات حقيقية من PHP API مستقبلاً
   // fetch('api/data.php') ثم تحليل JSON المُرجَع
================================================ */
const Data = {

  factory: {
    name: 'مصنع الإطارات المتحدة',
    established: '1998',
    location: 'العاشر من رمضان - مصر',
    capacity: 1200,
    employees: 387,
    currency: 'ج.م',
  },

  // ---- إحصائيات لوحة التحكم ----
  dashboardStats: {
    totalProduction: 48_720,
    totalSales: 3_845_600,
    totalProfit: 1_127_400,
    totalExpenses: 2_718_200,
    employees: 387,
    customers: 142,
    suppliers: 38,
    stockQty: 12_450,
    rawMaterials: 680,  // طن
    dailyCapacity: 1200,
  },

  // ---- المنتجات (الإطارات) ----
  products: [
    { id:'TYR-001', name:'إطار 185/65R15 توريل',   category:'سيارات ملاكي', price:580,  stock:1840, unit:'قطعة', status:'متاح' },
    { id:'TYR-002', name:'إطار 205/55R16 ماكس برو', category:'سيارات ملاكي', price:720,  stock:2100, unit:'قطعة', status:'متاح' },
    { id:'TYR-003', name:'إطار 225/45R17 ألترا',   category:'سيارات رياضية',price:950,  stock:980,  unit:'قطعة', status:'متاح' },
    { id:'TYR-004', name:'إطار 265/70R17 ديزرت',   category:'دفع رباعي',   price:1350, stock:620,  unit:'قطعة', status:'متاح' },
    { id:'TYR-005', name:'إطار 11R22.5 هيفي لود',  category:'شاحنات',      price:2800, stock:350,  unit:'قطعة', status:'متاح' },
    { id:'TYR-006', name:'إطار 7.50-16 أجرو',      category:'جرارات زراعية',price:1100, stock:220,  unit:'قطعة', status:'منخفض' },
    { id:'TYR-007', name:'إطار 195/65R15 إيكو',    category:'سيارات ملاكي', price:610,  stock:1560, unit:'قطعة', status:'متاح' },
    { id:'TYR-008', name:'إطار 315/80R22.5 سوبر',  category:'شاحنات ثقيلة', price:3500, stock:180,  unit:'قطعة', status:'منخفض' },
  ],

  // ---- المواد الخام ----
  rawMaterials: [
    { id:'RM-001', name:'مطاط طبيعي',      unit:'طن',  qty: 48,  minQty: 50,  price:28000, supplier:'شركة آسيا للمطاط',    status:'حرج' },
    { id:'RM-002', name:'كربون أسود',       unit:'طن',  qty:120,  minQty: 30,  price: 8500, supplier:'كيماتك مصر',          status:'متاح' },
    { id:'RM-003', name:'مطاط صناعي SBR',  unit:'طن',  qty: 85,  minQty: 40,  price:18500, supplier:'بتروكيم الخليج',       status:'متاح' },
    { id:'RM-004', name:'أسلاك فولاذية',   unit:'طن',  qty: 32,  minQty: 25,  price:22000, supplier:'مصر للصلب',           status:'متاح' },
    { id:'RM-005', name:'نسيج نايلون',     unit:'طن',  qty: 18,  minQty: 20,  price:35000, supplier:'الإسكندرية للنسيج',   status:'منخفض' },
    { id:'RM-006', name:'كبريت تفليك',     unit:'طن',  qty: 22,  minQty: 10,  price: 6200, supplier:'مصر للكيماويات',      status:'متاح' },
    { id:'RM-007', name:'زنك أوكسيد',      unit:'طن',  qty: 15,  minQty: 8,   price: 9800, supplier:'مجموعة المعادن',      status:'متاح' },
    { id:'RM-008', name:'حمض الستيارك',    unit:'طن',  qty:  8,  minQty: 5,   price:12000, supplier:'الكيماويات الصناعية', status:'متاح' },
    { id:'RM-009', name:'مُلدِّنات IPPD',  unit:'طن',  qty: 12,  minQty: 15,  price:42000, supplier:'إمبورت كيم',          status:'منخفض' },
    { id:'RM-010', name:'فولاذ بيلت',      unit:'طن',  qty: 55,  minQty: 30,  price:25000, supplier:'الدلتا للصلب',        status:'متاح' },
  ],

  // ---- العملاء ----
  customers: [
    { id:'C-001', name:'شركة النيل للسيارات',       city:'القاهرة',    contact:'01012345678', credit:500000, balance:127500, status:'نشط' },
    { id:'C-002', name:'مجموعة الدلتا التجارية',    city:'الإسكندرية', contact:'01234567890', credit:750000, balance:342000, status:'نشط' },
    { id:'C-003', name:'شبكة الفرسان للإطارات',     city:'الجيزة',     contact:'01098765432', credit:300000, balance: 98000, status:'نشط' },
    { id:'C-004', name:'مؤسسة الشروق لتجارة السيارات', city:'طنطا',   contact:'01155667788', credit:200000, balance: 45000, status:'نشط' },
    { id:'C-005', name:'الشركة الوطنية للنقل',      city:'الإسكندرية', contact:'01009988776', credit:900000, balance:567000, status:'نشط' },
    { id:'C-006', name:'مركز الخليج للخدمات',       city:'السويس',     contact:'01122334455', credit:150000, balance: 12000, status:'نشط' },
    { id:'C-007', name:'مجمع المحور للسيارات',      city:'القاهرة',    contact:'01066778899', credit:400000, balance:215000, status:'معلق' },
    { id:'C-008', name:'شركة المستقبل للتوزيع',     city:'المنصورة',   contact:'01288990011', credit:250000, balance:  8500, status:'نشط' },
    { id:'C-009', name:'مؤسسة الرياض للمعدات',      city:'أسيوط',      contact:'01199887766', credit:180000, balance: 72000, status:'نشط' },
    { id:'C-010', name:'شركة أبو قير للسيارات',     city:'الإسكندرية', contact:'01033445566', credit:350000, balance:187000, status:'نشط' },
  ],

  // ---- الموردون ----
  suppliers: [
    { id:'S-001', name:'شركة آسيا للمطاط',         country:'تايلاند', contact:'+66912345678', balance:320000, status:'نشط' },
    { id:'S-002', name:'كيماتك مصر',               country:'مصر',     contact:'0223456789',   balance: 85000, status:'نشط' },
    { id:'S-003', name:'بتروكيم الخليج',            country:'السعودية',contact:'+9661234567',  balance:175000, status:'نشط' },
    { id:'S-004', name:'مصر للصلب',                country:'مصر',     contact:'0234567890',   balance:210000, status:'نشط' },
    { id:'S-005', name:'الإسكندرية للنسيج',         country:'مصر',     contact:'0345678901',   balance: 64000, status:'نشط' },
    { id:'S-006', name:'مصر للكيماويات',            country:'مصر',     contact:'0456789012',   balance: 42000, status:'نشط' },
    { id:'S-007', name:'مجموعة المعادن الدولية',    country:'ألمانيا', contact:'+491234567',   balance:128000, status:'نشط' },
    { id:'S-008', name:'إمبورت كيم للمستوردات',    country:'الصين',   contact:'+8613456789',  balance:290000, status:'نشط' },
  ],

  // ---- فواتير المبيعات ----
  salesInvoices: [
    { id:'INV-2401', date:'2024-05-28', customer:'شركة النيل للسيارات',       items:12, amount: 85440, paid: 85440, status:'مدفوعة' },
    { id:'INV-2402', date:'2024-05-27', customer:'مجموعة الدلتا التجارية',    items: 8, amount: 57600, paid:     0, status:'معلقة' },
    { id:'INV-2403', date:'2024-05-27', customer:'شبكة الفرسان للإطارات',     items:20, amount:116000, paid: 58000, status:'جزئية' },
    { id:'INV-2404', date:'2024-05-26', customer:'الشركة الوطنية للنقل',      items:40, amount:224000, paid:224000, status:'مدفوعة' },
    { id:'INV-2405', date:'2024-05-26', customer:'مركز الخليج للخدمات',       items: 6, amount: 43200, paid:     0, status:'معلقة' },
    { id:'INV-2406', date:'2024-05-25', customer:'مجمع المحور للسيارات',      items:15, amount: 96750, paid: 96750, status:'مدفوعة' },
    { id:'INV-2407', date:'2024-05-25', customer:'شركة المستقبل للتوزيع',     items:10, amount: 72000, paid: 36000, status:'جزئية' },
    { id:'INV-2408', date:'2024-05-24', customer:'مؤسسة الرياض للمعدات',      items:25, amount:142500, paid:142500, status:'مدفوعة' },
    { id:'INV-2409', date:'2024-05-24', customer:'شركة أبو قير للسيارات',     items:18, amount:103680, paid:     0, status:'معلقة' },
    { id:'INV-2410', date:'2024-05-23', customer:'مؤسسة الشروق',              items: 9, amount: 52200, paid: 52200, status:'مدفوعة' },
  ],

  // ---- أوامر الشراء ----
  purchaseOrders: [
    { id:'PO-501', date:'2024-05-28', supplier:'شركة آسيا للمطاط',       material:'مطاط طبيعي 100 طن',    amount:2800000, status:'قيد التنفيذ' },
    { id:'PO-502', date:'2024-05-27', supplier:'مصر للصلب',              material:'أسلاك فولاذية 50 طن',  amount:1100000, status:'مستلمة' },
    { id:'PO-503', date:'2024-05-26', supplier:'كيماتك مصر',             material:'كربون أسود 80 طن',     amount: 680000, status:'مستلمة' },
    { id:'PO-504', date:'2024-05-25', supplier:'بتروكيم الخليج',          material:'مطاط SBR 60 طن',       amount:1110000, status:'قيد التنفيذ' },
    { id:'PO-505', date:'2024-05-24', supplier:'إمبورت كيم',             material:'ملدنات IPPD 20 طن',    amount: 840000, status:'معلقة' },
    { id:'PO-506', date:'2024-05-23', supplier:'الإسكندرية للنسيج',      material:'نسيج نايلون 30 طن',    amount:1050000, status:'مستلمة' },
  ],

  // ---- الموظفون ----
  employees: [
    { id:'EMP-001', name:'م. محمد إبراهيم العمري',  dept:'الإدارة',       position:'مدير عام',           salary:18000, status:'نشط', joinDate:'2010-03-15' },
    { id:'EMP-002', name:'م. أحمد محمود سالم',      dept:'الإنتاج',       position:'مدير الإنتاج',       salary:14000, status:'نشط', joinDate:'2012-07-01' },
    { id:'EMP-003', name:'م. سمير رضا خليل',        dept:'الجودة',        position:'مدير الجودة',        salary:12000, status:'نشط', joinDate:'2013-01-20' },
    { id:'EMP-004', name:'أ. مني حسن فاروق',        dept:'المبيعات',      position:'مدير المبيعات',      salary:11000, status:'نشط', joinDate:'2014-05-10' },
    { id:'EMP-005', name:'أ. كريم وليد صبري',       dept:'المشتريات',     position:'مدير المشتريات',     salary:10500, status:'نشط', joinDate:'2015-09-12' },
    { id:'EMP-006', name:'أ. هند علي مصطفى',        dept:'الموارد البشرية','position':'مدير الموارد البشرية',salary:10000, status:'نشط', joinDate:'2015-11-03' },
    { id:'EMP-007', name:'م. طارق سعيد حمدي',       dept:'الصيانة',       position:'مهندس صيانة',        salary: 9000, status:'نشط', joinDate:'2016-04-25' },
    { id:'EMP-008', name:'م. ياسمين أحمد نور',      dept:'الإنتاج',       position:'مهندسة إنتاج',       salary: 8800, status:'نشط', joinDate:'2017-08-14' },
    { id:'EMP-009', name:'أ. عمر فوزي ناصر',        dept:'المحاسبة',      position:'محاسب أول',          salary: 8500, status:'نشط', joinDate:'2017-02-28' },
    { id:'EMP-010', name:'أ. نور الدين جاد',         dept:'المستودعات',    position:'أمين مستودع',        salary: 6500, status:'نشط', joinDate:'2018-06-10' },
    { id:'EMP-011', name:'فني. جمال عبد الحميد',    dept:'الإنتاج',       position:'فني خط إنتاج',       salary: 5500, status:'نشط', joinDate:'2019-01-15' },
    { id:'EMP-012', name:'فني. ليلى محمد حسين',     dept:'الجودة',        position:'فنية مراقبة جودة',   salary: 5200, status:'إجازة',joinDate:'2019-07-22' },
  ],

  // ---- خطوط وحالة الماكينات ----
  machines: [
    { id:'M-001', name:'عجانة المطاط #1',        line:'خط A', status:'تشغيل', efficiency:96, lastMaintenance:'2024-04-15', nextMaintenance:'2024-07-15' },
    { id:'M-002', name:'عجانة المطاط #2',        line:'خط A', status:'تشغيل', efficiency:91, lastMaintenance:'2024-04-20', nextMaintenance:'2024-07-20' },
    { id:'M-003', name:'آلة بناء الإطار #1',     line:'خط A', status:'تشغيل', efficiency:88, lastMaintenance:'2024-03-10', nextMaintenance:'2024-06-10' },
    { id:'M-004', name:'آلة بناء الإطار #2',     line:'خط B', status:'تشغيل', efficiency:93, lastMaintenance:'2024-04-01', nextMaintenance:'2024-07-01' },
    { id:'M-005', name:'فرن الفلكنة #1',         line:'خط A', status:'تشغيل', efficiency:99, lastMaintenance:'2024-05-01', nextMaintenance:'2024-08-01' },
    { id:'M-006', name:'فرن الفلكنة #2',         line:'خط B', status:'تشغيل', efficiency:97, lastMaintenance:'2024-05-10', nextMaintenance:'2024-08-10' },
    { id:'M-007', name:'فرن الفلكنة #3',         line:'خط C', status:'صيانة', efficiency:  0, lastMaintenance:'2024-05-28', nextMaintenance:'2024-06-05' },
    { id:'M-008', name:'آلة التشكيل #1',         line:'خط B', status:'تشغيل', efficiency:85, lastMaintenance:'2024-03-25', nextMaintenance:'2024-06-25' },
    { id:'M-009', name:'خط تجميع الإطار الكبير', line:'خط C', status:'تشغيل', efficiency:90, lastMaintenance:'2024-04-10', nextMaintenance:'2024-07-10' },
    { id:'M-010', name:'ماكينة الفحص والإختبار', line:'جودة', status:'توقف',  efficiency:  0, lastMaintenance:'2024-05-27', nextMaintenance:'2024-05-29' },
  ],

  // ---- أوامر الإنتاج ----
  productionOrders: [
    { id:'WO-1101', product:'إطار 185/65R15 توريل',   qty:500,  done:480,  line:'خط A', startDate:'2024-05-28', endDate:'2024-05-28', status:'مكتمل' },
    { id:'WO-1102', product:'إطار 205/55R16 ماكس برو', qty:400,  done:320,  line:'خط B', startDate:'2024-05-28', endDate:'2024-05-29', status:'جارٍ' },
    { id:'WO-1103', product:'إطار 265/70R17 ديزرت',   qty:200,  done: 80,  line:'خط C', startDate:'2024-05-28', endDate:'2024-05-30', status:'جارٍ' },
    { id:'WO-1104', product:'إطار 11R22.5 هيفي لود',  qty:150,  done:  0,  line:'خط A', startDate:'2024-05-29', endDate:'2024-05-31', status:'مجدول' },
    { id:'WO-1105', product:'إطار 195/65R15 إيكو',    qty:600,  done:600,  line:'خط B', startDate:'2024-05-27', endDate:'2024-05-27', status:'مكتمل' },
    { id:'WO-1106', product:'إطار 225/45R17 ألترا',   qty:300,  done:150,  line:'خط A', startDate:'2024-05-28', endDate:'2024-05-29', status:'جارٍ' },
  ],

  // ---- القيود اليومية (دفتر الأستاذ) ----
  // // هنا يتم حفظ القيود اليومية داخل MySQL باستخدام PHP
  journalEntries: [
    { id:'JE-8801', date:'2024-05-28', account:'مشتريات خامات - مطاط طبيعي',  debit:280000,    credit:0,       desc:'شراء 10 طن مطاط طبيعي من شركة آسيا', ref:'PO-501' },
    { id:'JE-8801', date:'2024-05-28', account:'بنك الأهلي',                  debit:0,          credit:280000,  desc:'سداد قيمة الشراء', ref:'PO-501' },
    { id:'JE-8802', date:'2024-05-27', account:'حسابات مدينة - النيل للسيارات',debit:85440,     credit:0,       desc:'فاتورة مبيعات INV-2401', ref:'INV-2401' },
    { id:'JE-8802', date:'2024-05-27', account:'مبيعات إطارات',               debit:0,          credit:85440,   desc:'إيرادات مبيعات', ref:'INV-2401' },
    { id:'JE-8803', date:'2024-05-27', account:'رواتب الموظفين',              debit:312000,     credit:0,       desc:'صرف رواتب شهر مايو 2024', ref:'PAY-202405' },
    { id:'JE-8803', date:'2024-05-27', account:'بنك مصر',                     debit:0,          credit:312000,  desc:'تحويل الرواتب', ref:'PAY-202405' },
    { id:'JE-8804', date:'2024-05-26', account:'مصروفات الكهرباء',            debit: 48000,     credit:0,       desc:'فاتورة كهرباء المصنع - مايو', ref:'ELEC-05' },
    { id:'JE-8804', date:'2024-05-26', account:'خزينة المصنع',                debit:0,          credit: 48000,  desc:'سداد فاتورة الكهرباء', ref:'ELEC-05' },
    { id:'JE-8805', date:'2024-05-26', account:'بنك الأهلي',                  debit:224000,     credit:0,       desc:'استلام دفعة - الشركة الوطنية للنقل', ref:'INV-2404' },
    { id:'JE-8805', date:'2024-05-26', account:'حسابات مدينة - الوطنية للنقل',debit:0,          credit:224000,  desc:'تسوية حساب العميل', ref:'INV-2404' },
    { id:'JE-8806', date:'2024-05-25', account:'مشتريات خامات - كربون أسود',  debit:680000,     credit:0,       desc:'استلام أمر شراء PO-503 كامل', ref:'PO-503' },
    { id:'JE-8806', date:'2024-05-25', account:'حسابات دائنة - كيماتك مصر',  debit:0,          credit:680000,  desc:'تسجيل مديونية المورد', ref:'PO-503' },
  ],

  // ---- الحسابات البنكية ----
  bankAccounts: [
    { id:'BNK-001', name:'بنك الأهلي المصري',    accountNo:'1234567890123', balance:2_840_500, currency:'ج.م', status:'نشط' },
    { id:'BNK-002', name:'بنك مصر - الرئيسي',   accountNo:'9876543210987', balance:1_125_200, currency:'ج.م', status:'نشط' },
    { id:'BNK-003', name:'بنك QNB - العملات',   accountNo:'5544332211009', balance:  245_000, currency:'USD', status:'نشط' },
    { id:'BNK-004', name:'بنك CIB - رواتب',     accountNo:'1122334455667', balance:  312_400, currency:'ج.م', status:'نشط' },
  ],

  // ---- الخزائن ----
  treasuryVaults: [
    { id:'V-001', name:'خزينة المصنع الرئيسية', balance: 185_400, currency:'ج.م', manager:'أ. عمر فوزي' },
    { id:'V-002', name:'خزينة المبيعات',        balance:  42_800, currency:'ج.م', manager:'أ. منى حسن' },
    { id:'V-003', name:'خزينة المشتريات',       balance:  28_500, currency:'ج.م', manager:'أ. كريم وليد' },
  ],

  // ---- الرواتب ----
  salaries: [
    { empId:'EMP-001', name:'م. محمد إبراهيم العمري',  basic:18000, housing:3600, transport:1000, deductions:900,  net:21700, status:'مصروف' },
    { empId:'EMP-002', name:'م. أحمد محمود سالم',      basic:14000, housing:2800, transport:800,  deductions:700,  net:16900, status:'مصروف' },
    { empId:'EMP-003', name:'م. سمير رضا خليل',        basic:12000, housing:2400, transport:700,  deductions:600,  net:14500, status:'مصروف' },
    { empId:'EMP-004', name:'أ. منى حسن فاروق',        basic:11000, housing:2200, transport:600,  deductions:550,  net:13250, status:'مصروف' },
    { empId:'EMP-005', name:'أ. كريم وليد صبري',       basic:10500, housing:2100, transport:600,  deductions:525,  net:12675, status:'مصروف' },
    { empId:'EMP-006', name:'أ. هند علي مصطفى',        basic:10000, housing:2000, transport:500,  deductions:500,  net:12000, status:'مصروف' },
    { empId:'EMP-007', name:'م. طارق سعيد حمدي',       basic: 9000, housing:1800, transport:500,  deductions:450,  net:10850, status:'مصروف' },
    { empId:'EMP-008', name:'م. ياسمين أحمد نور',      basic: 8800, housing:1760, transport:500,  deductions:440,  net:10620, status:'مصروف' },
    { empId:'EMP-009', name:'أ. عمر فوزي ناصر',        basic: 8500, housing:1700, transport:500,  deductions:425,  net:10275, status:'معلق' },
    { empId:'EMP-010', name:'أ. نور الدين جاد',         basic: 6500, housing:1300, transport:400,  deductions:325,  net: 7875, status:'مصروف' },
  ],

  // ---- بيانات الرسوم البيانية ----
  chartData: {
    monthlyProduction: {
      labels: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
      data:   [38500,  40200,   42800,  39600,  44500,  46000,  47200,  45800,   43200,    41500,   39800,   48720],
    },
    monthlySales: {
      labels: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
      revenue:[2800000,2950000,3100000,2780000,3845600,3200000,3450000,3680000, 3120000, 2950000, 2800000, 3200000],
      profit: [ 820000, 865000,  910000, 815000,1127400, 940000,1010000,1080000,  915000,  865000,  820000,  940000],
    },
    dailyProduction: {
      labels: ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'],
      data:   [1150,   1180,    1200,     1190,       1210,       1170],
    },
    rawMaterialConsumption: {
      labels: ['مطاط طبيعي','كربون أسود','مطاط SBR','أسلاك فولاذ','نسيج نايلون','أخرى'],
      data:   [38, 22, 18, 10, 8, 4],
    },
    cashFlow: {
      labels: ['يناير','فبراير','مارس','أبريل','مايو'],
      inflow: [3200000, 3400000, 3600000, 3100000, 3900000],
      outflow:[2400000, 2500000, 2700000, 2350000, 2780000],
    },
  },

  // ---- ميزان المراجعة ----
  trialBalance: [
    { account:'صندوق المصنع',             code:'1001', debit: 185400,    credit:0,          balance: 185400 },
    { account:'بنك الأهلي',               code:'1101', debit:2840500,    credit:0,          balance:2840500 },
    { account:'بنك مصر',                  code:'1102', debit:1125200,    credit:0,          balance:1125200 },
    { account:'حسابات مدينة - عملاء',    code:'1201', debit:1115000,    credit: 750000,    balance: 365000 },
    { account:'مخزون إطارات',             code:'1301', debit:7200000,    credit:5400000,    balance:1800000 },
    { account:'مخزون خامات',             code:'1302', debit:3800000,    credit:2900000,    balance: 900000 },
    { account:'آلات ومعدات',             code:'1501', debit:12500000,   credit:0,          balance:12500000 },
    { account:'مجمع إهلاك',              code:'1502', debit:0,          credit:3200000,    balance:-3200000 },
    { account:'حسابات دائنة - موردون',   code:'2001', debit: 820000,    credit:1850000,    balance:-1030000 },
    { account:'قروض بنكية',              code:'2101', debit:0,          credit:4500000,    balance:-4500000 },
    { account:'رأس المال',               code:'3001', debit:0,          credit:8000000,    balance:-8000000 },
    { account:'الأرباح المحتجزة',        code:'3101', debit:0,          credit:1800000,    balance:-1800000 },
    { account:'مبيعات إطارات',           code:'4001', debit:0,          credit:3845600,    balance:-3845600 },
    { account:'مشتريات الخامات',         code:'5001', debit:2140000,    credit:0,          balance:2140000 },
    { account:'رواتب الموظفين',          code:'5101', debit: 312000,    credit:0,          balance: 312000 },
    { account:'مصروفات التشغيل',         code:'5201', debit: 185000,    credit:0,          balance: 185000 },
    { account:'الكهرباء والمياه',         code:'5301', debit:  48000,    credit:0,          balance:  48000 },
    { account:'مصروفات الصيانة',         code:'5401', debit:  32000,    credit:0,          balance:  32000 },
  ],
};

/* ================================================
   CHART INSTANCES REGISTRY
================================================ */
const Charts = {
  instances: {},

  destroy(id) {
    if (this.instances[id]) {
      this.instances[id].destroy();
      delete this.instances[id];
    }
  },

  destroyAll() {
    Object.keys(this.instances).forEach(id => this.destroy(id));
  },

  defaults() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            font: { family: 'Cairo', size: 12 },
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim() || '#5c6e82',
          },
        },
        tooltip: {
          bodyFont: { family: 'Cairo' },
          titleFont: { family: 'Cairo', weight: '700' },
        },
      },
      scales: {
        x: {
          ticks: { font: { family: 'Cairo', size: 11 }, color: '#8fa3b1' },
          grid: { color: 'rgba(0,0,0,0.04)' },
        },
        y: {
          ticks: { font: { family: 'Cairo', size: 11 }, color: '#8fa3b1' },
          grid: { color: 'rgba(0,0,0,0.04)' },
        },
      },
    };
  },

  // Production Monthly Chart
  renderMonthlyProduction(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Data.chartData.monthlyProduction.labels,
        datasets: [{
          label: 'الإنتاج (قطعة)',
          data: Data.chartData.monthlyProduction.data,
          backgroundColor: 'rgba(30,95,168,0.75)',
          borderColor: 'rgba(30,95,168,1)',
          borderWidth: 2,
          borderRadius: 6,
          hoverBackgroundColor: 'rgba(45,140,255,0.85)',
        }],
      },
      options: { ...this.defaults(), plugins: { ...this.defaults().plugins, legend: { display: false } } },
    });
  },

  // Sales vs Profit Chart
  renderSalesProfit(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: Data.chartData.monthlySales.labels,
        datasets: [
          {
            label: 'الإيرادات',
            data: Data.chartData.monthlySales.revenue,
            borderColor: '#1e5fa8',
            backgroundColor: 'rgba(30,95,168,0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 4,
          },
          {
            label: 'الأرباح',
            data: Data.chartData.monthlySales.profit,
            borderColor: '#1dbe72',
            backgroundColor: 'rgba(29,190,114,0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 4,
          },
        ],
      },
      options: this.defaults(),
    });
  },

  // Raw Material Pie
  renderRawMaterialPie(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: Data.chartData.rawMaterialConsumption.labels,
        datasets: [{
          data: Data.chartData.rawMaterialConsumption.data,
          backgroundColor: ['#1e5fa8','#1dbe72','#f59e0b','#ef4444','#7c3aed','#06b6d4'],
          borderWidth: 2,
          borderColor: 'var(--bg-card)',
          hoverOffset: 8,
        }],
      },
      options: {
        ...this.defaults(),
        cutout: '65%',
        scales: {},
      },
    });
  },

  // Daily Production Bar
  renderDailyProduction(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Data.chartData.dailyProduction.labels,
        datasets: [{
          label: 'الإنتاج اليومي',
          data: Data.chartData.dailyProduction.data,
          backgroundColor: ['#1dbe72','#1dbe72','#1e5fa8','#1e5fa8','#1e5fa8','#f59e0b'],
          borderRadius: 8,
          borderWidth: 0,
        }],
      },
      options: { ...this.defaults(), plugins: { ...this.defaults().plugins, legend: { display: false } } },
    });
  },

  // Cash Flow Chart
  renderCashFlow(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Data.chartData.cashFlow.labels,
        datasets: [
          { label: 'التدفقات الداخلة', data: Data.chartData.cashFlow.inflow,  backgroundColor: 'rgba(29,190,114,0.75)', borderRadius: 5 },
          { label: 'التدفقات الخارجة', data: Data.chartData.cashFlow.outflow, backgroundColor: 'rgba(239,68,68,0.65)',  borderRadius: 5 },
        ],
      },
      options: this.defaults(),
    });
  },

  // Financial PnL Line
  renderPnL(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const expenses = Data.chartData.monthlySales.revenue.map((r, i) => r - Data.chartData.monthlySales.profit[i]);
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: Data.chartData.monthlySales.labels,
        datasets: [
          { label: 'الإيرادات', data: Data.chartData.monthlySales.revenue, borderColor: '#1e5fa8', backgroundColor: 'rgba(30,95,168,0.07)', fill: true, tension: 0.4, borderWidth: 2 },
          { label: 'المصروفات', data: expenses, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.07)', fill: true, tension: 0.4, borderWidth: 2 },
          { label: 'صافي الربح', data: Data.chartData.monthlySales.profit, borderColor: '#1dbe72', backgroundColor: 'rgba(29,190,114,0.07)', fill: true, tension: 0.4, borderWidth: 2 },
        ],
      },
      options: this.defaults(),
    });
  },
};

/* ================================================
   UI HELPERS
================================================ */
const UI = {
  fmt(n) { return Number(n).toLocaleString('ar-EG'); },
  fmtCurrency(n, sym = 'ج.م') { return `${Number(n).toLocaleString('ar-EG')} ${sym}`; },
  fmtPct(n) { return `${n}%`; },

  statusBadge(status) {
    const map = {
      'مدفوعة':'success','نشط':'success','تشغيل':'success','مكتمل':'success','مستلمة':'success','مصروف':'success',
      'جزئية':'warning','جارٍ':'info','قيد التنفيذ':'warning','صيانة':'warning','إجازة':'warning','معلق':'warning','منخفض':'warning',
      'معلقة':'danger','توقف':'danger','حرج':'danger',
      'مجدول':'primary',
    };
    const cls = map[status] || 'primary';
    return `<span class="status-badge badge-${cls}">${status}</span>`;
  },

  progressBar(pct, color = '#1e5fa8') {
    return `<div class="erp-progress" style="width:100px"><div class="erp-progress-bar" style="width:${pct}%;background:${color}"></div></div>`;
  },

  machineStatusDot(status) {
    const cls = { 'تشغيل': 'running', 'صيانة': 'maintenance', 'توقف': 'stopped' };
    return `<span class="machine-dot ${cls[status] || 'stopped'}"></span>`;
  },

  pageHeader(title, subtitle, icon, btns = '') {
    return `
    <div class="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
      <div class="d-flex align-items-center gap-3">
        <div class="stat-card-icon" style="width:52px;height:52px;font-size:24px;--card-accent:var(--accent-primary);--card-accent-bg:rgba(30,95,168,0.1)">
          <i class="bi ${icon}"></i>
        </div>
        <div>
          <h2 class="fw-800 mb-0" style="font-size:20px;color:var(--text-primary)">${title}</h2>
          <p class="text-muted-erp mb-0" style="font-size:13px">${subtitle}</p>
        </div>
      </div>
      <div class="d-flex gap-2 flex-wrap">${btns}</div>
    </div>`;
  },
};

/* ================================================
   PAGE RENDERERS
================================================ */
const Pages = {

  /* ==========================================
     DASHBOARD - ملخص عام
  ========================================== */
  'dashboard-overview'() {
    // // هنا يتم جلب بيانات لوحة التحكم من PHP API مستقبلاً
    // // fetch('api/dashboard.php').then(r=>r.json()).then(data => renderDashboard(data))
    const s = Data.dashboardStats;
    const statCards = [
      { label:'إجمالي الإنتاج (إطار)', value: UI.fmt(s.totalProduction), icon:'bi-circle-fill',     color:'#1e5fa8', bg:'rgba(30,95,168,0.1)',  badge:'+8.2%', up:true,  footer:'منذ بداية العام' },
      { label:'إجمالي المبيعات',        value: UI.fmtCurrency(s.totalSales),    icon:'bi-cash-stack',     color:'#1dbe72', bg:'rgba(29,190,114,0.1)', badge:'+12.4%',up:true,  footer:'شهر مايو 2024' },
      { label:'صافي الأرباح',           value: UI.fmtCurrency(s.totalProfit),   icon:'bi-graph-up-arrow', color:'#7c3aed', bg:'rgba(124,58,237,0.1)', badge:'+5.8%', up:true,  footer:'نسبة الربحية 29.3%' },
      { label:'إجمالي المصروفات',       value: UI.fmtCurrency(s.totalExpenses), icon:'bi-bar-chart-line', color:'#ef4444', bg:'rgba(239,68,68,0.1)',  badge:'+3.1%', up:false, footer:'متضمنة التشغيل' },
      { label:'عدد الموظفين',           value: UI.fmt(s.employees),             icon:'bi-people-fill',    color:'#06b6d4', bg:'rgba(6,182,212,0.1)',  badge:'+2',    up:true,  footer:'موظف فعال' },
      { label:'عدد العملاء',            value: UI.fmt(s.customers),             icon:'bi-person-check-fill',color:'#f59e0b',bg:'rgba(245,158,11,0.1)', badge:'+5',    up:true,  footer:'عميل نشط' },
      { label:'عدد الموردين',           value: UI.fmt(s.suppliers),             icon:'bi-truck',           color:'#f97316',bg:'rgba(249,115,22,0.1)', badge:'مستقر',up:true,  footer:'مورد معتمد' },
      { label:'المخزون الكلي',          value: UI.fmt(s.stockQty)+' قطعة',     icon:'bi-boxes',           color:'#1e5fa8', bg:'rgba(30,95,168,0.1)', badge:'كافٍ',  up:true,  footer:'إطارات جاهزة' },
      { label:'المواد الخام',           value: UI.fmt(s.rawMaterials)+' طن',   icon:'bi-box-seam-fill',   color:'#1dbe72', bg:'rgba(29,190,114,0.1)', badge:'تنبيه',up:false, footer:'بعض الأصناف منخفضة' },
      { label:'الطاقة الإنتاجية اليومية',value:UI.fmt(s.dailyCapacity)+' إطار',icon:'bi-gear-wide-connected',color:'#7c3aed',bg:'rgba(124,58,237,0.1)',badge:'97%', up:true, footer:'من الطاقة القصوى' },
    ];

    const cardsHTML = statCards.map(c => `
      <div class="col-xl-2 col-lg-3 col-md-4 col-6">
        <div class="stat-card" style="--card-accent:${c.color};--card-accent-bg:${c.bg}">
          <div class="stat-card-header">
            <div class="stat-card-icon"><i class="bi ${c.icon}"></i></div>
            <span class="stat-card-badge ${c.up ? 'badge-up' : 'badge-down'}">${c.up ? '▲' : '▼'} ${c.badge}</span>
          </div>
          <div class="stat-card-value">${c.value}</div>
          <div class="stat-card-label">${c.label}</div>
          <div class="stat-card-footer">${c.footer}</div>
        </div>
      </div>`).join('');

    // Last Invoices Table
    const invoiceRows = Data.salesInvoices.slice(0, 6).map(inv => `
      <tr>
        <td><span class="fw-600 text-primary">${inv.id}</span></td>
        <td>${inv.date}</td>
        <td>${inv.customer}</td>
        <td><span class="fw-600">${UI.fmtCurrency(inv.amount)}</span></td>
        <td>${UI.fmtCurrency(inv.paid)}</td>
        <td>${UI.statusBadge(inv.status)}</td>
      </tr>`).join('');

    // Last Production Orders
    const prodRows = Data.productionOrders.map(po => {
      const pct = po.qty > 0 ? Math.round(po.done / po.qty * 100) : 0;
      return `<tr>
        <td><span class="fw-600 text-primary">${po.id}</span></td>
        <td>${po.product}</td>
        <td>${UI.fmt(po.qty)}</td>
        <td>${UI.fmt(po.done)}</td>
        <td>${UI.progressBar(pct)} <small class="ms-2">${pct}%</small></td>
        <td>${po.line}</td>
        <td>${UI.statusBadge(po.status)}</td>
      </tr>`;
    }).join('');

    // Stock Alerts
    const alertItems = Data.rawMaterials.filter(m => m.status !== 'متاح').map(m => `
      <div class="alert-item">
        <div class="alert-item-icon ${m.status === 'حرج' ? 'bg-danger' : 'bg-warning'} bg-opacity-10 ${m.status === 'حرج' ? 'text-danger' : 'text-warning'}">
          <i class="bi ${m.status === 'حرج' ? 'bi-exclamation-octagon-fill' : 'bi-exclamation-triangle-fill'}"></i>
        </div>
        <div class="alert-item-body">
          <div class="alert-item-title">${m.name}</div>
          <div class="alert-item-desc">المتاح: ${UI.fmt(m.qty)} ${m.unit} — الحد الأدنى: ${UI.fmt(m.minQty)} ${m.unit}</div>
        </div>
        <div class="alert-item-time">${UI.statusBadge(m.status)}</div>
      </div>`).join('');

    // Machine Status Mini
    const machineItems = Data.machines.slice(0, 6).map(m => `
      <tr>
        <td><span class="fw-600">${m.name}</span></td>
        <td>${m.line}</td>
        <td><div class="machine-status">${UI.machineStatusDot(m.status)}<span>${m.status}</span></div></td>
        <td>${UI.progressBar(m.efficiency, m.status === 'تشغيل' ? '#1dbe72' : '#ef4444')} <small class="ms-1">${m.efficiency}%</small></td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('لوحة التحكم الرئيسية', 'نظرة شاملة على أداء مصنع الإطارات المتحدة', 'bi-grid-1x2-fill',
      `<button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-arrow-clockwise"></i> تحديث</button>
       <button class="btn-erp btn-erp-primary btn-erp-sm"><i class="bi bi-download"></i> تصدير PDF</button>`)}

    <!-- KPI Cards -->
    <div class="row g-3 mb-4">${cardsHTML}</div>

    <!-- Charts Row 1 -->
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title"><i class="bi bi-bar-chart-fill"></i> الإنتاج الشهري (إطار)</span>
            <div class="panel-actions">
              <span class="status-badge badge-success">2024</span>
            </div>
          </div>
          <div class="panel-body">
            <div class="chart-container" style="height:240px"><canvas id="chartMonthlyProd"></canvas></div>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-pie-chart-fill"></i> استهلاك الخامات</span></div>
          <div class="panel-body">
            <div class="chart-container" style="height:240px"><canvas id="chartRawMat"></canvas></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Row 2 -->
    <div class="row g-4 mb-4">
      <div class="col-lg-7">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-graph-up"></i> المبيعات والأرباح الشهرية</span></div>
          <div class="panel-body">
            <div class="chart-container" style="height:240px"><canvas id="chartSalesProfit"></canvas></div>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-calendar-day-fill"></i> الإنتاج اليومي (هذا الأسبوع)</span></div>
          <div class="panel-body">
            <div class="chart-container" style="height:240px"><canvas id="chartDailyProd"></canvas></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tables Row -->
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title"><i class="bi bi-receipt-cutoff"></i> آخر الفواتير</span>
            <button class="btn-erp btn-erp-outline btn-erp-sm" onclick="Router.navigate('sales-invoices')">عرض الكل</button>
          </div>
          <div class="panel-body p-0">
            <div class="table-responsive">
              <table class="erp-table">
                <thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>العميل</th><th>الإجمالي</th><th>المدفوع</th><th>الحالة</th></tr></thead>
                <tbody>${invoiceRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-exclamation-octagon-fill text-warning"></i> تنبيهات المخزون</span></div>
          <div class="panel-body">${alertItems || '<div class="empty-state"><i class="bi bi-check-circle-fill text-success"></i><p>لا توجد تنبيهات</p></div>'}</div>
        </div>
      </div>
    </div>

    <!-- Production Orders & Machines -->
    <div class="row g-4 mb-4">
      <div class="col-lg-7">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title"><i class="bi bi-clipboard2-check-fill"></i> أوامر الإنتاج النشطة</span>
            <button class="btn-erp btn-erp-outline btn-erp-sm" onclick="Router.navigate('production-orders')">عرض الكل</button>
          </div>
          <div class="panel-body p-0">
            <div class="table-responsive">
              <table class="erp-table">
                <thead><tr><th>الأمر</th><th>المنتج</th><th>المطلوب</th><th>المنتج</th><th>التقدم</th><th>الخط</th><th>الحالة</th></tr></thead>
                <tbody>${prodRows}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="panel">
          <div class="panel-header">
            <span class="panel-title"><i class="bi bi-cpu-fill"></i> حالة الماكينات</span>
            <button class="btn-erp btn-erp-outline btn-erp-sm" onclick="Router.navigate('production-machines')">عرض الكل</button>
          </div>
          <div class="panel-body p-0">
            <div class="table-responsive">
              <table class="erp-table">
                <thead><tr><th>الماكينة</th><th>الخط</th><th>الحالة</th><th>الكفاءة</th></tr></thead>
                <tbody>${machineItems}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     SALES - العملاء
  ========================================== */
  'sales-customers'() {
    // // هنا يتم جلب بيانات العملاء من PHP API مستقبلاً
    // // fetch('api/customers.php').then(r=>r.json()).then(data => renderCustomers(data))
    const rows = Data.customers.map(c => `
      <tr>
        <td><span class="fw-600 text-primary">${c.id}</span></td>
        <td><span class="fw-600">${c.name}</span></td>
        <td>${c.city}</td>
        <td>${c.contact}</td>
        <td>${UI.fmtCurrency(c.credit)}</td>
        <td class="${c.balance > 0 ? 'debit' : ''}">${UI.fmtCurrency(c.balance)}</td>
        <td>${UI.statusBadge(c.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-pencil"></i></button>
        </td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('إدارة العملاء', 'قائمة جميع العملاء وأرصدتهم', 'bi-people-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إضافة عميل</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${UI.fmt(Data.customers.length)}</div><div class="kpi-mini-label">إجمالي العملاء</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${Data.customers.filter(c=>c.status==='نشط').length}</div><div class="kpi-mini-label">عملاء نشطون</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(Data.customers.reduce((a,c)=>a+c.balance,0))}</div><div class="kpi-mini-label">إجمالي المديونية</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${UI.fmtCurrency(Data.customers.reduce((a,c)=>a+c.credit,0))}</div><div class="kpi-mini-label">إجمالي الحدود الائتمانية</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header">
        <span class="panel-title"><i class="bi bi-people-fill"></i> قائمة العملاء</span>
        <div class="panel-actions">
          <input type="text" class="erp-input" style="width:200px" placeholder="بحث عن عميل..." />
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-funnel"></i> تصفية</button>
        </div>
      </div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>اسم العميل</th><th>المدينة</th><th>التليفون</th><th>الحد الائتماني</th><th>الرصيد المستحق</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     SALES - الفواتير
  ========================================== */
  'sales-invoices'() {
    // // هنا يتم جلب فواتير المبيعات من PHP API
    // // fetch('api/invoices.php?type=sales')
    const rows = Data.salesInvoices.map(inv => `
      <tr>
        <td><span class="fw-700 text-primary">${inv.id}</span></td>
        <td>${inv.date}</td>
        <td>${inv.customer}</td>
        <td>${inv.items}</td>
        <td class="fw-700">${UI.fmtCurrency(inv.amount)}</td>
        <td class="credit">${UI.fmtCurrency(inv.paid)}</td>
        <td class="debit">${UI.fmtCurrency(inv.amount - inv.paid)}</td>
        <td>${UI.statusBadge(inv.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-printer"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
        </td>
      </tr>`).join('');

    const total = Data.salesInvoices.reduce((a, i) => a + i.amount, 0);
    const paid  = Data.salesInvoices.reduce((a, i) => a + i.paid, 0);

    return `
    ${UI.pageHeader('فواتير المبيعات', 'متابعة جميع فواتير المبيعات والمدفوعات', 'bi-receipt-cutoff',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> فاتورة جديدة</button>
       <button class="btn-erp btn-erp-outline"><i class="bi bi-download"></i> تصدير</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.salesInvoices.length}</div><div class="kpi-mini-label">إجمالي الفواتير</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(paid)}</div><div class="kpi-mini-label">إجمالي المحصّل</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(total - paid)}</div><div class="kpi-mini-label">إجمالي المتبقي</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${Data.salesInvoices.filter(i=>i.status==='معلقة').length}</div><div class="kpi-mini-label">فواتير معلقة</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-receipt-cutoff"></i> قائمة الفواتير</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>العميل</th><th>الأصناف</th><th>الإجمالي</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     INVENTORY - المنتجات
  ========================================== */
  'inventory-products'() {
    // // هنا يتم جلب قائمة المنتجات من PHP API
    // // fetch('api/products.php')
    const rows = Data.products.map(p => `
      <tr>
        <td><span class="fw-600 text-primary">${p.id}</span></td>
        <td><span class="fw-600">${p.name}</span></td>
        <td>${p.category}</td>
        <td class="fw-700">${UI.fmtCurrency(p.price)}</td>
        <td><span class="fw-700 ${p.stock < 300 ? 'text-warning' : 'text-success'}">${UI.fmt(p.stock)}</span> ${p.unit}</td>
        <td>${UI.statusBadge(p.stock < 300 ? 'منخفض' : 'متاح')}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-pencil"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-upc-scan"></i></button>
        </td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('المنتجات - الإطارات', 'قائمة جميع أصناف الإطارات المصنّعة', 'bi-circle-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إضافة منتج</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-circle-fill"></i> كتالوج الإطارات</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>اسم المنتج</th><th>الفئة</th><th>سعر الوحدة</th><th>المخزون</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     INVENTORY - الخامات
  ========================================== */
  'inventory-raws'() {
    // // هنا يتم جلب المواد الخام من PHP API
    // // fetch('api/raw-materials.php')
    const rows = Data.rawMaterials.map(m => {
      const pct = Math.min(100, Math.round(m.qty / (m.minQty * 3) * 100));
      return `<tr>
        <td><span class="fw-600 text-primary">${m.id}</span></td>
        <td><span class="fw-600">${m.name}</span></td>
        <td>${m.supplier}</td>
        <td class="fw-700 ${m.qty <= m.minQty ? 'text-danger' : 'text-success'}">${UI.fmt(m.qty)} ${m.unit}</td>
        <td>${UI.fmt(m.minQty)} ${m.unit}</td>
        <td>${UI.progressBar(pct, m.status === 'حرج' ? '#ef4444' : m.status === 'منخفض' ? '#f59e0b' : '#1dbe72')}</td>
        <td>${UI.fmtCurrency(m.price)}</td>
        <td>${UI.statusBadge(m.status)}</td>
      </tr>`;
    }).join('');

    return `
    ${UI.pageHeader('المواد الخام', 'متابعة مستويات الخامات المستخدمة في التصنيع', 'bi-box-seam-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إضافة خامة</button>
       <button class="btn-erp btn-erp-warning"><i class="bi bi-exclamation-triangle"></i> طلب شراء للناقص</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-box-seam-fill"></i> جرد المواد الخام</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>المادة</th><th>المورد</th><th>الكمية المتاحة</th><th>الحد الأدنى</th><th>نسبة التوفر</th><th>سعر الوحدة</th><th>الحالة</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     PRODUCTION - حالة الماكينات
  ========================================== */
  'production-machines'() {
    // // هنا يتم جلب بيانات الماكينات من PHP API مستقبلاً
    // // fetch('api/machines.php')
    const machineCards = Data.machines.map(m => `
      <div class="col-xl-3 col-lg-4 col-md-6">
        <div class="machine-card">
          <div class="d-flex align-items-start justify-content-between mb-3">
            <div>
              <div class="fw-700" style="font-size:13.5px">${m.name}</div>
              <div class="text-muted-erp" style="font-size:12px">${m.line} — ${m.id}</div>
            </div>
            <div class="machine-status gap-2">${UI.machineStatusDot(m.status)}<span class="fw-600" style="font-size:12px">${m.status}</span></div>
          </div>
          <div class="mb-2">
            <div class="d-flex justify-content-between mb-1"><small class="text-muted-erp">الكفاءة</small><small class="fw-600">${m.efficiency}%</small></div>
            ${UI.progressBar(m.efficiency, m.status === 'تشغيل' ? '#1dbe72' : m.status === 'صيانة' ? '#f59e0b' : '#ef4444')}
          </div>
          <div class="d-flex justify-content-between mt-3" style="font-size:11px;color:var(--text-muted)">
            <span>آخر صيانة: ${m.lastMaintenance}</span>
            <span>القادمة: ${m.nextMaintenance}</span>
          </div>
        </div>
      </div>`).join('');

    const running = Data.machines.filter(m => m.status === 'تشغيل').length;
    const maint   = Data.machines.filter(m => m.status === 'صيانة').length;
    const stopped = Data.machines.filter(m => m.status === 'توقف').length;
    const avgEff  = Math.round(Data.machines.filter(m=>m.efficiency>0).reduce((a,m)=>a+m.efficiency,0) / Data.machines.filter(m=>m.efficiency>0).length);

    return `
    ${UI.pageHeader('حالة الماكينات', 'مراقبة حالة وكفاءة جميع ماكينات الإنتاج', 'bi-cpu-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إضافة ماكينة</button>
       <button class="btn-erp btn-erp-outline"><i class="bi bi-tools"></i> طلب صيانة</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${running}</div><div class="kpi-mini-label">ماكينات تعمل</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${maint}</div><div class="kpi-mini-label">في الصيانة</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${stopped}</div><div class="kpi-mini-label">متوقفة</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${avgEff}%</div><div class="kpi-mini-label">متوسط الكفاءة</div></div></div>
    </div>
    <div class="row g-3">${machineCards}</div>`;
  },

  /* ==========================================
     PRODUCTION - أوامر الإنتاج
  ========================================== */
  'production-orders'() {
    // // هنا يتم جلب أوامر الإنتاج من PHP API
    // // fetch('api/production-orders.php')
    const rows = Data.productionOrders.map(po => {
      const pct = po.qty > 0 ? Math.round(po.done / po.qty * 100) : 0;
      return `<tr>
        <td><span class="fw-700 text-primary">${po.id}</span></td>
        <td><span class="fw-600">${po.product}</span></td>
        <td>${UI.fmt(po.qty)}</td>
        <td class="fw-700 text-success">${UI.fmt(po.done)}</td>
        <td>${UI.fmt(po.qty - po.done)}</td>
        <td>${UI.progressBar(pct)} <small class="ms-2 fw-600">${pct}%</small></td>
        <td>${po.line}</td>
        <td>${po.startDate}</td>
        <td>${po.endDate}</td>
        <td>${UI.statusBadge(po.status)}</td>
      </tr>`;
    }).join('');

    return `
    ${UI.pageHeader('أوامر الإنتاج', 'متابعة وتتبع جميع أوامر التصنيع', 'bi-clipboard2-check-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> أمر إنتاج جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-clipboard2-check-fill"></i> قائمة أوامر الإنتاج</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>رقم الأمر</th><th>المنتج</th><th>المطلوب</th><th>المنجز</th><th>المتبقي</th><th>التقدم</th><th>خط الإنتاج</th><th>تاريخ البدء</th><th>تاريخ الانتهاء</th><th>الحالة</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     PURCHASES - الموردون
  ========================================== */
  'purchases-suppliers'() {
    // // هنا يتم جلب بيانات الموردين من PHP API
    // // fetch('api/suppliers.php')
    const rows = Data.suppliers.map(s => `
      <tr>
        <td><span class="fw-600 text-primary">${s.id}</span></td>
        <td><span class="fw-600">${s.name}</span></td>
        <td>${s.country}</td>
        <td>${s.contact}</td>
        <td class="debit fw-700">${UI.fmtCurrency(s.balance)}</td>
        <td>${UI.statusBadge(s.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-file-earmark-plus"></i></button>
        </td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('الموردون', 'إدارة قائمة موردي الخامات والمواد', 'bi-truck',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إضافة مورد</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.suppliers.length}</div><div class="kpi-mini-label">إجمالي الموردين</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(Data.suppliers.reduce((a,s)=>a+s.balance,0))}</div><div class="kpi-mini-label">إجمالي المستحقات</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-success">${Data.suppliers.filter(s=>s.status==='نشط').length}</div><div class="kpi-mini-label">موردون نشطون</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-truck"></i> قائمة الموردين</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>اسم المورد</th><th>الدولة</th><th>التواصل</th><th>الرصيد المستحق</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     PURCHASES - أوامر الشراء
  ========================================== */
  'purchases-orders'() {
    const rows = Data.purchaseOrders.map(po => `
      <tr>
        <td><span class="fw-700 text-primary">${po.id}</span></td>
        <td>${po.date}</td>
        <td>${po.supplier}</td>
        <td>${po.material}</td>
        <td class="fw-700">${UI.fmtCurrency(po.amount)}</td>
        <td>${UI.statusBadge(po.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-printer"></i></button>
        </td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('أوامر الشراء', 'متابعة طلبات شراء المواد والخامات', 'bi-file-earmark-plus-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> أمر شراء جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-file-earmark-plus-fill"></i> قائمة أوامر الشراء</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>رقم الأمر</th><th>التاريخ</th><th>المورد</th><th>المادة</th><th>القيمة</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     HR - الموظفون
  ========================================== */
  'hr-employees'() {
    // // هنا يتم جلب بيانات الموظفين من PHP API
    // // fetch('api/employees.php')
    const rows = Data.employees.map(e => `
      <tr>
        <td><span class="fw-600 text-primary">${e.id}</span></td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#1e5fa8,#2d8cff);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex-shrink:0">
              ${e.name.charAt(3) || 'م'}
            </div>
            <span class="fw-600">${e.name}</span>
          </div>
        </td>
        <td>${e.dept}</td>
        <td>${e.position}</td>
        <td class="fw-700 text-success">${UI.fmtCurrency(e.salary)}</td>
        <td>${e.joinDate}</td>
        <td>${UI.statusBadge(e.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-pencil"></i></button>
        </td>
      </tr>`).join('');

    const depts = [...new Set(Data.employees.map(e => e.dept))];
    const deptStats = depts.map(d => `<div class="col"><div class="kpi-mini">
      <div class="kpi-mini-value text-primary">${Data.employees.filter(e=>e.dept===d).length}</div>
      <div class="kpi-mini-label">${d}</div></div></div>`).join('');

    return `
    ${UI.pageHeader('الموظفون', 'إدارة بيانات موظفي المصنع', 'bi-people-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> موظف جديد</button>`)}
    <div class="row g-3 mb-4">${deptStats}</div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-people-fill"></i> كشف الموظفين</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>الموظف</th><th>القسم</th><th>الوظيفة</th><th>الراتب</th><th>تاريخ التعيين</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     HR - الرواتب
  ========================================== */
  'hr-salaries'() {
    // // هنا يتم جلب وحفظ بيانات الرواتب من PHP
    // // fetch('api/salaries.php?month=2024-05')
    const rows = Data.salaries.map(s => `
      <tr>
        <td><span class="fw-600">${s.empId}</span></td>
        <td class="fw-600">${s.name}</td>
        <td>${UI.fmtCurrency(s.basic)}</td>
        <td class="text-success">${UI.fmtCurrency(s.housing)}</td>
        <td class="text-info">${UI.fmtCurrency(s.transport)}</td>
        <td class="text-danger">- ${UI.fmtCurrency(s.deductions)}</td>
        <td class="fw-800 text-primary" style="font-size:14px">${UI.fmtCurrency(s.net)}</td>
        <td>${UI.statusBadge(s.status)}</td>
      </tr>`).join('');

    const totalNet = Data.salaries.reduce((a, s) => a + s.net, 0);

    return `
    ${UI.pageHeader('كشف الرواتب', 'رواتب موظفي مصنع الإطارات المتحدة - مايو 2024', 'bi-cash-stack',
      `<button class="btn-erp btn-erp-success"><i class="bi bi-check2-all"></i> صرف الرواتب</button>
       <button class="btn-erp btn-erp-outline"><i class="bi bi-printer"></i> طباعة الكشف</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.salaries.length}</div><div class="kpi-mini-label">عدد الموظفين</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(totalNet)}</div><div class="kpi-mini-label">إجمالي صافي الرواتب</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${UI.fmtCurrency(Data.salaries.reduce((a,s)=>a+s.deductions,0))}</div><div class="kpi-mini-label">إجمالي الخصومات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">${Data.salaries.filter(s=>s.status==='مصروف').length}</div><div class="kpi-mini-label">رواتب مصروفة</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-cash-stack"></i> كشف الرواتب - مايو 2024</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>الموظف</th><th>الراتب الأساسي</th><th>بدل السكن</th><th>بدل النقل</th><th>الخصومات</th><th>صافي الراتب</th><th>الحالة</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     BANKS - الحسابات البنكية
  ========================================== */
  'banks-accounts'() {
    // // هنا يتم جلب أرصدة البنوك من PHP API
    // // fetch('api/bank-accounts.php')
    const bankCards = Data.bankAccounts.map(b => `
      <div class="col-lg-6">
        <div class="stat-card" style="--card-accent:#1e5fa8;--card-accent-bg:rgba(30,95,168,0.07)">
          <div class="stat-card-header">
            <div class="d-flex align-items-center gap-3">
              <div class="stat-card-icon"><i class="bi bi-bank2"></i></div>
              <div>
                <div class="fw-700" style="font-size:15px">${b.name}</div>
                <div class="text-muted-erp" style="font-size:12px">رقم الحساب: ${b.accountNo}</div>
              </div>
            </div>
            ${UI.statusBadge(b.status)}
          </div>
          <div class="stat-card-value mt-2">${UI.fmtCurrency(b.balance, b.currency)}</div>
          <div class="stat-card-label">الرصيد الحالي</div>
          <div class="stat-card-footer d-flex gap-2 mt-2">
            <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-send"></i> تحويل</button>
            <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-file-earmark-ruled"></i> كشف حساب</button>
          </div>
        </div>
      </div>`).join('');

    const totalEGP = Data.bankAccounts.filter(b => b.currency === 'ج.م').reduce((a, b) => a + b.balance, 0);
    return `
    ${UI.pageHeader('الحسابات البنكية', 'متابعة أرصدة حسابات المصنع البنكية', 'bi-bank2',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> حساب جديد</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.bankAccounts.length}</div><div class="kpi-mini-label">عدد الحسابات</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(totalEGP)}</div><div class="kpi-mini-label">إجمالي الأرصدة (ج.م)</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-info">${UI.fmtCurrency(245000, 'USD')}</div><div class="kpi-mini-label">رصيد العملات الأجنبية</div></div></div>
    </div>
    <div class="row g-4">${bankCards}</div>`;
  },

  /* ==========================================
     TREASURY - الخزائن
  ========================================== */
  'treasury-vaults'() {
    const vaultCards = Data.treasuryVaults.map(v => `
      <div class="col-lg-4">
        <div class="stat-card" style="--card-accent:#7c3aed;--card-accent-bg:rgba(124,58,237,0.08)">
          <div class="stat-card-header">
            <div class="stat-card-icon" style="--card-accent:#7c3aed;--card-accent-bg:rgba(124,58,237,0.1)"><i class="bi bi-safe-fill"></i></div>
            <span class="status-badge badge-success">نشطة</span>
          </div>
          <div class="stat-card-value">${UI.fmtCurrency(v.balance)}</div>
          <div class="stat-card-label">${v.name}</div>
          <div class="stat-card-footer">
            <i class="bi bi-person-fill me-1"></i> ${v.manager}
            <span class="ms-3">${v.id}</span>
          </div>
        </div>
      </div>`).join('');

    return `
    ${UI.pageHeader('الخزائن', 'إدارة خزائن المصنع والأرصدة النقدية', 'bi-safe2-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> إيداع نقدي</button>
       <button class="btn-erp btn-erp-danger"><i class="bi bi-dash-circle"></i> سحب نقدي</button>`)}
    <div class="row g-4 mb-4">${vaultCards}</div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-journal-text"></i> آخر العمليات النقدية</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>التاريخ</th><th>البيان</th><th>الخزينة</th><th>إيداع</th><th>سحب</th><th>الرصيد</th></tr></thead>
            <tbody>
              <tr><td>2024-05-28</td><td>تحصيل فاتورة INV-2401</td><td>خزينة المبيعات</td><td class="credit">85,440 ج.م</td><td>—</td><td class="fw-700">128,240 ج.م</td></tr>
              <tr><td>2024-05-27</td><td>دفع فاتورة كهرباء</td><td>خزينة المصنع الرئيسية</td><td>—</td><td class="debit">48,000 ج.م</td><td class="fw-700">185,400 ج.م</td></tr>
              <tr><td>2024-05-27</td><td>مصاريف نثرية - إدارة</td><td>خزينة المصنع الرئيسية</td><td>—</td><td class="debit">3,200 ج.م</td><td class="fw-700">233,400 ج.م</td></tr>
              <tr><td>2024-05-26</td><td>تحويل من البنك الأهلي</td><td>خزينة المصنع الرئيسية</td><td class="credit">200,000 ج.م</td><td>—</td><td class="fw-700">236,600 ج.م</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     LEDGER - القيود اليومية
  ========================================== */
  'ledger-entries'() {
    // // هنا يتم جلب وحفظ القيود اليومية داخل MySQL باستخدام PHP
    // // fetch('api/journal-entries.php')
    const rows = Data.journalEntries.map(e => `
      <tr>
        <td><span class="fw-600 text-primary">${e.id}</span></td>
        <td>${e.date}</td>
        <td>${e.account}</td>
        <td class="${e.debit > 0 ? 'debit' : 'text-muted-erp'}">${e.debit > 0 ? UI.fmtCurrency(e.debit) : '—'}</td>
        <td class="${e.credit > 0 ? 'credit' : 'text-muted-erp'}">${e.credit > 0 ? UI.fmtCurrency(e.credit) : '—'}</td>
        <td>${e.desc}</td>
        <td><span class="fw-500 text-muted-erp" style="font-size:12px">${e.ref}</span></td>
      </tr>`).join('');

    const totalDebit  = Data.journalEntries.reduce((a, e) => a + e.debit, 0);
    const totalCredit = Data.journalEntries.reduce((a, e) => a + e.credit, 0);

    return `
    ${UI.pageHeader('القيود اليومية', 'سجل جميع القيود المحاسبية اليومية', 'bi-pencil-square',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> قيد جديد</button>
       <button class="btn-erp btn-erp-outline"><i class="bi bi-printer"></i> طباعة</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.journalEntries.length}</div><div class="kpi-mini-label">عدد القيود</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value debit">${UI.fmtCurrency(totalDebit)}</div><div class="kpi-mini-label">إجمالي المدين</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value credit">${UI.fmtCurrency(totalCredit)}</div><div class="kpi-mini-label">إجمالي الدائن</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-pencil-square"></i> دفتر القيود اليومية</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>رقم القيد</th><th>التاريخ</th><th>الحساب</th><th>مدين</th><th>دائن</th><th>البيان</th><th>المرجع</th></tr></thead>
            <tbody>${rows}</tbody>
            <tfoot>
              <tr style="background:var(--bg-primary);font-weight:800">
                <td colspan="3" class="text-center fw-700">الإجمالي</td>
                <td class="debit">${UI.fmtCurrency(totalDebit)}</td>
                <td class="credit">${UI.fmtCurrency(totalCredit)}</td>
                <td colspan="2"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     LEDGER - ميزان المراجعة
  ========================================== */
  'ledger-trial-balance'() {
    // // هنا يتم جلب ميزان المراجعة من PHP API
    // // fetch('api/trial-balance.php')
    const rows = Data.trialBalance.map(t => `
      <tr>
        <td><span class="fw-600 text-primary">${t.code}</span></td>
        <td class="fw-600">${t.account}</td>
        <td class="debit">${UI.fmtCurrency(t.debit)}</td>
        <td class="credit">${UI.fmtCurrency(t.credit)}</td>
        <td class="${t.balance >= 0 ? 'debit' : 'credit'} fw-700">${UI.fmtCurrency(Math.abs(t.balance))} ${t.balance >= 0 ? '(م)' : '(د)'}</td>
      </tr>`).join('');

    const totD = Data.trialBalance.reduce((a, t) => a + t.debit, 0);
    const totC = Data.trialBalance.reduce((a, t) => a + t.credit, 0);

    return `
    ${UI.pageHeader('ميزان المراجعة', 'تقرير ميزان المراجعة للفترة الحالية', 'bi-balance-scale',
      `<button class="btn-erp btn-erp-outline"><i class="bi bi-printer"></i> طباعة</button>
       <button class="btn-erp btn-erp-primary"><i class="bi bi-download"></i> تصدير Excel</button>`)}
    <div class="panel">
      <div class="panel-header">
        <span class="panel-title"><i class="bi bi-balance-scale"></i> ميزان المراجعة - مايو 2024</span>
        <span class="${Math.abs(totD - totC) < 1 ? 'status-badge badge-success' : 'status-badge badge-danger'}">${Math.abs(totD - totC) < 1 ? '✓ ميزان متوازن' : '✗ غير متوازن'}</span>
      </div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>كود الحساب</th><th>اسم الحساب</th><th>مجموع المدين</th><th>مجموع الدائن</th><th>الرصيد</th></tr></thead>
            <tbody>${rows}</tbody>
            <tfoot>
              <tr style="background:var(--bg-primary)">
                <td colspan="2" class="fw-800 text-center">الإجماليات</td>
                <td class="debit fw-800">${UI.fmtCurrency(totD)}</td>
                <td class="credit fw-800">${UI.fmtCurrency(totC)}</td>
                <td class="fw-800">${totD === totC ? '✓ متوازن' : 'غير متوازن'}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     LEDGER - كشف حساب عملاء
  ========================================== */
  'ledger-customer-statement'() {
    // // هنا يتم جلب كشف حساب العميل المحدد من PHP
    // // fetch(`api/customer-statement.php?id=${customerId}`)
    const rows = Data.customers.map(c => `
      <tr>
        <td><span class="fw-600 text-primary">${c.id}</span></td>
        <td class="fw-600">${c.name}</td>
        <td>${c.city}</td>
        <td class="fw-700">${UI.fmtCurrency(Data.salesInvoices.filter(i=>i.customer===c.name).reduce((a,i)=>a+i.amount,0))}</td>
        <td class="credit fw-700">${UI.fmtCurrency(Data.salesInvoices.filter(i=>i.customer===c.name).reduce((a,i)=>a+i.paid,0))}</td>
        <td class="${c.balance>0?'debit':'credit'} fw-800">${UI.fmtCurrency(c.balance)}</td>
        <td>${UI.statusBadge(c.balance > 0 ? 'مدين' : 'مسوّى')}</td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('كشف حساب العملاء', 'متابعة أرصدة وحركة حسابات العملاء', 'bi-person-lines-fill',
      `<button class="btn-erp btn-erp-outline"><i class="bi bi-printer"></i> طباعة الكشف</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-person-lines-fill"></i> أرصدة حسابات العملاء</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>اسم العميل</th><th>المدينة</th><th>إجمالي الفواتير</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     LEDGER - كشف حساب موردين
  ========================================== */
  'ledger-supplier-statement'() {
    // // هنا يتم جلب كشف حساب المورد من PHP
    // // fetch(`api/supplier-statement.php?id=${supplierId}`)
    const rows = Data.suppliers.map(s => {
      const totalOrders = Data.purchaseOrders.filter(po => po.supplier === s.name).reduce((a, po) => a + po.amount, 0);
      return `<tr>
        <td><span class="fw-600 text-primary">${s.id}</span></td>
        <td class="fw-600">${s.name}</td>
        <td>${s.country}</td>
        <td class="fw-700">${UI.fmtCurrency(totalOrders)}</td>
        <td class="credit fw-700">${UI.fmtCurrency(totalOrders - s.balance)}</td>
        <td class="debit fw-800">${UI.fmtCurrency(s.balance)}</td>
        <td>${UI.statusBadge(s.balance > 0 ? 'دائن' : 'مسوّى')}</td>
      </tr>`;
    }).join('');

    return `
    ${UI.pageHeader('كشف حساب الموردين', 'متابعة أرصدة وحركة حسابات الموردين', 'bi-truck',
      `<button class="btn-erp btn-erp-outline"><i class="bi bi-printer"></i> طباعة الكشف</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-truck"></i> أرصدة حسابات الموردين</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>اسم المورد</th><th>الدولة</th><th>إجمالي المشتريات</th><th>المدفوع</th><th>المستحق</th><th>الحالة</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     LEDGER - التقارير المالية
  ========================================== */
  'ledger-financial-reports'() {
    // // هنا يتم جلب التقارير المالية من PHP API
    // // fetch('api/financial-reports.php?year=2024')
    const totalRev  = Data.chartData.monthlySales.revenue.reduce((a, v) => a + v, 0);
    const totalProf = Data.chartData.monthlySales.profit.reduce((a, v) => a + v, 0);
    const totalExp  = totalRev - totalProf;
    const profitPct = ((totalProf / totalRev) * 100).toFixed(1);

    const metrics = [
      { label:'إجمالي الإيرادات',         value: UI.fmtCurrency(totalRev),   icon:'bi-arrow-up-circle-fill',   color:'text-success' },
      { label:'إجمالي المصروفات',          value: UI.fmtCurrency(totalExp),   icon:'bi-arrow-down-circle-fill', color:'text-danger'  },
      { label:'صافي الربح',               value: UI.fmtCurrency(totalProf),  icon:'bi-graph-up-arrow',          color:'text-primary' },
      { label:'هامش الربح',               value: `${profitPct}%`,            icon:'bi-percent',                 color:'text-info'    },
      { label:'إجمالي الأصول (تقديري)',   value: UI.fmtCurrency(28_350_000), icon:'bi-building-fill',           color:'text-purple'  },
      { label:'إجمالي المطلوبات',          value: UI.fmtCurrency(7_380_000),  icon:'bi-exclamation-circle',     color:'text-warning' },
      { label:'حقوق الملكية',             value: UI.fmtCurrency(20_970_000), icon:'bi-shield-check-fill',       color:'text-success' },
      { label:'العائد على الأصول (ROA)',  value:'11.2%',                      icon:'bi-bar-chart-steps',        color:'text-info'    },
    ];

    const metricsHTML = metrics.map(m => `
      <div class="col-xl-3 col-md-4 col-6">
        <div class="finance-metric">
          <div>
            <div class="finance-metric-label">${m.label}</div>
            <div class="finance-metric-value ${m.color}">${m.value}</div>
          </div>
          <i class="bi ${m.icon} ${m.color}" style="font-size:24px;opacity:0.7"></i>
        </div>
      </div>`).join('');

    return `
    ${UI.pageHeader('التقارير المالية', 'تقارير الأرباح والخسائر والمركز المالي', 'bi-pie-chart-fill',
      `<button class="btn-erp btn-erp-outline"><i class="bi bi-download"></i> تصدير PDF</button>
       <button class="btn-erp btn-erp-primary"><i class="bi bi-printer"></i> طباعة</button>`)}

    <div class="section-title">المؤشرات المالية الرئيسية</div>
    <div class="row g-3 mb-4">${metricsHTML}</div>

    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-graph-up"></i> تقرير الأرباح والخسائر الشهري</span></div>
          <div class="panel-body">
            <div class="chart-container" style="height:280px"><canvas id="chartPnL"></canvas></div>
          </div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> التدفقات النقدية</span></div>
          <div class="panel-body">
            <div class="chart-container" style="height:280px"><canvas id="chartCashFlow"></canvas></div>
          </div>
        </div>
      </div>
    </div>

    <!-- P&L Summary Table -->
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> ملخص قائمة الدخل - 2024</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>البند</th><th>يناير</th><th>فبراير</th><th>مارس</th><th>أبريل</th><th>مايو</th><th>الإجمالي</th></tr></thead>
            <tbody>
              <tr>
                <td class="fw-700">إيرادات المبيعات</td>
                ${Data.chartData.monthlySales.revenue.slice(0,5).map(v=>`<td class="credit">${UI.fmtCurrency(v)}</td>`).join('')}
                <td class="credit fw-800">${UI.fmtCurrency(Data.chartData.monthlySales.revenue.slice(0,5).reduce((a,v)=>a+v,0))}</td>
              </tr>
              <tr>
                <td class="fw-700">تكلفة الإنتاج</td>
                ${Data.chartData.monthlySales.revenue.slice(0,5).map((v,i)=>`<td class="debit">${UI.fmtCurrency(Math.round((v-Data.chartData.monthlySales.profit[i])*0.7))}</td>`).join('')}
                <td class="debit fw-800">—</td>
              </tr>
              <tr>
                <td class="fw-700">المصروفات التشغيلية</td>
                ${Data.chartData.monthlySales.revenue.slice(0,5).map((v,i)=>`<td class="debit">${UI.fmtCurrency(Math.round((v-Data.chartData.monthlySales.profit[i])*0.3))}</td>`).join('')}
                <td class="debit fw-800">—</td>
              </tr>
              <tr style="background:rgba(30,95,168,0.05)">
                <td class="fw-800">صافي الربح</td>
                ${Data.chartData.monthlySales.profit.slice(0,5).map(v=>`<td class="fw-800 credit">${UI.fmtCurrency(v)}</td>`).join('')}
                <td class="fw-800 credit">${UI.fmtCurrency(Data.chartData.monthlySales.profit.slice(0,5).reduce((a,v)=>a+v,0))}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     SETTINGS - المستخدمون
  ========================================== */
  'settings-users'() {
    // // هنا يتم جلب بيانات المستخدمين من PHP مع التحقق من الصلاحيات
    // // fetch('api/users.php') - محمي بـ JWT أو Session Authentication
    const users = [
      { id:'U-001', name:'م. محمد إبراهيم العمري', email:'m.omari@tyrecorp.eg',    role:'مدير عام',    lastLogin:'2024-05-28 08:15', status:'نشط' },
      { id:'U-002', name:'أ. منى حسن فاروق',       email:'m.hassan@tyrecorp.eg',   role:'مدير مبيعات', lastLogin:'2024-05-28 09:30', status:'نشط' },
      { id:'U-003', name:'م. أحمد محمود سالم',     email:'a.salem@tyrecorp.eg',    role:'مدير إنتاج',  lastLogin:'2024-05-27 14:00', status:'نشط' },
      { id:'U-004', name:'أ. عمر فوزي ناصر',       email:'o.nasser@tyrecorp.eg',   role:'محاسب',       lastLogin:'2024-05-28 10:00', status:'نشط' },
      { id:'U-005', name:'أ. هند علي مصطفى',       email:'h.ali@tyrecorp.eg',      role:'موارد بشرية', lastLogin:'2024-05-26 11:20', status:'نشط' },
      { id:'U-006', name:'فني. جمال عبد الحميد',   email:'g.hamid@tyrecorp.eg',    role:'مشغّل',       lastLogin:'2024-05-28 07:00', status:'معلق' },
    ];

    const rows = users.map(u => `
      <tr>
        <td><span class="fw-600 text-primary">${u.id}</span></td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#1e5fa8,#2d8cff);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center">
              ${u.name.charAt(3)||'م'}
            </div>
            <div>
              <div class="fw-600" style="font-size:13px">${u.name}</div>
              <div style="font-size:11px;color:var(--text-muted)">${u.email}</div>
            </div>
          </div>
        </td>
        <td><span class="status-badge badge-primary">${u.role}</span></td>
        <td style="font-size:12px;color:var(--text-muted)">${u.lastLogin}</td>
        <td>${UI.statusBadge(u.status)}</td>
        <td>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-pencil"></i></button>
          <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-shield-lock"></i></button>
        </td>
      </tr>`).join('');

    return `
    ${UI.pageHeader('إدارة المستخدمين', 'إضافة وتعديل حسابات مستخدمي النظام', 'bi-person-gear',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> مستخدم جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-people-fill"></i> قائمة المستخدمين</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>الكود</th><th>المستخدم</th><th>الدور</th><th>آخر دخول</th><th>الحالة</th><th>إجراءات</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* dashboard-production-stats */
  'dashboard-production-stats'() {
    return `
    ${UI.pageHeader('إحصائيات الإنتاج','تحليل شامل لأداء خطوط الإنتاج','bi-bar-chart-fill',
      `<button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-download"></i> تصدير</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${UI.fmt(48720)}</div><div class="kpi-mini-label">إجمالي الإنتاج (إطار)</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">1,180</div><div class="kpi-mini-label">متوسط الإنتاج اليومي</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">312</div><div class="kpi-mini-label">إجمالي الهالك (إطار)</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">97.8%</div><div class="kpi-mini-label">نسبة اجتياز الجودة</div></div></div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> الإنتاج الشهري 2024</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartProdStats"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-pie-chart-fill"></i> توزيع الإنتاج</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartProdCat"></canvas></div></div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> تفاصيل الإنتاج حسب المنتج</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>المنتج</th><th>الفئة</th><th>الإنتاج الشهري</th><th>الهدف</th><th>نسبة التحقيق</th><th>الهالك</th></tr></thead>
        <tbody>
          ${Data.products.map(p => {
            const prod = Math.round(p.stock * 0.4 + 800);
            const target = prod + Math.round(100);
            const pct = Math.round(prod / target * 100);
            const waste = Math.round(prod * 0.006);
            return `<tr>
              <td class="fw-600">${p.name}</td><td>${p.category}</td>
              <td class="fw-700 text-success">${UI.fmt(prod)}</td>
              <td>${UI.fmt(target)}</td>
              <td>${UI.progressBar(pct, pct >= 95 ? '#1dbe72' : '#f59e0b')} <small class="ms-1">${pct}%</small></td>
              <td class="text-warning">${waste}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'dashboard-alerts'() {
    const alerts = [
      {level:'خطر',    icon:'bi-exclamation-octagon-fill', color:'danger',  title:'نقص حرج في المطاط الطبيعي',      desc:'الكمية 48 طن أقل من الحد الأدنى 50 طن - يلزم طلب شراء فوري',    time:'منذ 15 دقيقة', dept:'المخزون'},
      {level:'تحذير',  icon:'bi-exclamation-triangle-fill',color:'warning', title:'ماكينة الفلكنة 3 في الصيانة',     desc:'توقف غير مخطط - طاقم الصيانة يعمل على الإصلاح',               time:'منذ 1 ساعة',   dept:'الإنتاج'},
      {level:'تحذير',  icon:'bi-exclamation-triangle-fill',color:'warning', title:'نسيج نايلون منخفض المخزون',       desc:'الكمية 18 طن دون الحد الأدنى 20 طن',                          time:'منذ 2 ساعة',   dept:'المخزون'},
      {level:'معلومة', icon:'bi-info-circle-fill',         color:'info',    title:'فاتورة INV-2402 معلقة منذ يومين', desc:'مجموعة الدلتا - 57,600 ج.م - يلزم المتابعة',                  time:'منذ يومين',    dept:'المبيعات'},
      {level:'نجاح',   icon:'bi-check-circle-fill',        color:'success', title:'أمر الإنتاج WO-1101 مكتمل',       desc:'إنتاج 480 إطار 185/65R15 - نسبة الجودة 98.5%',               time:'منذ 30 دقيقة', dept:'الإنتاج'},
    ];
    return `
    ${UI.pageHeader('تنبيهات المصنع','مركز متابعة جميع التنبيهات والإشعارات','bi-exclamation-triangle-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">1</div><div class="kpi-mini-label">تنبيهات خطر</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">2</div><div class="kpi-mini-label">تحذيرات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">1</div><div class="kpi-mini-label">معلومات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">1</div><div class="kpi-mini-label">إشعارات نجاح</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-bell-fill"></i> قائمة التنبيهات</span></div>
      <div class="panel-body">
        ${alerts.map(a => `
          <div class="alert-item mb-2" style="border-right:4px solid var(--accent-${a.color})">
            <div class="alert-item-icon" style="background:rgba(0,0,0,0.05)"><i class="bi ${a.icon} text-${a.color}"></i></div>
            <div class="alert-item-body">
              <div class="alert-item-title">${a.title}</div>
              <div class="alert-item-desc">${a.desc}</div>
              <small class="text-muted-erp">القسم: ${a.dept}</small>
            </div>
            <div class="d-flex flex-column align-items-end gap-2">
              ${UI.statusBadge(a.level)}
              <small class="text-muted-erp">${a.time}</small>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  },

  'dashboard-today'() {
    return `
    ${UI.pageHeader('أداء اليوم','الثلاثاء 28 مايو 2024','bi-calendar-check-fill')}
    <div class="row g-3 mb-4">
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-success">1,180</div><div class="kpi-mini-label">إطار مُنتج</div></div></div>
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-primary">1,200</div><div class="kpi-mini-label">الهدف اليومي</div></div></div>
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-info">98.3%</div><div class="kpi-mini-label">نسبة الجودة</div></div></div>
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-warning">7</div><div class="kpi-mini-label">إطار هالك</div></div></div>
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(142500)}</div><div class="kpi-mini-label">مبيعات اليوم</div></div></div>
      <div class="col-xl-2 col-md-4 col-6"><div class="kpi-mini"><div class="kpi-mini-value text-purple">364</div><div class="kpi-mini-label">موظف حاضر</div></div></div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-clock-history"></i> الإنتاج بالساعة</span></div>
          <div class="panel-body"><div class="chart-container" style="height:230px"><canvas id="chartTodayHour"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-columns-gap"></i> أداء الخطوط</span></div>
          <div class="panel-body">
            ${[{name:'خط A',done:415,target:420,color:'#1dbe72'},{name:'خط B',done:402,target:420,color:'#1e5fa8'},{name:'خط C',done:290,target:360,color:'#f59e0b'}].map(l=>`
              <div class="mb-4">
                <div class="d-flex justify-content-between mb-1">
                  <span class="fw-600">${l.name}</span>
                  <span class="fw-700" style="color:${l.color}">${l.done}/${l.target}</span>
                </div>
                ${UI.progressBar(Math.round(l.done/l.target*100),l.color)}
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  'sales-quotes'() {
    const quotes = [
      {id:'QT-301',date:'2024-05-28',customer:'مؤسسة النور للسيارات',    items:20,amount:128000,valid:'2024-06-28',status:'معلقة'},
      {id:'QT-302',date:'2024-05-27',customer:'شركة الأمل للتوزيع',      items:15,amount: 96000,valid:'2024-06-27',status:'مقبولة'},
      {id:'QT-303',date:'2024-05-26',customer:'مجموعة العربي للسيارات',  items:40,amount:248000,valid:'2024-06-26',status:'معلقة'},
      {id:'QT-304',date:'2024-05-25',customer:'شبكة الفرسان للإطارات',   items:10,amount: 62500,valid:'2024-06-25',status:'مرفوضة'},
      {id:'QT-305',date:'2024-05-24',customer:'الشركة الوطنية للنقل',    items:50,amount:392000,valid:'2024-06-24',status:'مقبولة'},
    ];
    const rows = quotes.map(q=>`<tr>
      <td class="fw-600 text-primary">${q.id}</td><td>${q.date}</td><td>${q.customer}</td>
      <td>${q.items}</td><td class="fw-700">${UI.fmtCurrency(q.amount)}</td>
      <td>${q.valid}</td><td>${UI.statusBadge(q.status)}</td>
      <td><button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i></button>
          <button class="btn-erp btn-erp-success btn-erp-sm"><i class="bi bi-check"></i> تحويل لفاتورة</button></td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('عروض الأسعار','إدارة عروض أسعار العملاء','bi-file-earmark-text-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> عرض سعر جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-file-earmark-text-fill"></i> قائمة عروض الأسعار</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم العرض</th><th>التاريخ</th><th>العميل</th><th>الأصناف</th><th>القيمة</th><th>صالح حتى</th><th>الحالة</th><th>إجراءات</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'sales-payments'() {
    const payments = [
      {id:'PMT-701',date:'2024-05-28',customer:'شركة النيل',         invoice:'INV-2401',method:'تحويل بنكي',amount: 85440,status:'مؤكد'},
      {id:'PMT-702',date:'2024-05-26',customer:'الشركة الوطنية',    invoice:'INV-2404',method:'شيك',       amount:224000,status:'مؤكد'},
      {id:'PMT-703',date:'2024-05-25',customer:'مجمع المحور',        invoice:'INV-2406',method:'نقدي',      amount: 96750,status:'مؤكد'},
      {id:'PMT-704',date:'2024-05-24',customer:'مؤسسة الرياض',      invoice:'INV-2408',method:'تحويل بنكي',amount:142500,status:'مؤكد'},
      {id:'PMT-705',date:'2024-05-28',customer:'شبكة الفرسان',      invoice:'INV-2403',method:'تحويل بنكي',amount: 58000,status:'قيد التحقق'},
    ];
    const rows = payments.map(p=>`<tr>
      <td class="fw-600 text-primary">${p.id}</td><td>${p.date}</td><td>${p.customer}</td>
      <td>${p.invoice}</td><td><span class="status-badge badge-info">${p.method}</span></td>
      <td class="fw-800 credit">${UI.fmtCurrency(p.amount)}</td>
      <td>${UI.statusBadge(p.status)}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('المدفوعات','سجل تحصيل مدفوعات العملاء','bi-credit-card-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> تسجيل دفعة</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(payments.reduce((a,p)=>a+p.amount,0))}</div><div class="kpi-mini-label">إجمالي التحصيل</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${payments.length}</div><div class="kpi-mini-label">عدد الدفعات</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${payments.filter(p=>p.status==='قيد التحقق').length}</div><div class="kpi-mini-label">قيد التحقق</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-credit-card-fill"></i> سجل المدفوعات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم الدفعة</th><th>التاريخ</th><th>العميل</th><th>الفاتورة</th><th>طريقة الدفع</th><th>المبلغ</th><th>الحالة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'sales-returns'() {
    const returns2 = [
      {id:'RET-101',date:'2024-05-26',customer:'شبكة الفرسان',invoice:'INV-2403',product:'إطار 185/65R15',qty:4,amount:2320,reason:'عيب تصنيع',status:'مقبول'},
      {id:'RET-102',date:'2024-05-24',customer:'مركز الخليج', invoice:'INV-2405',product:'إطار 205/55R16',qty:2,amount:1440,reason:'عدم مطابقة', status:'مقبول'},
      {id:'RET-103',date:'2024-05-22',customer:'شركة المستقبل',invoice:'INV-2407',product:'إطار 265/70R17',qty:1,amount:1350,reason:'تلف في الشحن',status:'قيد الفحص'},
    ];
    const rows = returns2.map(r=>`<tr>
      <td class="fw-600 text-primary">${r.id}</td><td>${r.date}</td><td>${r.customer}</td>
      <td>${r.invoice}</td><td>${r.product}</td><td>${r.qty}</td>
      <td class="debit fw-700">${UI.fmtCurrency(r.amount)}</td>
      <td>${r.reason}</td><td>${UI.statusBadge(r.status)}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('مرتجعات المبيعات','إدارة طلبات الإرجاع من العملاء','bi-arrow-return-right',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> تسجيل مرتجع</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-return-right"></i> سجل المرتجعات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم المرتجع</th><th>التاريخ</th><th>العميل</th><th>الفاتورة</th><th>المنتج</th><th>الكمية</th><th>قيمة المرتجع</th><th>السبب</th><th>الحالة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'sales-reports'() {
    return `
    ${UI.pageHeader('تقارير المبيعات','تحليل أداء المبيعات والإيرادات','bi-graph-up-arrow')}
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-graph-up"></i> الإيرادات والأرباح الشهرية</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartSalesRpt"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-people-fill"></i> أعلى 5 عملاء مبيعاً</span></div>
          <div class="panel-body">
            ${Data.customers.slice(0,5).map((c,i)=>`
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex align-items-center gap-2">
                  <span class="fw-800 text-primary" style="width:20px">${i+1}</span>
                  <span class="fw-600" style="font-size:12px">${c.name.split(' ').slice(0,3).join(' ')}</span>
                </div>
                <span class="fw-700 text-success">${UI.fmtCurrency(c.balance + 120000)}</span>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> أداء المبيعات حسب المنتج</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>المنتج</th><th>الكمية المباعة</th><th>سعر الوحدة</th><th>إجمالي الإيرادات</th></tr></thead>
        <tbody>
          ${Data.products.map(p=>{const qty=Math.round(Math.random()*400+200);return`<tr>
            <td class="fw-600">${p.name}</td>
            <td class="fw-700 text-success">${UI.fmt(qty)}</td>
            <td>${UI.fmtCurrency(p.price)}</td>
            <td class="fw-700">${UI.fmtCurrency(qty*p.price)}</td>
          </tr>`}).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'purchases-invoices'() {
    const invs = [
      {id:'PINV-201',date:'2024-05-27',supplier:'شركة آسيا للمطاط', po:'PO-501',amount:2800000,paid:0,      status:'معلقة'},
      {id:'PINV-202',date:'2024-05-26',supplier:'مصر للصلب',         po:'PO-502',amount:1100000,paid:1100000,status:'مدفوعة'},
      {id:'PINV-203',date:'2024-05-25',supplier:'كيماتك مصر',        po:'PO-503',amount: 680000,paid: 680000,status:'مدفوعة'},
      {id:'PINV-204',date:'2024-05-24',supplier:'بتروكيم الخليج',     po:'PO-504',amount:1110000,paid: 555000,status:'جزئية'},
      {id:'PINV-205',date:'2024-05-23',supplier:'الإسكندرية للنسيج', po:'PO-506',amount:1050000,paid:1050000,status:'مدفوعة'},
    ];
    const rows = invs.map(i=>`<tr>
      <td class="fw-600 text-primary">${i.id}</td><td>${i.date}</td><td>${i.supplier}</td>
      <td>${i.po}</td><td class="fw-700">${UI.fmtCurrency(i.amount)}</td>
      <td class="credit">${UI.fmtCurrency(i.paid)}</td>
      <td class="debit">${UI.fmtCurrency(i.amount-i.paid)}</td>
      <td>${UI.statusBadge(i.status)}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('فواتير الشراء','متابعة فواتير الموردين والمستحقات','bi-receipt',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> فاتورة شراء جديدة</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-receipt"></i> قائمة فواتير الشراء</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>المورد</th><th>أمر الشراء</th><th>الإجمالي</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'purchases-returns'() {
    return `
    ${UI.pageHeader('مرتجعات المشتريات','إرجاع البضائع غير المطابقة للموردين','bi-arrow-counterclockwise',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> تسجيل مرتجع</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-counterclockwise"></i> سجل مرتجعات المشتريات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم المرتجع</th><th>التاريخ</th><th>المورد</th><th>المادة</th><th>الكمية</th><th>السبب</th><th>القيمة</th><th>الحالة</th></tr></thead>
        <tbody>
          <tr><td class="fw-600 text-primary">PRET-001</td><td>2024-05-20</td><td>شركة آسيا للمطاط</td><td>مطاط طبيعي</td><td>2 طن</td><td>عدم مطابقة المواصفات</td><td class="debit fw-700">56,000 ج.م</td><td>${UI.statusBadge('مقبول')}</td></tr>
          <tr><td class="fw-600 text-primary">PRET-002</td><td>2024-05-15</td><td>مصر للصلب</td><td>أسلاك فولاذية</td><td>1 طن</td><td>تلف في الشحن</td><td class="debit fw-700">22,000 ج.م</td><td>${UI.statusBadge('قيد الفحص')}</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'purchases-reports'() {
    return `
    ${UI.pageHeader('تقارير المشتريات','تحليل المشتريات وتكاليف المواد الخام','bi-graph-down-arrow')}
    <div class="row g-4 mb-4">
      <div class="col-lg-7">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> المشتريات الشهرية</span></div>
          <div class="panel-body"><div class="chart-container" style="height:240px"><canvas id="chartPurchRpt"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-pie-chart"></i> توزيع المشتريات</span></div>
          <div class="panel-body"><div class="chart-container" style="height:240px"><canvas id="chartPurchPie"></canvas></div></div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> ملخص المشتريات حسب الخامة</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>المادة</th><th>الكمية</th><th>متوسط السعر</th><th>الإجمالي</th><th>المورد الرئيسي</th></tr></thead>
        <tbody>
          ${Data.rawMaterials.map(m=>{const qty=m.qty+40;return`<tr>
            <td class="fw-600">${m.name}</td><td>${UI.fmt(qty)} ${m.unit}</td>
            <td>${UI.fmtCurrency(m.price)}</td><td class="fw-700">${UI.fmtCurrency(qty*m.price)}</td>
            <td>${m.supplier}</td>
          </tr>`}).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'inventory-levels'() {
    return `
    ${UI.pageHeader('مستويات المخزون','نظرة شاملة على مستويات مخزون المنتجات والخامات','bi-layers-fill')}
    <div class="row g-4 mb-4">
      <div class="col-lg-6">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-circle-fill text-primary"></i> مخزون الإطارات</span></div>
          <div class="panel-body">
            ${Data.products.map(p=>`
              <div class="d-flex align-items-center gap-2 mb-3">
                <div style="font-size:12px;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name}</div>
                <div style="width:120px;flex-shrink:0">${UI.progressBar(Math.min(100,Math.round(p.stock/2500*100)),p.stock<300?'#ef4444':'#1dbe72')}</div>
                <div class="fw-700" style="width:70px;text-align:left;flex-shrink:0">${UI.fmt(p.stock)}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-box-seam-fill text-warning"></i> مخزون الخامات (طن)</span></div>
          <div class="panel-body">
            ${Data.rawMaterials.map(m=>`
              <div class="d-flex align-items-center gap-2 mb-3">
                <div style="font-size:12px;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.name}</div>
                <div style="width:120px;flex-shrink:0">${UI.progressBar(Math.min(100,Math.round(m.qty/(m.minQty*3)*100)),m.status==='حرج'?'#ef4444':m.status==='منخفض'?'#f59e0b':'#1dbe72')}</div>
                <div class="fw-700 ${m.status==='حرج'?'text-danger':m.status==='منخفض'?'text-warning':'text-success'}" style="width:70px;text-align:left;flex-shrink:0">${m.qty}${m.unit}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  'inventory-alerts'() {
    const low = Data.rawMaterials.filter(m=>m.status!=='متاح');
    const lowP = Data.products.filter(p=>p.stock<500);
    return `
    ${UI.pageHeader('تنبيهات نقص المخزون','الأصناف التي تحتاج إعادة طلب فوري','bi-exclamation-octagon-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${Data.rawMaterials.filter(m=>m.status==='حرج').length}</div><div class="kpi-mini-label">خامات حرجة</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${Data.rawMaterials.filter(m=>m.status==='منخفض').length}</div><div class="kpi-mini-label">خامات منخفضة</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${lowP.length}</div><div class="kpi-mini-label">منتجات منخفضة</div></div></div>
    </div>
    <div class="section-title">خامات تحتاج طلب شراء عاجل</div>
    ${low.map(m=>`
      <div class="alert-item mb-2" style="border-right:4px solid var(--accent-${m.status==='حرج'?'danger':'warning'})">
        <div class="alert-item-icon" style="background:rgba(0,0,0,0.05)"><i class="bi bi-box-seam-fill text-${m.status==='حرج'?'danger':'warning'}"></i></div>
        <div class="alert-item-body">
          <div class="alert-item-title">${m.name} — ${m.id}</div>
          <div class="alert-item-desc">المتاح: <strong>${m.qty} ${m.unit}</strong> | الحد الأدنى: <strong>${m.minQty} ${m.unit}</strong> | المورد: ${m.supplier}</div>
        </div>
        <div class="d-flex flex-column align-items-end gap-2">
          ${UI.statusBadge(m.status)}
          <button class="btn-erp btn-erp-primary btn-erp-sm"><i class="bi bi-cart-plus"></i> طلب شراء</button>
        </div>
      </div>`).join('')}
    <div class="section-title mt-3">منتجات منخفضة المخزون</div>
    ${lowP.map(p=>`
      <div class="alert-item mb-2">
        <div class="alert-item-icon" style="background:rgba(245,158,11,0.1);color:#f59e0b"><i class="bi bi-circle-fill"></i></div>
        <div class="alert-item-body">
          <div class="alert-item-title">${p.name}</div>
          <div class="alert-item-desc">المخزون: <strong>${p.stock} قطعة</strong> — يُوصى بزيادة الإنتاج</div>
        </div>
        ${UI.statusBadge('منخفض')}
      </div>`).join('')}`;
  },

  'inventory-movement'() {
    const movements = [
      {date:'2024-05-28',type:'صرف',    item:'إطار 185/65R15 توريل', qty:200,ref:'INV-2401',balance:1840},
      {date:'2024-05-28',type:'استلام', item:'إطار 195/65R15 إيكو',  qty:600,ref:'WO-1105', balance:1560},
      {date:'2024-05-27',type:'صرف',    item:'مطاط طبيعي',            qty: 10,ref:'WO-1102', balance:48},
      {date:'2024-05-27',type:'استلام', item:'أسلاك فولاذية',         qty: 50,ref:'PO-502',  balance:82},
      {date:'2024-05-26',type:'صرف',    item:'إطار 265/70R17 ديزرت', qty: 80,ref:'INV-2403',balance:620},
      {date:'2024-05-25',type:'استلام', item:'كربون أسود',             qty: 80,ref:'PO-503',  balance:128},
    ];
    const rows = movements.map(m=>`<tr>
      <td>${m.date}</td>
      <td><span class="status-badge ${m.type==='استلام'?'badge-success':'badge-warning'}">${m.type}</span></td>
      <td class="fw-600">${m.item}</td>
      <td class="${m.type==='استلام'?'credit':'debit'} fw-700">${m.type==='استلام'?'+':'-'}${m.qty}</td>
      <td class="fw-600">${m.ref}</td>
      <td class="fw-700">${UI.fmt(m.balance)}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('حركة المخزون','سجل جميع حركات الدخول والخروج','bi-arrow-left-right')}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-left-right"></i> سجل حركة المخزون</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>التاريخ</th><th>النوع</th><th>الصنف</th><th>الكمية</th><th>المرجع</th><th>الرصيد</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'inventory-barcode'() {
    return `
    ${UI.pageHeader('الباركود','إدارة وطباعة باركود المنتجات','bi-upc-scan',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-printer"></i> طباعة الكل</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-upc-scan"></i> باركود المنتجات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الكود</th><th>المنتج</th><th>الباركود</th><th>المخزون</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${Data.products.map(p=>`<tr>
            <td class="fw-600 text-primary">${p.id}</td><td class="fw-600">${p.name}</td>
            <td><div style="font-family:monospace;letter-spacing:3px;border:1px solid var(--border-color);padding:2px 8px;border-radius:4px;display:inline-block;font-size:12px">693${Math.random().toString().slice(2,11)}</div></td>
            <td>${UI.fmt(p.stock)}</td>
            <td>
              <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-printer"></i></button>
              <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-download"></i></button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },


  'production-lines'() {
    const lines = [
      {id:'LINE-A',name:'خط الإنتاج A',products:'سيارات ملاكي',shifts:3,capacity:420,current:415,machines:4,status:'تشغيل'},
      {id:'LINE-B',name:'خط الإنتاج B',products:'SUV وملاكي',  shifts:3,capacity:420,current:402,machines:4,status:'تشغيل'},
      {id:'LINE-C',name:'خط الإنتاج C',products:'دفع رباعي وشاحنات',shifts:2,capacity:360,current:290,machines:3,status:'تشغيل جزئي'},
    ];
    return `
    ${UI.pageHeader('خطوط الإنتاج','إدارة ومتابعة خطوط التصنيع','bi-columns-gap')}
    <div class="row g-4 mb-4">
      ${lines.map(l=>`
        <div class="col-lg-4">
          <div class="stat-card" style="--card-accent:${l.status==='تشغيل'?'#1dbe72':'#f59e0b'}">
            <div class="stat-card-header">
              <div class="stat-card-icon" style="--card-accent:${l.status==='تشغيل'?'#1dbe72':'#f59e0b'};--card-accent-bg:${l.status==='تشغيل'?'rgba(29,190,114,0.1)':'rgba(245,158,11,0.1)'}"><i class="bi bi-columns-gap"></i></div>
              ${UI.statusBadge(l.status)}
            </div>
            <div class="stat-card-value" style="font-size:18px">${l.name}</div>
            <div class="stat-card-label">${l.products}</div>
            <div class="mt-3 mb-1">
              <div class="d-flex justify-content-between mb-1"><small>الإنتاج اليومي</small><small class="fw-700">${l.current}/${l.capacity}</small></div>
              ${UI.progressBar(Math.round(l.current/l.capacity*100),l.status==='تشغيل'?'#1dbe72':'#f59e0b')}
            </div>
            <div class="stat-card-footer d-flex justify-content-between">
              <span><i class="bi bi-cpu me-1"></i>${l.machines} ماكينة</span>
              <span><i class="bi bi-clock me-1"></i>${l.shifts} وردية</span>
            </div>
          </div>
        </div>`).join('')}
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> جدول الورديات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الخط</th><th>الوردية</th><th>التوقيت</th><th>المشرف</th><th>عدد العمال</th></tr></thead>
        <tbody>
          <tr><td class="fw-600">خط A</td><td>الأولى</td><td>06:00-14:00</td><td>م. أحمد محمود</td><td>45</td></tr>
          <tr><td class="fw-600">خط A</td><td>الثانية</td><td>14:00-22:00</td><td>م. ياسمين أحمد</td><td>42</td></tr>
          <tr><td class="fw-600">خط B</td><td>الأولى</td><td>06:00-14:00</td><td>م. طارق سعيد</td><td>44</td></tr>
          <tr><td class="fw-600">خط B</td><td>الثانية</td><td>14:00-22:00</td><td>م. سمير رضا</td><td>40</td></tr>
          <tr><td class="fw-600">خط C</td><td>الأولى</td><td>06:00-14:00</td><td>أ. كريم وليد</td><td>35</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'production-daily'() {
    return `
    ${UI.pageHeader('الإنتاج اليومي','تقرير إنتاج اليوم الحالي بالتفصيل','bi-calendar-day-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-success">1,180</div><div class="kpi-mini-label">إجمالي اليوم</div></div></div>
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">1,200</div><div class="kpi-mini-label">الهدف</div></div></div>
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-info">98.3%</div><div class="kpi-mini-label">الجودة</div></div></div>
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-danger">7</div><div class="kpi-mini-label">هالك</div></div></div>
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(142500)}</div><div class="kpi-mini-label">مبيعات اليوم</div></div></div>
      <div class="col-md-2 col-4"><div class="kpi-mini"><div class="kpi-mini-value text-purple">364</div><div class="kpi-mini-label">حاضر</div></div></div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-clock-history"></i> الإنتاج بالساعة</span></div>
          <div class="panel-body"><div class="chart-container" style="height:230px"><canvas id="chartDailyH"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-columns-gap"></i> أداء الخطوط</span></div>
          <div class="panel-body">
            ${[{name:'خط A',done:415,target:420,color:'#1dbe72'},{name:'خط B',done:402,target:420,color:'#1e5fa8'},{name:'خط C',done:290,target:360,color:'#f59e0b'}].map(l=>`
              <div class="mb-3">
                <div class="d-flex justify-content-between mb-1">
                  <span class="fw-600">${l.name}</span>
                  <span class="fw-700" style="color:${l.color}">${l.done}/${l.target}</span>
                </div>
                ${UI.progressBar(Math.round(l.done/l.target*100),l.color)}
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  'production-monthly'() {
    return `
    ${UI.pageHeader('الإنتاج الشهري','تقرير إنتاج مايو 2024 الكامل','bi-calendar-month-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmt(44500)}</div><div class="kpi-mini-label">إجمالي الشهر</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${UI.fmt(45000)}</div><div class="kpi-mini-label">هدف الشهر</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">98.9%</div><div class="kpi-mini-label">نسبة التحقيق</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">268</div><div class="kpi-mini-label">إجمالي الهالك</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> الإنتاج اليومي خلال الشهر</span></div>
      <div class="panel-body"><div class="chart-container" style="height:250px"><canvas id="chartMonthlyD"></canvas></div></div>
    </div>
    <div class="panel mt-4">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> ملخص الإنتاج حسب الفئة</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الفئة</th><th>الإنتاج الفعلي</th><th>الهدف</th><th>نسبة التحقيق</th><th>الهالك</th><th>نسبة الجودة</th></tr></thead>
        <tbody>
          <tr><td class="fw-600">سيارات ملاكي</td><td class="text-success fw-700">22,400</td><td>22,000</td><td>${UI.progressBar(100,'#1dbe72')} 101.8%</td><td class="text-warning">112</td><td class="text-success fw-700">99.5%</td></tr>
          <tr><td class="fw-600">سيارات رياضية</td><td class="text-success fw-700">10,800</td><td>11,000</td><td>${UI.progressBar(98,'#1e5fa8')} 98.2%</td><td class="text-warning">65</td><td class="text-success fw-700">99.4%</td></tr>
          <tr><td class="fw-600">دفع رباعي</td><td class="text-warning fw-700">6,200</td><td>7,000</td><td>${UI.progressBar(88,'#f59e0b')} 88.6%</td><td class="text-warning">56</td><td class="text-success fw-700">99.1%</td></tr>
          <tr><td class="fw-600">شاحنات</td><td class="text-success fw-700">5,100</td><td>5,000</td><td>${UI.progressBar(100,'#1dbe72')} 102%</td><td class="text-warning">35</td><td class="text-success fw-700">99.3%</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'production-waste'() {
    return `
    ${UI.pageHeader('نسبة الهالك','تحليل الهالك والفاقد في عمليات التصنيع','bi-trash3-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">268</div><div class="kpi-mini-label">هالك الشهر (إطار)</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">0.6%</div><div class="kpi-mini-label">نسبة الهالك</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">0.5%</div><div class="kpi-mini-label">المعيار المقبول</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(268*700)}</div><div class="kpi-mini-label">تكلفة الهالك</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> تفاصيل الهالك حسب السبب</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>السبب</th><th>عدد الإطارات</th><th>النسبة</th><th>الخط</th><th>التكلفة</th></tr></thead>
        <tbody>
          <tr><td class="fw-600">عيب في مرحلة الفلكنة</td><td class="text-warning fw-700">98</td><td>${UI.progressBar(37,'#ef4444')} 36.6%</td><td>خط C</td><td class="debit">${UI.fmtCurrency(98*700)}</td></tr>
          <tr><td class="fw-600">تشوه في مرحلة البناء</td><td class="text-warning fw-700">72</td><td>${UI.progressBar(27,'#f59e0b')} 26.9%</td><td>خط A</td><td class="debit">${UI.fmtCurrency(72*700)}</td></tr>
          <tr><td class="fw-600">خلل في المزيج المطاطي</td><td class="text-warning fw-700">55</td><td>${UI.progressBar(21,'#f59e0b')} 20.5%</td><td>الكل</td><td class="debit">${UI.fmtCurrency(55*700)}</td></tr>
          <tr><td class="fw-600">مشكلة في السلك الفولاذي</td><td class="text-warning fw-700">43</td><td>${UI.progressBar(16,'#1e5fa8')} 16%</td><td>خط B</td><td class="debit">${UI.fmtCurrency(43*700)}</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'production-quality'() {
    return `
    ${UI.pageHeader('جودة الإنتاج','مراقبة معايير الجودة وفحص المنتجات','bi-patch-check-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">98.9%</div><div class="kpi-mini-label">معدل اجتياز الجودة</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">268</div><div class="kpi-mini-label">مرفوض هذا الشهر</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">44,232</div><div class="kpi-mini-label">اجتاز الفحص</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">ISO 9001</div><div class="kpi-mini-label">شهادة الجودة</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-patch-check-fill"></i> نتائج فحص الجودة</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>المنتج</th><th>الكمية المفحوصة</th><th>اجتاز</th><th>مرفوض</th><th>نسبة النجاح</th></tr></thead>
        <tbody>
          ${Data.products.map(p=>{const total=Math.round(p.stock*0.4+900);const rej=Math.round(total*0.008);const pass=total-rej;const pct=(pass/total*100).toFixed(1);return`<tr>
            <td class="fw-600">${p.name}</td><td>${UI.fmt(total)}</td>
            <td class="text-success fw-700">${UI.fmt(pass)}</td>
            <td class="text-danger fw-700">${rej}</td>
            <td>${UI.progressBar(parseFloat(pct),'#1dbe72')} <small class="ms-1">${pct}%</small></td>
          </tr>`}).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'treasury-transactions'() {
    const txns = [
      {id:'TX-001',date:'2024-05-28',type:'إيداع',vault:'خزينة المبيعات',       amount: 85440,ref:'INV-2401',by:'أ. منى حسن'},
      {id:'TX-002',date:'2024-05-27',type:'سحب',  vault:'خزينة المصنع الرئيسية',amount: 48000,ref:'ELEC-05', by:'أ. عمر فوزي'},
      {id:'TX-003',date:'2024-05-27',type:'سحب',  vault:'خزينة المصنع الرئيسية',amount:  3200,ref:'MISC-01', by:'أ. عمر فوزي'},
      {id:'TX-004',date:'2024-05-26',type:'إيداع',vault:'خزينة المصنع الرئيسية',amount:200000,ref:'BNK-TRF', by:'م. محمد العمري'},
    ];
    const rows = txns.map(t=>`<tr>
      <td class="fw-600 text-primary">${t.id}</td><td>${t.date}</td>
      <td><span class="status-badge ${t.type==='إيداع'?'badge-success':'badge-danger'}">${t.type}</span></td>
      <td>${t.vault}</td>
      <td class="${t.type==='إيداع'?'credit':'debit'} fw-700">${UI.fmtCurrency(t.amount)}</td>
      <td>${t.ref}</td><td>${t.by}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('الإيداع والسحب','سجل جميع عمليات الخزائن النقدية','bi-cash-coin',
      `<button class="btn-erp btn-erp-success"><i class="bi bi-plus-circle"></i> إيداع</button>
       <button class="btn-erp btn-erp-danger"><i class="bi bi-dash-circle"></i> سحب</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-cash-coin"></i> سجل العمليات النقدية</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم العملية</th><th>التاريخ</th><th>النوع</th><th>الخزينة</th><th>المبلغ</th><th>المرجع</th><th>بواسطة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'treasury-transfers'() {
    return `
    ${UI.pageHeader('التحويلات النقدية','تحويل الأرصدة بين خزائن المصنع','bi-arrow-left-right',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> تحويل جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-left-right"></i> سجل التحويلات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>التاريخ</th><th>من</th><th>إلى</th><th>المبلغ</th><th>البيان</th><th>بواسطة</th></tr></thead>
        <tbody>
          <tr><td>2024-05-26</td><td>بنك الأهلي</td><td>خزينة المصنع</td><td class="fw-700 credit">200,000 ج.م</td><td>تغذية الخزينة</td><td>م. محمد العمري</td></tr>
          <tr><td>2024-05-20</td><td>خزينة المبيعات</td><td>خزينة المصنع</td><td class="fw-700 credit">50,000 ج.م</td><td>تحويل دوري</td><td>أ. عمر فوزي</td></tr>
          <tr><td>2024-05-15</td><td>خزينة المصنع</td><td>خزينة المشتريات</td><td class="fw-700">30,000 ج.م</td><td>مصروفات شراء</td><td>أ. كريم وليد</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'treasury-log'() {
    return `
    ${UI.pageHeader('سجل العمليات','السجل الكامل لجميع عمليات الخزائن','bi-journal-text')}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-journal-text"></i> السجل التفصيلي</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>التاريخ والوقت</th><th>الخزينة</th><th>العملية</th><th>المبلغ</th><th>الرصيد بعد</th><th>المستخدم</th></tr></thead>
        <tbody>
          <tr><td>2024-05-28 11:30</td><td>خزينة المبيعات</td><td>إيداع - تحصيل INV-2401</td><td class="credit">+85,440</td><td class="fw-700">128,240</td><td>أ. منى حسن</td></tr>
          <tr><td>2024-05-27 16:00</td><td>خزينة المصنع</td><td>سحب - فاتورة كهرباء</td><td class="debit">-48,000</td><td class="fw-700">185,400</td><td>أ. عمر فوزي</td></tr>
          <tr><td>2024-05-27 14:20</td><td>خزينة المصنع</td><td>سحب - مصاريف نثرية</td><td class="debit">-3,200</td><td class="fw-700">233,400</td><td>أ. عمر فوزي</td></tr>
          <tr><td>2024-05-26 09:00</td><td>خزينة المصنع</td><td>إيداع - تحويل من البنك</td><td class="credit">+200,000</td><td class="fw-700">236,600</td><td>م. محمد العمري</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'banks-transfers'() {
    const trs = [
      {id:'BT-501',date:'2024-05-28',from:'بنك الأهلي',from2:'مورد المطاط آسيا',  amount:280000, type:'خارجي',status:'مؤكد'},
      {id:'BT-502',date:'2024-05-27',from:'بنك مصر',  from2:'بنك CIB رواتب',    amount:312000, type:'داخلي',status:'مؤكد'},
      {id:'BT-503',date:'2024-05-26',from:'بنك الأهلي',from2:'خزينة المصنع',      amount:200000, type:'داخلي',status:'مؤكد'},
      {id:'BT-504',date:'2024-05-25',from:'بنك مصر',  from2:'كيماتك مصر',        amount:680000, type:'خارجي',status:'مؤكد'},
      {id:'BT-505',date:'2024-05-24',from:'بنك QNB', from2:'إمبورت كيم الصين',  amount:840000, type:'خارجي',status:'قيد التنفيذ'},
    ];
    const rows = trs.map(t=>`<tr>
      <td class="fw-600 text-primary">${t.id}</td><td>${t.date}</td>
      <td>${t.from}</td><td>${t.from2}</td>
      <td class="fw-700">${UI.fmtCurrency(t.amount)}</td>
      <td><span class="status-badge badge-info">${t.type}</span></td>
      <td>${UI.statusBadge(t.status)}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('التحويلات البنكية','سجل التحويلات والعمليات البنكية','bi-send-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> تحويل جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-send-fill"></i> سجل التحويلات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>رقم التحويل</th><th>التاريخ</th><th>من</th><th>إلى</th><th>المبلغ</th><th>النوع</th><th>الحالة</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'banks-statement'() {
    return `
    ${UI.pageHeader('كشف الحساب البنكي','كشف حساب بنك الأهلي - مايو 2024','bi-file-earmark-ruled-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-download"></i> تنزيل PDF</button>`)}
    <div class="panel">
      <div class="panel-header">
        <span class="panel-title"><i class="bi bi-bank2"></i> بنك الأهلي — 1234567890123</span>
        <span class="fw-800 text-success">${UI.fmtCurrency(2840500)}</span>
      </div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>التاريخ</th><th>البيان</th><th>مدين</th><th>دائن</th><th>الرصيد</th></tr></thead>
        <tbody>
          <tr><td>2024-05-01</td><td>رصيد أول الشهر</td><td>—</td><td>—</td><td class="fw-700">2,640,500</td></tr>
          <tr><td>2024-05-05</td><td>تحصيل فاتورة INV-2390</td><td>—</td><td class="credit">224,000</td><td class="fw-700">2,864,500</td></tr>
          <tr><td>2024-05-10</td><td>تحويل رواتب أبريل</td><td class="debit">312,000</td><td>—</td><td class="fw-700">2,552,500</td></tr>
          <tr><td>2024-05-15</td><td>دفع مستحقات مصر للصلب</td><td class="debit">550,000</td><td>—</td><td class="fw-700">2,002,500</td></tr>
          <tr><td>2024-05-22</td><td>تحويل خزينة المصنع</td><td class="debit">200,000</td><td>—</td><td class="fw-700">2,188,500</td></tr>
          <tr><td>2024-05-25</td><td>تحصيل فاتورة INV-2400</td><td>—</td><td class="credit">932,000</td><td class="fw-700">3,120,500</td></tr>
          <tr><td>2024-05-28</td><td>دفع مستحقات آسيا للمطاط</td><td class="debit">280,000</td><td>—</td><td class="fw-700">2,840,500</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'banks-balances'() {
    return `
    ${UI.pageHeader('أرصدة البنوك','ملخص أرصدة جميع الحسابات البنكية','bi-coin')}
    <div class="row g-4 mb-4">
      ${Data.bankAccounts.map(b=>`
        <div class="col-md-6">
          <div class="stat-card" style="--card-accent:#1e5fa8">
            <div class="stat-card-header">
              <div class="stat-card-icon"><i class="bi bi-bank2"></i></div>
              ${UI.statusBadge(b.status)}
            </div>
            <div class="stat-card-value">${UI.fmtCurrency(b.balance,b.currency)}</div>
            <div class="stat-card-label">${b.name}</div>
            <div class="stat-card-footer">رقم الحساب: ${b.accountNo}</div>
          </div>
        </div>`).join('')}
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> مقارنة الأرصدة</span></div>
      <div class="panel-body"><div class="chart-container" style="height:220px"><canvas id="chartBankBal"></canvas></div></div>
    </div>`;
  },

  'hr-attendance'() {
    return `
    ${UI.pageHeader('الحضور والانصراف','سجل حضور وانصراف موظفي المصنع','bi-fingerprint',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-person-check-fill"></i> تسجيل يدوي</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">364</div><div class="kpi-mini-label">حاضر اليوم</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">8</div><div class="kpi-mini-label">متأخر</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">15</div><div class="kpi-mini-label">غائب</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">94%</div><div class="kpi-mini-label">نسبة الحضور</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-fingerprint"></i> كشف الحضور — 2024-05-28</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الموظف</th><th>القسم</th><th>وقت الحضور</th><th>وقت الانصراف</th><th>ساعات العمل</th><th>الحالة</th></tr></thead>
        <tbody>
          ${Data.employees.map((e,i)=>{
            const t=[['07:58','16:02'],['08:02','16:05'],['07:45','15:50'],['08:15','16:20'],['07:55','16:00'],['08:30','16:35'],['07:50','15:55'],['08:00','16:10'],['07:48','16:00'],['08:05','16:15'],['07:40','15:50'],['—','—']][i]||['08:00','16:00'];
            const status=i===11?'إجازة':parseInt(t[0])>8?'متأخر':'حاضر';
            return`<tr>
              <td class="fw-600">${e.name}</td><td>${e.dept}</td>
              <td>${t[0]}</td><td>${t[1]}</td>
              <td>${status==='إجازة'?'—':'8:00'}</td>
              <td>${UI.statusBadge(status)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'hr-leaves'() {
    const leaves=[
      {emp:'م. سمير رضا خليل',    type:'سنوية',    from:'2024-06-01',to:'2024-06-10',days:10,status:'قيد الموافقة'},
      {emp:'فني. ليلى محمد حسين', type:'مرضية',    from:'2024-05-25',to:'2024-06-05',days:12,status:'مقبول'},
      {emp:'م. طارق سعيد حمدي',   type:'سنوية',    from:'2024-07-01',to:'2024-07-14',days:14,status:'مقبول'},
      {emp:'أ. نور الدين جاد',     type:'اضطرارية',from:'2024-05-27',to:'2024-05-29',days:3, status:'مقبول'},
      {emp:'م. ياسمين أحمد نور',   type:'سنوية',    from:'2024-08-01',to:'2024-08-07',days:7, status:'قيد الموافقة'},
    ];
    const rows=leaves.map(l=>`<tr>
      <td class="fw-600">${l.emp}</td>
      <td><span class="status-badge badge-info">${l.type}</span></td>
      <td>${l.from}</td><td>${l.to}</td>
      <td class="fw-700">${l.days} يوم</td>
      <td>${UI.statusBadge(l.status)}</td>
      <td>${l.status==='قيد الموافقة'?`<button class="btn-erp btn-erp-success btn-erp-sm"><i class="bi bi-check"></i></button> <button class="btn-erp btn-erp-danger btn-erp-sm"><i class="bi bi-x"></i></button>`:'—'}</td>
    </tr>`).join('');
    return `
    ${UI.pageHeader('الإجازات','إدارة طلبات إجازات الموظفين','bi-calendar2-x-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> طلب إجازة</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-calendar2-x-fill"></i> طلبات الإجازات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الموظف</th><th>نوع الإجازة</th><th>من</th><th>إلى</th><th>الأيام</th><th>الحالة</th><th>إجراءات</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div></div>
    </div>`;
  },

  'hr-advances'() {
    const advances=[
      {emp:'فني. جمال عبد الحميد',amount:3000,date:'2024-05-10',monthly:500, remaining:2500,status:'قائم'},
      {emp:'أ. نور الدين جاد',    amount:5000,date:'2024-04-15',monthly:1000,remaining:3000,status:'قائم'},
      {emp:'م. طارق سعيد حمدي',  amount:8000,date:'2024-03-01',monthly:2000,remaining:2000,status:'قائم'},
      {emp:'م. ياسمين أحمد نور',  amount:4000,date:'2024-05-20',monthly:1000,remaining:4000,status:'قائم'},
      {emp:'أ. عمر فوزي ناصر',    amount:6000,date:'2024-01-10',monthly:2000,remaining:0,   status:'مسدد'},
    ];
    return `
    ${UI.pageHeader('السلف','إدارة سلف الموظفين والاستقطاعات','bi-currency-dollar',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> سلفة جديدة</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(advances.filter(a=>a.status==='قائم').reduce((s,a)=>s+a.remaining,0))}</div><div class="kpi-mini-label">إجمالي السلف القائمة</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${advances.filter(a=>a.status==='قائم').length}</div><div class="kpi-mini-label">موظفون لديهم سلف</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-info">${UI.fmtCurrency(advances.filter(a=>a.status==='قائم').reduce((s,a)=>s+a.monthly,0))}</div><div class="kpi-mini-label">استقطاع شهري</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-currency-dollar"></i> كشف السلف</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الموظف</th><th>مبلغ السلفة</th><th>تاريخ الصرف</th><th>القسط الشهري</th><th>المتبقي</th><th>الحالة</th></tr></thead>
        <tbody>
          ${advances.map(a=>`<tr>
            <td class="fw-600">${a.emp}</td>
            <td class="fw-700">${UI.fmtCurrency(a.amount)}</td><td>${a.date}</td>
            <td>${UI.fmtCurrency(a.monthly)}</td>
            <td class="${a.remaining>0?'debit':'credit'} fw-700">${UI.fmtCurrency(a.remaining)}</td>
            <td>${UI.statusBadge(a.status)}</td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'hr-performance'() {
    const evals=[
      {emp:'م. أحمد محمود سالم', dept:'الإنتاج',  score:92,grade:'ممتاز'},
      {emp:'م. سمير رضا خليل',   dept:'الجودة',   score:89,grade:'جيد جداً'},
      {emp:'أ. منى حسن فاروق',   dept:'المبيعات', score:95,grade:'ممتاز'},
      {emp:'أ. كريم وليد صبري',  dept:'المشتريات',score:84,grade:'جيد جداً'},
      {emp:'م. طارق سعيد حمدي',  dept:'الصيانة',  score:78,grade:'جيد'},
      {emp:'أ. نور الدين جاد',    dept:'المستودعات',score:81,grade:'جيد'},
    ];
    return `
    ${UI.pageHeader('تقييم الأداء','نتائج تقييم أداء الموظفين - الربع الثاني 2024','bi-star-fill')}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-star-fill text-warning"></i> نتائج التقييم</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الموظف</th><th>القسم</th><th>التقييم</th><th>التقدير</th></tr></thead>
        <tbody>
          ${evals.map(e=>{const c=e.score>=90?'#1dbe72':e.score>=80?'#1e5fa8':'#f59e0b';return`<tr>
            <td class="fw-600">${e.emp}</td><td>${e.dept}</td>
            <td><div style="display:flex;align-items:center;gap:8px">${UI.progressBar(e.score,c)}<span class="fw-800" style="color:${c}">${e.score}%</span></div></td>
            <td><span class="status-badge ${e.score>=90?'badge-success':e.score>=80?'badge-primary':'badge-warning'}">${e.grade}</span></td>
          </tr>`}).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'ledger-general'() {
    const accounts=[
      {code:'1001',name:'صندوق المصنع',      type:'أصول',      debit:420000,  credit:234600, balance:185400},
      {code:'1101',name:'بنك الأهلي',         type:'أصول',      debit:5820000, credit:2979500,balance:2840500},
      {code:'1102',name:'بنك مصر',            type:'أصول',      debit:2280000, credit:1154800,balance:1125200},
      {code:'1201',name:'حسابات مدينة',       type:'أصول',      debit:3115000, credit:2750000,balance:365000},
      {code:'2001',name:'حسابات دائنة',       type:'خصوم',      debit:820000,  credit:1850000,balance:1030000},
      {code:'4001',name:'مبيعات إطارات',      type:'إيرادات',   debit:0,       credit:3845600,balance:3845600},
      {code:'5001',name:'مشتريات الخامات',   type:'مصروفات',   debit:2140000, credit:0,      balance:2140000},
      {code:'5101',name:'رواتب الموظفين',    type:'مصروفات',   debit:312000,  credit:0,      balance:312000},
    ];
    return `
    ${UI.pageHeader('دفتر الأستاذ العام','سجل كامل لجميع الحسابات المحاسبية','bi-book-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> حساب جديد</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-book-fill"></i> شجرة الحسابات</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الكود</th><th>اسم الحساب</th><th>النوع</th><th>إجمالي مدين</th><th>إجمالي دائن</th><th>الرصيد</th><th>إجراءات</th></tr></thead>
        <tbody>
          ${accounts.map(a=>`<tr>
            <td class="fw-600 text-primary">${a.code}</td>
            <td class="fw-600">${a.name}</td>
            <td><span class="status-badge badge-info">${a.type}</span></td>
            <td class="debit">${UI.fmtCurrency(a.debit)}</td>
            <td class="credit">${UI.fmtCurrency(a.credit)}</td>
            <td class="fw-800">${UI.fmtCurrency(a.balance)}</td>
            <td><button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-eye"></i> كشف</button></td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'ledger-receivables'() {
    return `
    ${UI.pageHeader('الحسابات المدينة','متابعة ذمم العملاء','bi-arrow-down-circle-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(Data.customers.reduce((a,c)=>a+c.balance,0))}</div><div class="kpi-mini-label">إجمالي الذمم</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${Data.customers.filter(c=>c.balance>100000).length}</div><div class="kpi-mini-label">ذمم كبيرة +100K</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${Data.customers.filter(c=>c.status==='نشط').length}</div><div class="kpi-mini-label">عملاء نشطون</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">32 يوم</div><div class="kpi-mini-label">متوسط مدة التحصيل</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-down-circle-fill"></i> تحليل الذمم حسب التقادم</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>العميل</th><th>أقل من 30 يوم</th><th>30-60 يوم</th><th>60-90 يوم</th><th>أكثر من 90 يوم</th><th>الإجمالي</th></tr></thead>
        <tbody>
          ${Data.customers.filter(c=>c.balance>0).map(c=>`<tr>
            <td class="fw-600">${c.name}</td>
            <td class="text-success">${UI.fmtCurrency(Math.round(c.balance*0.5))}</td>
            <td class="text-warning">${UI.fmtCurrency(Math.round(c.balance*0.3))}</td>
            <td class="text-orange">${UI.fmtCurrency(Math.round(c.balance*0.15))}</td>
            <td class="text-danger">${UI.fmtCurrency(Math.round(c.balance*0.05))}</td>
            <td class="fw-800 debit">${UI.fmtCurrency(c.balance)}</td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'ledger-payables'() {
    return `
    ${UI.pageHeader('الحسابات الدائنة','متابعة المستحقات للموردين','bi-arrow-up-circle-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-danger">${UI.fmtCurrency(Data.suppliers.reduce((a,s)=>a+s.balance,0))}</div><div class="kpi-mini-label">إجمالي المستحقات</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-info">45 يوم</div><div class="kpi-mini-label">متوسط أجل الدفع</div></div></div>
      <div class="col-md-4"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.suppliers.length}</div><div class="kpi-mini-label">إجمالي الموردين</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-arrow-up-circle-fill"></i> مستحقات الموردين</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>المورد</th><th>الدولة</th><th>المستحق</th><th>الأولوية</th></tr></thead>
        <tbody>
          ${Data.suppliers.map(s=>`<tr>
            <td class="fw-600">${s.name}</td><td>${s.country}</td>
            <td class="debit fw-700">${UI.fmtCurrency(s.balance)}</td>
            <td>${UI.statusBadge(s.balance>200000?'عالية':s.balance>100000?'متوسطة':'منخفضة')}</td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-production'() {
    return `
    ${UI.pageHeader('تقارير الإنتاج','تحليل متكامل لأداء الإنتاج','bi-bar-chart-line-fill')}
    <div class="row g-4 mb-4">
      <div class="col-lg-7">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-bar-chart-fill"></i> الإنتاج الشهري 2024</span></div>
          <div class="panel-body"><div class="chart-container" style="height:240px"><canvas id="chartRptProd"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-pie-chart-fill"></i> توزيع حسب الخط</span></div>
          <div class="panel-body"><div class="chart-container" style="height:240px"><canvas id="chartRptLine"></canvas></div></div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> ملخص الإنتاج الشهري</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الشهر</th><th>الإنتاج</th><th>الهدف</th><th>نسبة التحقيق</th><th>الهالك</th><th>الجودة</th></tr></thead>
        <tbody>
          ${Data.chartData.monthlyProduction.labels.map((m,i)=>{
            const prod=Data.chartData.monthlyProduction.data[i];
            const target=42000;const pct=Math.round(prod/target*100);
            const waste=Math.round(prod*0.006);
            return`<tr>
              <td class="fw-600">${m}</td>
              <td class="fw-700 ${prod>=target?'text-success':'text-warning'}">${UI.fmt(prod)}</td>
              <td>${UI.fmt(target)}</td>
              <td>${UI.progressBar(Math.min(pct,100),pct>=100?'#1dbe72':'#f59e0b')} <small>${pct}%</small></td>
              <td class="text-warning">${waste}</td>
              <td class="text-success fw-600">${(100-waste/prod*100).toFixed(1)}%</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-inventory'() {
    return `
    ${UI.pageHeader('تقارير المخزون','تقرير تحليلي شامل للمخزون','bi-clipboard-data-fill')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${UI.fmt(Data.products.reduce((a,p)=>a+p.stock,0))}</div><div class="kpi-mini-label">إجمالي المنتجات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(Data.products.reduce((a,p)=>a+p.stock*p.price,0))}</div><div class="kpi-mini-label">قيمة مخزون الإطارات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${Data.rawMaterials.filter(m=>m.status!=='متاح').length}</div><div class="kpi-mini-label">خامات دون الحد الأدنى</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">${UI.fmt(Data.rawMaterials.reduce((a,m)=>a+m.qty,0))} طن</div><div class="kpi-mini-label">إجمالي الخامات</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-clipboard-data-fill"></i> تقرير المخزون التفصيلي</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الصنف</th><th>الفئة</th><th>الكمية</th><th>القيمة</th><th>الحالة</th></tr></thead>
        <tbody>
          ${Data.products.map(p=>`<tr>
            <td class="fw-600">${p.name}</td><td>${p.category}</td>
            <td class="fw-700">${UI.fmt(p.stock)} ${p.unit}</td>
            <td class="fw-700">${UI.fmtCurrency(p.stock*p.price)}</td>
            <td>${UI.statusBadge(p.stock<300?'منخفض':'متاح')}</td>
          </tr>`).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-profits'() {
    return `
    ${UI.pageHeader('تقارير الأرباح','تحليل الربحية وهوامش الأرباح','bi-currency-exchange')}
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-graph-up"></i> الأرباح الشهرية</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartRptProfit"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-pie-chart"></i> توزيع المصروفات</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartRptExp"></canvas></div></div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> تفاصيل الأرباح الشهرية</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الشهر</th><th>الإيرادات</th><th>المصروفات</th><th>صافي الربح</th><th>هامش الربح</th></tr></thead>
        <tbody>
          ${Data.chartData.monthlySales.labels.map((m,i)=>{
            const rev=Data.chartData.monthlySales.revenue[i];
            const prof=Data.chartData.monthlySales.profit[i];
            const exp=rev-prof;
            return`<tr>
              <td class="fw-600">${m}</td>
              <td class="credit fw-700">${UI.fmtCurrency(rev)}</td>
              <td class="debit">${UI.fmtCurrency(exp)}</td>
              <td class="credit fw-800">${UI.fmtCurrency(prof)}</td>
              <td class="fw-700 text-primary">${(prof/rev*100).toFixed(1)}%</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-employees'() {
    const depts=[...new Set(Data.employees.map(e=>e.dept))];
    return `
    ${UI.pageHeader('تقارير الموظفين','تحليل إحصائي لبيانات الموارد البشرية','bi-person-video3')}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${Data.employees.length}</div><div class="kpi-mini-label">إجمالي الموظفين</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(Data.salaries.reduce((a,s)=>a+s.net,0))}</div><div class="kpi-mini-label">إجمالي الرواتب</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">${depts.length}</div><div class="kpi-mini-label">عدد الأقسام</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">94%</div><div class="kpi-mini-label">متوسط الحضور</div></div></div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> توزيع الموظفين حسب القسم</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>القسم</th><th>عدد الموظفين</th><th>إجمالي الرواتب</th><th>متوسط الراتب</th></tr></thead>
        <tbody>
          ${depts.map(d=>{const emps=Data.employees.filter(e=>e.dept===d);const tot=emps.reduce((a,e)=>a+e.salary,0);return`<tr>
            <td class="fw-600">${d}</td>
            <td class="fw-700 text-primary">${emps.length}</td>
            <td class="fw-700">${UI.fmtCurrency(tot)}</td>
            <td>${UI.fmtCurrency(Math.round(tot/emps.length))}</td>
          </tr>`}).join('')}
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-export'() {
    const reports=[
      {name:'تقرير المبيعات الشهري',    icon:'bi-graph-up',      color:'success',size:'245 KB'},
      {name:'تقرير الإنتاج التفصيلي',   icon:'bi-gear-fill',     color:'primary',size:'189 KB'},
      {name:'تقرير المخزون الشامل',     icon:'bi-boxes',         color:'warning',size:'312 KB'},
      {name:'ميزان المراجعة',           icon:'bi-balance-scale', color:'info',   size:'98 KB'},
      {name:'قائمة الدخل',             icon:'bi-graph-up-arrow', color:'purple', size:'76 KB'},
      {name:'كشف الرواتب',             icon:'bi-cash-stack',    color:'success',size:'134 KB'},
      {name:'كشف حسابات العملاء',      icon:'bi-people-fill',   color:'primary',size:'201 KB'},
      {name:'كشف حسابات الموردين',     icon:'bi-truck',         color:'warning',size:'156 KB'},
    ];
    return `
    ${UI.pageHeader('تصدير التقارير','تنزيل التقارير بصيغة PDF أو Excel','bi-download')}
    <div class="row g-3">
      ${reports.map(r=>`
        <div class="col-lg-4 col-md-6">
          <div class="stat-card" style="--card-accent:var(--accent-${r.color})">
            <div class="stat-card-header">
              <div class="stat-card-icon" style="--card-accent:var(--accent-${r.color});--card-accent-bg:rgba(0,0,0,0.06)"><i class="bi ${r.icon}"></i></div>
              <small class="text-muted-erp">${r.size}</small>
            </div>
            <div class="fw-700 mb-3" style="font-size:14px">${r.name}</div>
            <div class="d-flex gap-2">
              <button class="btn-erp btn-erp-danger btn-erp-sm flex-fill"><i class="bi bi-file-earmark-pdf-fill"></i> PDF</button>
              <button class="btn-erp btn-erp-success btn-erp-sm flex-fill"><i class="bi bi-file-earmark-spreadsheet-fill"></i> Excel</button>
            </div>
          </div>
        </div>`).join('')}
    </div>`;
  },

  'settings-roles'() {
    const roles=[
      {name:'مدير عام',      users:1,perms:['كل الصلاحيات']},
      {name:'مدير مبيعات',  users:1,perms:['المبيعات','العملاء','الفواتير','التقارير']},
      {name:'مدير إنتاج',  users:1,perms:['الإنتاج','المخزون','الماكينات']},
      {name:'محاسب',         users:2,perms:['دفتر الأستاذ','الخزينة','البنوك']},
      {name:'موارد بشرية',  users:1,perms:['الموظفين','الرواتب','الإجازات']},
      {name:'مشغّل',         users:8,perms:['الإنتاج اليومي','تقارير الإنتاج']},
    ];
    return `
    ${UI.pageHeader('الصلاحيات','إدارة أدوار المستخدمين والصلاحيات','bi-shield-lock-fill',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> دور جديد</button>`)}
    <div class="row g-3">
      ${roles.map(r=>`
        <div class="col-lg-4 col-md-6">
          <div class="panel">
            <div class="panel-header">
              <span class="panel-title"><i class="bi bi-shield-fill"></i> ${r.name}</span>
              <span class="status-badge badge-info">${r.users} مستخدم</span>
            </div>
            <div class="panel-body">
              <div class="d-flex flex-wrap gap-2 mb-3">
                ${r.perms.map(p=>`<span class="status-badge badge-primary">${p}</span>`).join('')}
              </div>
              <button class="btn-erp btn-erp-outline btn-erp-sm"><i class="bi bi-pencil"></i> تعديل</button>
            </div>
          </div>
        </div>`).join('')}
    </div>`;
  },

  'settings-factory'() {
    return `
    ${UI.pageHeader('إعدادات المصنع','تهيئة البيانات الأساسية للمصنع','bi-building-gear',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-save"></i> حفظ التغييرات</button>`)}
    <div class="row g-4">
      <div class="col-lg-6">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-building-fill"></i> بيانات المصنع</span></div>
          <div class="panel-body">
            <div class="erp-form-group"><label class="erp-label">اسم المصنع</label><input class="erp-input" value="مصنع الإطارات المتحدة"/></div>
            <div class="erp-form-group"><label class="erp-label">العنوان</label><input class="erp-input" value="العاشر من رمضان - مصر"/></div>
            <div class="erp-form-group"><label class="erp-label">سنة التأسيس</label><input class="erp-input" value="1998"/></div>
            <div class="erp-form-group"><label class="erp-label">الطاقة الإنتاجية اليومية</label><input class="erp-input" value="1200 إطار"/></div>
            <div class="erp-form-group"><label class="erp-label">البريد الإلكتروني</label><input class="erp-input" value="info@tyrecorp.eg"/></div>
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-gear-fill"></i> إعدادات النظام</span></div>
          <div class="panel-body">
            <div class="erp-form-group"><label class="erp-label">العملة الافتراضية</label>
              <select class="erp-select"><option>جنيه مصري (ج.م)</option><option>دولار أمريكي (USD)</option></select></div>
            <div class="erp-form-group"><label class="erp-label">نسبة ضريبة القيمة المضافة</label><input class="erp-input" value="14%"/></div>
            <div class="erp-form-group"><label class="erp-label">عدد ورديات الإنتاج</label><input class="erp-input" value="3"/></div>
            <div class="erp-form-group"><label class="erp-label">الحد الأدنى للمخزون</label><input class="erp-input" value="20% من المعدل الشهري"/></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  'settings-taxes'() {
    return `
    ${UI.pageHeader('إعدادات الضرائب','إدارة الأكواد الضريبية وأسعار الضرائب','bi-percent',
      `<button class="btn-erp btn-erp-primary"><i class="bi bi-plus-lg"></i> ضريبة جديدة</button>`)}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-percent"></i> الجدول الضريبي</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>الكود</th><th>نوع الضريبة</th><th>النسبة</th><th>تطبق على</th><th>الحالة</th></tr></thead>
        <tbody>
          <tr><td class="fw-600">TX-001</td><td>ضريبة القيمة المضافة</td><td class="fw-700 text-primary">14%</td><td>المبيعات والمشتريات</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-600">TX-002</td><td>ضريبة الدخل على الأرباح</td><td class="fw-700 text-primary">22.5%</td><td>صافي الأرباح</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-600">TX-003</td><td>ضريبة الرواتب (تأمينات)</td><td class="fw-700 text-primary">26%</td><td>الرواتب</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-600">TX-004</td><td>ضريبة الخصم والإضافة</td><td class="fw-700 text-primary">0.5%</td><td>المدفوعات للموردين</td><td>${UI.statusBadge('نشط')}</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'settings-currencies'() {
    return `
    ${UI.pageHeader('إعدادات العملات','أسعار صرف العملات المستخدمة','bi-currency-dollar')}
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-currency-exchange"></i> جدول أسعار الصرف</span></div>
      <div class="panel-body p-0"><div class="table-responsive"><table class="erp-table">
        <thead><tr><th>العملة</th><th>الرمز</th><th>سعر الشراء</th><th>سعر البيع</th><th>آخر تحديث</th><th>الحالة</th></tr></thead>
        <tbody>
          <tr><td class="fw-700">جنيه مصري</td><td>EGP</td><td class="fw-700">1.00</td><td class="fw-700">1.00</td><td>—</td><td>${UI.statusBadge('عملة أساسية')}</td></tr>
          <tr><td class="fw-700">دولار أمريكي</td><td>USD</td><td class="fw-700">47.80</td><td class="fw-700">48.20</td><td>2024-05-28</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-700">يورو</td><td>EUR</td><td class="fw-700">51.50</td><td class="fw-700">52.00</td><td>2024-05-28</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-700">ريال سعودي</td><td>SAR</td><td class="fw-700">12.70</td><td class="fw-700">12.90</td><td>2024-05-28</td><td>${UI.statusBadge('نشط')}</td></tr>
          <tr><td class="fw-700">يوان صيني</td><td>CNY</td><td class="fw-700">6.58</td><td class="fw-700">6.65</td><td>2024-05-28</td><td>${UI.statusBadge('نشط')}</td></tr>
        </tbody>
      </table></div></div>
    </div>`;
  },

  'reports-sales'() {
    // // هنا يتم جلب تقارير المبيعات من PHP API
    // // fetch('api/reports/sales.php')
    return `
    ${UI.pageHeader('تقارير المبيعات','تحليل شامل لأداء المبيعات والإيرادات','bi-graph-up-arrow',
      `<button class="btn-erp btn-erp-outline"><i class="bi bi-download"></i> تصدير Excel</button>
       <button class="btn-erp btn-erp-primary"><i class="bi bi-printer"></i> طباعة</button>`)}
    <div class="row g-3 mb-4">
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-success">${UI.fmtCurrency(3845600)}</div><div class="kpi-mini-label">إجمالي المبيعات</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-primary">${UI.fmtCurrency(1127400)}</div><div class="kpi-mini-label">صافي الأرباح</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-info">29.3%</div><div class="kpi-mini-label">هامش الربح</div></div></div>
      <div class="col-md-3"><div class="kpi-mini"><div class="kpi-mini-value text-warning">${Data.salesInvoices.filter(i=>i.status==='معلقة').length}</div><div class="kpi-mini-label">فواتير معلقة</div></div></div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-graph-up"></i> الإيرادات والأرباح الشهرية</span></div>
          <div class="panel-body"><div class="chart-container" style="height:260px"><canvas id="chartRptSales"></canvas></div></div>
        </div>
      </div>
      <div class="col-lg-4">
        <div class="panel">
          <div class="panel-header"><span class="panel-title"><i class="bi bi-people-fill"></i> أعلى 5 عملاء</span></div>
          <div class="panel-body">
            ${Data.customers.slice(0,5).map((c,i) => `
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex align-items-center gap-2">
                  <span class="fw-800 text-primary" style="width:20px">${i+1}</span>
                  <span style="font-size:12px;font-weight:600">${c.name.split(' ').slice(0,3).join(' ')}</span>
                </div>
                <span class="fw-700 text-success">${UI.fmtCurrency(c.balance + 120000)}</span>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header"><span class="panel-title"><i class="bi bi-table"></i> أداء المبيعات حسب المنتج</span></div>
      <div class="panel-body p-0">
        <div class="table-responsive">
          <table class="erp-table">
            <thead><tr><th>المنتج</th><th>الفئة</th><th>الكمية المباعة</th><th>سعر الوحدة</th><th>إجمالي الإيرادات</th><th>نسبة من الإجمالي</th></tr></thead>
            <tbody>
              ${Data.products.map(p => {
                const qty = Math.round(p.stock * 0.3 + 200);
                const rev = qty * p.price;
                const pct = (rev / 3845600 * 100).toFixed(1);
                return `<tr>
                  <td class="fw-600">${p.name}</td>
                  <td>${p.category}</td>
                  <td class="fw-700 text-success">${UI.fmt(qty)}</td>
                  <td>${UI.fmtCurrency(p.price)}</td>
                  <td class="fw-700">${UI.fmtCurrency(rev)}</td>
                  <td>${UI.progressBar(parseFloat(pct), '#1e5fa8')} <small class="ms-1">${pct}%</small></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  /* ==========================================
     GENERIC FALLBACK
  ========================================== */
  _fallback(pageId) {
    const pageNames = {
      'dashboard-production-stats':'إحصائيات الإنتاج','dashboard-alerts':'تنبيهات المصنع','dashboard-today':'أداء اليوم',
      'sales-quotes':'عروض الأسعار','sales-payments':'المدفوعات','sales-returns':'مرتجعات المبيعات','sales-reports':'تقارير المبيعات',
      'purchases-invoices':'فواتير الشراء','purchases-returns':'مرتجعات المشتريات','purchases-reports':'تقارير المشتريات',
      'inventory-levels':'مستويات المخزون','inventory-alerts':'تنبيهات نقص المخزون','inventory-movement':'حركة المخزون','inventory-barcode':'الباركود',
      'production-lines':'خطوط الإنتاج','production-daily':'الإنتاج اليومي','production-monthly':'الإنتاج الشهري',
      'production-waste':'نسبة الهالك','production-quality':'جودة الإنتاج',
      'treasury-transactions':'الإيداع والسحب','treasury-transfers':'التحويلات النقدية','treasury-log':'سجل العمليات',
      'banks-transfers':'التحويلات البنكية','banks-statement':'كشف الحساب','banks-balances':'أرصدة البنوك',
      'hr-attendance':'الحضور والانصراف','hr-leaves':'الإجازات','hr-advances':'السلف','hr-performance':'تقييم الأداء',
      'ledger-general':'دفتر الأستاذ العام','ledger-receivables':'الحسابات المدينة','ledger-payables':'الحسابات الدائنة',
      'reports-sales':'تقارير المبيعات','reports-production':'تقارير الإنتاج','reports-inventory':'تقارير المخزون',
      'reports-profits':'تقارير الأرباح','reports-employees':'تقارير الموظفين','reports-export':'تصدير التقارير',
      'settings-roles':'الصلاحيات','settings-factory':'إعدادات المصنع','settings-taxes':'إعدادات الضرائب','settings-currencies':'العملات',
    };
    const name = pageNames[pageId] || pageId;
    return `
    <div class="text-center py-5">
      <div style="font-size:64px;opacity:0.15;margin-bottom:16px"><i class="bi bi-tools"></i></div>
      <h3 class="fw-700 mb-2" style="font-size:20px">${name}</h3>
      <p class="text-muted-erp mb-4">هذه الصفحة جاهزة للتطوير<br>
        <small style="font-size:12px">
          // هنا يتم ربط هذا القسم بـ PHP Backend مستقبلاً<br>
          // fetch('api/${pageId.replace('-','/')}.php')
        </small>
      </p>
      <span class="status-badge badge-info">قيد التطوير</span>
    </div>`;
  },
};

/* ================================================
   ROUTER - SPA Navigation
================================================ */
const Router = {
  currentPage: 'dashboard-overview',

  navigate(pageId) {
    try {
      this.currentPage = pageId;

      // Update active states in sidebar
      document.querySelectorAll('.sub-link').forEach(l => l.classList.remove('active'));
      const activeLink = document.querySelector(`.sub-link[data-page="${pageId}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
        const parentMenu = activeLink.closest('.sub-menu');
        if (parentMenu) {
          parentMenu.classList.add('show');
          const parentItem = parentMenu.closest('.nav-item');
          if (parentItem) {
            parentItem.classList.add('open');
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            parentItem.querySelector('.nav-link')?.classList.add('active');
          }
        }
      }

      // Update breadcrumb & title
      this.updateBreadcrumb(pageId, activeLink);

      // Destroy existing charts
      Charts.destroyAll();

      // Render page content
      const contentArea = document.getElementById('contentArea');
      if (contentArea) {
        contentArea.innerHTML = '';
        contentArea.classList.remove('page-fade-enter');

        let html = '';
        try {
          if (typeof Pages[pageId] === 'function') {
            html = Pages[pageId]();
          } else {
            html = Pages._fallback(pageId);
          }
        } catch (renderErr) {
          console.error('Page render error for:', pageId, renderErr);
          html = `<div class="empty-state"><i class="bi bi-exclamation-triangle-fill text-warning"></i><h4>خطأ في عرض الصفحة</h4><p>${renderErr.message}</p></div>`;
        }

        contentArea.innerHTML = html;
        void contentArea.offsetWidth;
        contentArea.classList.add('page-fade-enter');
        requestAnimationFrame(() => {
          try { this.renderChartsForPage(pageId); } catch(e) { console.warn('Chart error:', e); }
        });
      }

      // Close mobile sidebar
      if (window.innerWidth < 992) {
        document.getElementById('mainSidebar')?.classList.remove('mobile-open');
        document.getElementById('sidebarOverlay')?.classList.remove('show');
      }

    } catch (err) {
      console.error('Navigation error:', err);
    }
  },

  updateBreadcrumb(pageId, activeLink) {
    const sections = {
      dashboard: 'لوحة التحكم', sales: 'المبيعات', purchases: 'المشتريات',
      inventory: 'المخزون', production: 'الإنتاج', treasury: 'الخزينة',
      banks: 'البنوك', hr: 'الموارد البشرية', ledger: 'دفتر الأستاذ',
      reports: 'التقارير', settings: 'الإعدادات',
    };
    const section = pageId.split('-')[0];
    const sectionName = sections[section] || section;
    const pageName = activeLink?.textContent?.trim() || pageId;

    const breadActive = document.getElementById('breadcrumbActive');
    const pageTitleEl = document.getElementById('pageTitle');
    const breadList   = document.getElementById('breadcrumbList');

    if (breadActive) breadActive.textContent = pageName;
    if (pageTitleEl) pageTitleEl.textContent  = pageName;
    if (breadList) {
      breadList.innerHTML = `
        <li class="breadcrumb-item"><a href="#">الرئيسية</a></li>
        <li class="breadcrumb-item"><a href="#">${sectionName}</a></li>
        <li class="breadcrumb-item active">${pageName}</li>`;
    }
  },

  renderChartsForPage(pageId) {
    const def = Charts.defaults();

    // Helper: generic bar chart
    const bar = (id, labels, datasets, opts = {}) => {
      Charts.destroy(id);
      const ctx = document.getElementById(id);
      if (!ctx) return;
      Charts.instances[id] = new Chart(ctx, {
        type: 'bar',
        data: { labels, datasets },
        options: { ...def, ...opts },
      });
    };

    // Helper: generic line chart
    const line = (id, labels, datasets, opts = {}) => {
      Charts.destroy(id);
      const ctx = document.getElementById(id);
      if (!ctx) return;
      Charts.instances[id] = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: { ...def, ...opts },
      });
    };

    // Helper: doughnut/pie
    const doughnut = (id, labels, data, colors, opts = {}) => {
      Charts.destroy(id);
      const ctx = document.getElementById(id);
      if (!ctx) return;
      Charts.instances[id] = new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: 'var(--bg-card)', hoverOffset: 8 }] },
        options: { ...def, cutout: '60%', scales: {}, ...opts },
      });
    };

    const months = Data.chartData.monthlyProduction.labels;
    const prodData = Data.chartData.monthlyProduction.data;
    const revData  = Data.chartData.monthlySales.revenue;
    const profData = Data.chartData.monthlySales.profit;
    const colors6  = ['#1e5fa8','#1dbe72','#f59e0b','#ef4444','#7c3aed','#06b6d4'];

    switch (pageId) {

      /* ---- DASHBOARD ---- */
      case 'dashboard-overview':
        Charts.renderMonthlyProduction('chartMonthlyProd');
        Charts.renderRawMaterialPie('chartRawMat');
        Charts.renderSalesProfit('chartSalesProfit');
        Charts.renderDailyProduction('chartDailyProd');
        break;

      case 'dashboard-production-stats':
        Charts.renderMonthlyProduction('chartProdStats');
        doughnut('chartProdCat',
          ['سيارات ملاكي','سيارات رياضية','دفع رباعي','شاحنات','زراعي'],
          [46, 22, 14, 11, 7],
          colors6);
        break;

      case 'dashboard-today':
        bar('chartTodayHour',
          ['6ص','7ص','8ص','9ص','10ص','11ص','12م','1م','2م','3م','4م','5م'],
          [{ label:'الإنتاج بالساعة', data:[62,95,108,112,105,98,90,102,108,112,106,82],
             backgroundColor:'rgba(30,95,168,0.75)', borderRadius:6, borderWidth:0 }],
          { plugins: { ...def.plugins, legend: { display: false } } });
        break;

      /* ---- SALES ---- */
      case 'sales-reports':
      case 'reports-sales':
        Charts.renderSalesProfit('chartSalesRpt');
        Charts.renderSalesProfit('chartRptSales');
        break;

      /* ---- PURCHASES ---- */
      case 'purchases-reports':
        bar('chartPurchRpt', months.slice(0,6),
          [{ label:'المشتريات', data:[2100000,2300000,2800000,2400000,2950000,2200000],
             backgroundColor:'rgba(249,115,22,0.75)', borderRadius:6, borderWidth:0 }],
          { plugins: { ...def.plugins, legend: { display: false } } });
        doughnut('chartPurchPie',
          Data.suppliers.slice(0,5).map(s=>s.name.split(' ').slice(0,2).join(' ')),
          [35,20,18,15,12], colors6);
        break;

      /* ---- PRODUCTION ---- */
      case 'dashboard-production-stats':
        Charts.renderMonthlyProduction('chartProdStats');
        break;

      case 'production-daily':
        bar('chartDailyH',
          ['6ص','7ص','8ص','9ص','10ص','11ص','12م','1م','2م','3م','4م','5م'],
          [{ label:'الإنتاج', data:[60,92,105,110,102,95,88,98,105,110,103,80],
             backgroundColor:'rgba(29,190,114,0.75)', borderRadius:6, borderWidth:0 }],
          { plugins: { ...def.plugins, legend: { display: false } } });
        break;

      case 'production-monthly': {
        const days = Array.from({length:28},(_,i)=>`${i+1}`);
        const dailyVals = days.map(()=>Math.round(Math.random()*120+1080));
        bar('chartMonthlyD', days,
          [{ label:'الإنتاج اليومي', data:dailyVals,
             backgroundColor: dailyVals.map(v=>v>=1150?'rgba(29,190,114,0.75)':'rgba(245,158,11,0.65)'),
             borderRadius:4, borderWidth:0 }],
          { plugins: { ...def.plugins, legend: { display: false } } });
        break;
      }

      /* ---- BANKS ---- */
      case 'banks-balances':
        bar('chartBankBal',
          Data.bankAccounts.map(b=>b.name.split(' ').slice(0,2).join(' ')),
          [{ label:'الرصيد',
             data: Data.bankAccounts.map(b=>b.balance),
             backgroundColor:['rgba(30,95,168,0.8)','rgba(29,190,114,0.8)','rgba(6,182,212,0.8)','rgba(124,58,237,0.8)'],
             borderRadius:8, borderWidth:0 }],
          { plugins: { ...def.plugins, legend: { display: false } } });
        break;

      /* ---- LEDGER ---- */
      case 'ledger-financial-reports':
        Charts.renderPnL('chartPnL');
        Charts.renderCashFlow('chartCashFlow');
        break;

      /* ---- REPORTS ---- */
      case 'reports-production':
        Charts.renderMonthlyProduction('chartRptProd');
        doughnut('chartRptLine',
          ['خط A','خط B','خط C'],
          [38,36,26],
          ['#1e5fa8','#1dbe72','#f59e0b']);
        break;

      case 'reports-profits':
        line('chartRptProfit', months,
          [
            { label:'صافي الربح', data:profData, borderColor:'#1dbe72',
              backgroundColor:'rgba(29,190,114,0.1)', fill:true, tension:0.4, borderWidth:2 },
          ]);
        doughnut('chartRptExp',
          ['مشتريات خامات','رواتب','كهرباء','صيانة','تشغيل','أخرى'],
          [48,18,8,6,12,8], colors6);
        break;
    }
  },
};

/* ================================================
   SIDEBAR CONTROLLER
================================================ */
const SidebarController = {
  init() {
    const menu = document.getElementById('sidebarMenu');
    if (!menu) return;

    menu.addEventListener('click', e => {
      const navLink = e.target.closest('.nav-link[data-section]');
      const subLink = e.target.closest('.sub-link[data-page]');

      if (subLink) {
        e.preventDefault();
        Router.navigate(subLink.dataset.page);
        return;
      }

      if (navLink) {
        e.preventDefault();
        const item = navLink.closest('.nav-item');
        const subMenu = item?.querySelector('.sub-menu');

        // Toggle accordion
        const isOpen = item.classList.contains('open');

        // Close all others
        document.querySelectorAll('.nav-item.open').forEach(i => {
          if (i !== item) {
            i.classList.remove('open');
            i.querySelector('.sub-menu')?.classList.remove('show');
          }
        });

        if (!isOpen) {
          item.classList.add('open');
          subMenu?.classList.add('show');
          // Auto-navigate to first sub-link in section
          const firstSubLink = subMenu?.querySelector('.sub-link[data-page]');
          if (firstSubLink) {
            Router.navigate(firstSubLink.dataset.page);
          }
        } else {
          item.classList.remove('open');
          subMenu?.classList.remove('show');
        }
      }
    });
  },

  collapse() {
    document.body.classList.toggle('sidebar-collapsed');
    const icon = document.querySelector('#sidebarCollapseBtn i');
    if (icon) icon.className = document.body.classList.contains('sidebar-collapsed')
      ? 'bi bi-layout-sidebar' : 'bi bi-layout-sidebar-reverse';
  },

  openMobile() {
    document.getElementById('mainSidebar').classList.add('mobile-open');
    document.getElementById('sidebarOverlay').classList.add('show');
  },

  closeMobile() {
    document.getElementById('mainSidebar').classList.remove('mobile-open');
    document.getElementById('sidebarOverlay').classList.remove('show');
  },
};

/* ================================================
   DARK MODE CONTROLLER
================================================ */
const DarkMode = {
  init() {
    const saved = localStorage.getItem('erp-dark-mode');
    if (saved === 'true') this.enable(false);
  },

  toggle() {
    if (document.body.classList.contains('dark-mode')) {
      this.disable();
    } else {
      this.enable();
    }
  },

  enable(save = true) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    const icon = document.getElementById('darkModeIcon');
    if (icon) { icon.className = 'bi bi-sun-fill'; }
    if (save) localStorage.setItem('erp-dark-mode', 'true');
  },

  disable() {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    const icon = document.getElementById('darkModeIcon');
    if (icon) { icon.className = 'bi bi-moon-stars-fill'; }
    localStorage.setItem('erp-dark-mode', 'false');
  },
};

/* ================================================
   NOTIFICATION CONTROLLER
================================================ */
const NotifController = {
  isOpen: false,

  toggle() {
    const panel = document.getElementById('notifPanel');
    this.isOpen = !this.isOpen;
    panel.classList.toggle('show', this.isOpen);
  },

  hide() {
    this.isOpen = false;
    document.getElementById('notifPanel')?.classList.remove('show');
  },
};

/* ================================================
   APP BOOTSTRAP
================================================ */
const ERPApp = {
  init() {
    // Dark Mode
    DarkMode.init();

    // Sidebar
    SidebarController.init();

    // Collapse button
    document.getElementById('sidebarCollapseBtn')?.addEventListener('click', () => SidebarController.collapse());

    // Mobile sidebar toggle
    document.getElementById('mobileSidebarToggle')?.addEventListener('click', () => SidebarController.openMobile());

    // Mobile overlay close
    document.getElementById('sidebarOverlay')?.addEventListener('click', () => SidebarController.closeMobile());

    // Dark mode toggle
    document.getElementById('darkModeToggle')?.addEventListener('click', () => DarkMode.toggle());

    // Notifications
    document.getElementById('notifBtn')?.addEventListener('click', e => {
      e.stopPropagation();
      NotifController.toggle();
    });

    // Close notif on outside click
    document.addEventListener('click', e => {
      if (!e.target.closest('#notifPanel') && !e.target.closest('#notifBtn')) {
        NotifController.hide();
      }
    });

    // Open first section accordion by default
    const firstItem = document.querySelector('.nav-item.has-sub');
    if (firstItem) {
      firstItem.classList.add('open');
      firstItem.querySelector('.sub-menu')?.classList.add('show');
    }

    // Initial page render
    Router.navigate('dashboard-overview');

    // Keyboard shortcut Ctrl+K for search
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('globalSearch')?.focus();
      }
    });

    console.log('%c تايركورب ERP نظام إدارة مصنع الإطارات ', 'background:#1e5fa8;color:#fff;padding:6px 12px;border-radius:4px;font-family:Cairo,sans-serif;font-size:14px;font-weight:700');
    console.log('%c الإصدار 3.7.2 | Vanilla JS SPA | بدون Backend حقيقي', 'color:#8fa3b1;font-size:12px');
    console.log('%c // لإضافة Backend: استبدل Data object بـ fetch() calls لـ PHP API', 'color:#1dbe72;font-size:12px');
  },
};

// Run on DOM ready
document.addEventListener('DOMContentLoaded', () => ERPApp.init());
