// ================= 1. التنقل بين صفحات الموقع =================
// الصفحات: الرئيسية / عروض الخدمات / عروض Stage / صاوب CV
const ALL_VIEWS = ['homeView', 'servicesView', 'stageView', 'howView', 'cvView'];

function showView(viewId, activeNav) {
    ALL_VIEWS.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = (id === viewId) ? 'block' : 'none';
    });

    // تبديل الكلاس active فالـ nav (الرئيسية / عروض الخدمات / عروض Stage)
    document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('data-nav') === activeNav);
    });

    closeMenus();
    window.scrollTo(0, 0);
    return false;
}

function showHomePage() { return showView('homeView', 'home'); }
function showServicesPage() { return showView('servicesView', 'services'); }
function showStagePage() { return showView('stageView', 'stage'); }
function showHowPage() { return showView('howView', 'how'); }
function showCVPage() { return showView('cvView', 'cv'); }

// كتسكرول للقسم "حرفيين وشباب واجدين يخدمو" فالرئيسية
function goAvailable() {
    showView('homeView', 'available');
    const el = document.getElementById('available');
    if (el) {
        // كنستنّاو شوية باش الرئيسية تبان
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    return false;
}

// ================= 2. تحديث الـ CV مباشرة ملي الدري كيكتب (Live Preview) =================
// النصوص الافتراضية ديال الـ CV بكل لغة (يطلع فيها إلا ما عمّر الفورم حتى خانة)
const CV_DEF = {
    ar: {
        outName: 'الاسم الكامل ديالك',
        outJob: 'الحرفة أو المهنة اللي كتقلب عليها',
        outPhone: '0600000000',
        outCity: 'بلفاع - اشتوكة أيت باها',
        outSkills: 'هنا غادي تبان المهارات ديالك ملي تكتبها فالفورم...',
        outExp: 'هنا غادي تبان التجارب أو الخدمات اللي سبق ليك درتيهم.',
        outEdu: 'المستوى الدراسي أو الدبلوم أو التكوين.',
        outLang: 'الأمازيغية، العربية، الفرنسية...'
    },
    fr: {
        outName: 'Ton nom complet',
        outJob: 'Le métier que tu recherches',
        outPhone: '0600000000',
        outCity: 'Belfaa - Aït Baha',
        outSkills: 'Tes compétences apparaîtront ici quand tu les écriras dans le formulaire...',
        outExp: 'Tes expériences ou services réalisés apparaîtront ici.',
        outEdu: "Niveau d'études, diplôme ou formation.",
        outLang: 'Amazighe, arabe, français...'
    },
    en: {
        outName: 'Your full name',
        outJob: 'The job you are looking for',
        outPhone: '0600000000',
        outCity: 'Belfaa - Aït Baha',
        outSkills: 'Your skills will appear here once you fill the form...',
        outExp: 'Your experiences or services will appear here.',
        outEdu: 'Education level, diploma or training.',
        outLang: 'Amazigh, Arabic, French...'
    }
};

function updateCV() {
    const name = document.getElementById('inName').value;
    const job = document.getElementById('inJob').value;
    const phone = document.getElementById('inPhone').value;
    const city = document.getElementById('inCity').value;
    const skills = document.getElementById('inSkills').value;
    const exp = document.getElementById('inExp').value;
    const edu = document.getElementById('inEdu').value;
    const lang = document.getElementById('inLang').value;

    const langCode = (typeof currentLang === 'string' && currentLang) ? currentLang : 'ar';
    const def = (id) => (CV_DEF[langCode] && CV_DEF[langCode][id]) || CV_DEF.ar[id];

    document.getElementById('outName').textContent = name || def('outName');
    document.getElementById('outJob').textContent = job || def('outJob');
    document.getElementById('outPhone').textContent = phone || def('outPhone');
    document.getElementById('outCity').textContent = city || def('outCity');
    document.getElementById('outSkills').textContent = skills || def('outSkills');
    document.getElementById('outExp').textContent = exp || def('outExp');
    document.getElementById('outEdu').textContent = edu || def('outEdu');
    document.getElementById('outLang').textContent = lang || def('outLang');
}

// ================= 3. تحميل الـ CV بصيغة PDF =================
function downloadCV() {
    window.print(); // كيفتح نافذة الحفظ كـ PDF وكيلغي كلشي من غير ورقة الـ CV بفضل @media print
}

// ================= 4. تصفية عروض العمل بالأزرار =================
function filterJobs(category, element) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    document.getElementById('searchInput').value = '';

    const cards = document.querySelectorAll('#jobsGrid .job-card');
    let count = 0;

    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            count++;
        } else {
            card.style.display = 'none';
        }
    });

    document.getElementById('jobCount').textContent = count;
    document.getElementById('noResults').style.display = (count === 0) ? 'block' : 'none';
}

// ================= 4.b تصفية الكروت فـ صفحة عروض الخدمات وصفحة عروض Stage =================
// gridId: servicesGrid / stageGrid
function filterCards(gridId, category, element) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const counterId = (gridId === 'servicesGrid') ? 'servicesCount' : 'stageCount';
    const noResultsId = (gridId === 'servicesGrid') ? 'servicesNoResults' : 'stageNoResults';

    // الأزرار ديال نفس الصفحة فقط
    const bar = element ? element.closest('.filters-bar') : null;
    if (bar) {
        bar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        if (element) element.classList.add('active');
    }

    let count = 0;
    grid.querySelectorAll('.job-card').forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            count++;
        } else {
            card.style.display = 'none';
        }
    });

    const counter = document.getElementById(counterId);
    if (counter) counter.textContent = count;

    const noResults = document.getElementById(noResultsId);
    if (noResults) noResults.style.display = (count === 0) ? 'block' : 'none';
}

// ================= 4.c تصفية قسم "حرفيين وشباب واجدين يخدمو" =================
function filterAvailable(category, element) {
    const grid = document.getElementById('availableGrid');
    if (!grid) return;

    const bar = element ? element.closest('.filters-bar') : null;
    if (bar) {
        bar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        if (element) element.classList.add('active');
    }

    let count = 0;
    grid.querySelectorAll('.person-card').forEach(card => {
        const cat = card.getAttribute('data-category');
        if (category === 'all' || cat === category) {
            card.style.display = 'flex';
            count++;
        } else {
            card.style.display = 'none';
        }
    });

    const counter = document.getElementById('availCount');
    if (counter) counter.textContent = count;

    const noRes = document.getElementById('availNoResults');
    if (noRes) noRes.style.display = (count === 0) ? 'block' : 'none';
}

// ================= 5. البحث المباشر بالكتابة =================
function searchJobs() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(b => b.classList.remove('active'));
    if(buttons[0]) buttons[0].classList.add('active');

    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('#jobsGrid .job-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const title = card.querySelector('.job-title').textContent.toLowerCase();
        const location = card.querySelector('.job-location').textContent.toLowerCase();
        const details = card.querySelector('.job-details').textContent.toLowerCase();

        if (title.includes(input) || location.includes(input) || details.includes(input)) {
            card.style.display = 'flex';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    document.getElementById('jobCount').textContent = visibleCount;
    document.getElementById('noResults').style.display = (visibleCount === 0) ? 'block' : 'none';
}

// ================= 6. اللغة: العربية / Français / English =================
// كيفعال اللغة كيبدل النصوص كاملة (data-fr / data-en) + الاتجاه (rtl/ltr) + العنوان
let currentLang = null;

const PAGE_TITLES = {
    ar: 'خدمة سوس | منصة الشغل والتدريب ببلفاع والنواحي',
    fr: 'Khadamat Sous | Emploi et formation à Belfaa',
    en: 'Khadamat Sous | Jobs & training in Belfaa'
};

function applyLanguage(lang) {
    const isFirst = (currentLang === null);
    currentLang = lang;

    // حفظ الاختيار باش يبقى محفوظ حتى بعد ما يعاود يحل الصفحة
    try { localStorage.setItem('khadamat_lang', lang); } catch (e) {}

    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // حفظ عدادات العروض باش ما يرجعوش 6 بعد تبديل اللغة
    const COUNT_IDS = ['jobCount', 'servicesCount', 'stageCount'];
    const savedCounts = {};
    COUNT_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) savedCounts[id] = el.textContent;
    });

    // 1) النصوص: كل عنصر عندو data-fr / data-en، والعربي كنحفظو عند أول تبديل
    document.querySelectorAll('[data-fr]').forEach(node => {
        if (!node.hasAttribute('data-ar')) node.setAttribute('data-ar', node.innerHTML);
        node.innerHTML = node.getAttribute('data-' + lang) || node.getAttribute('data-ar');
    });

    // 2) الـ placeholders ديال الخانات
    document.querySelectorAll('[data-ph-fr]').forEach(node => {
        if (!node.hasAttribute('data-ph-ar')) node.setAttribute('data-ph-ar', node.getAttribute('placeholder') || '');
        node.setAttribute('placeholder', node.getAttribute('data-ph-' + lang) || node.getAttribute('data-ph-ar'));
    });

    // 3) الـ tooltips (title / aria-label)
    document.querySelectorAll('[data-title-fr]').forEach(node => {
        if (!node.hasAttribute('data-title-ar')) node.setAttribute('data-title-ar', node.getAttribute('title') || '');
        const t = node.getAttribute('data-title-' + lang) || node.getAttribute('data-title-ar');
        node.setAttribute('title', t);
        node.setAttribute('aria-label', t);
    });

    // رجاع العدادات كما كانو
    COUNT_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el && savedCounts[id] !== undefined) el.textContent = savedCounts[id];
    });

    // 4) الزر ديال اللغة + علامة اللغة الحالية (AR / FR / EN)
    const langCurrent = document.getElementById('langCurrent');
    if (langCurrent) langCurrent.textContent = lang.toUpperCase();

    document.querySelectorAll('.lang-opt').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang-opt') === lang);
    });
    document.querySelectorAll('.flang').forEach(a => {
        a.classList.toggle('active', a.getAttribute('data-f-lang') === lang);
    });

    // 5) العنوان ديال الصفحة
    document.title = PAGE_TITLES[lang] || PAGE_TITLES.ar;

    // 6) تحديث الـ CV (فالبداية إلا كان بالعربية خليهم بحال ما كانو)
    if (!isFirst || lang !== 'ar') updateCV();
}

// زر اللغة فالـ footer (كيرجع false باش الصفحة ما تعاودش تتحمل)
function setLang(lang) {
    applyLanguage(lang);
    closeMenus();
    return false;
}

// إغلاق القوائم المنسدلة (اللغة + القائمة)
function closeMenus() {
    ['langDropdown', 'burgerDropdown'].forEach(id => {
        const d = document.getElementById(id);
        if (d) d.classList.remove('open');
    });
}

// ================= 7. تهيئة الصفحة: حفظ النصوص الأصلية + القوائم =================
(function initSite() {
    // حفظ النص العربي الأصلية لكل عنصر مترجم (باش نقدر نرجعو)
    document.querySelectorAll('[data-fr]').forEach(node => node.setAttribute('data-ar', node.innerHTML));
    document.querySelectorAll('[data-ph-fr]').forEach(node => node.setAttribute('data-ph-ar', node.getAttribute('placeholder') || ''));
    document.querySelectorAll('[data-title-fr]').forEach(node => node.setAttribute('data-title-ar', node.getAttribute('title') || ''));

    // إرجاع اللغة المحفوظة (ولا العربية إذا ما كاين حتى واحد)
    let saved = 'ar';
    try { saved = localStorage.getItem('khadamat_lang') || 'ar'; } catch (e) {}
    if (saved !== 'ar' && saved !== 'fr' && saved !== 'en') saved = 'ar';
    applyLanguage(saved);

    // كليك على زر اللغة / زر القائمة = يحل ويغلق، وكليك برا = يغلق
    document.addEventListener('click', (e) => {
        if (e.target.closest('#langBtn')) {
            const d = document.getElementById('langDropdown');
            const wasOpen = d.classList.contains('open');
            closeMenus();
            if (!wasOpen) d.classList.add('open');
            return;
        }
        if (e.target.closest('#burgerBtn')) {
            const d = document.getElementById('burgerDropdown');
            const wasOpen = d.classList.contains('open');
            closeMenus();
            if (!wasOpen) d.classList.add('open');
            return;
        }
        const opt = e.target.closest('.lang-opt');
        if (opt) {
            applyLanguage(opt.getAttribute('data-lang-opt'));
            closeMenus();
            return;
        }
        if (!e.target.closest('.dropdown')) closeMenus();
    });

    // اختيار من القائمة المنسدلة = يغلق القائمة
    document.querySelectorAll('.burger-panel a').forEach(a => {
        a.addEventListener('click', () => closeMenus());
    });

    // زر Escape يغلق القوائم
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenus();
    });
})();


// ================= 10. شاشة الدخول (dkhla) + الديمو + بارالاكس =================
(function initIntro() {
    const enter = document.getElementById('enterScreen');
    const root = document.documentElement;
    const bar = document.getElementById('scrollBar');

    // ---- بارالاكس المشهد + شريط تقدم السكرول (transform فقط) ----
    let ticking = false;
    function update() {
        const y = window.scrollY || window.pageYOffset || 0;
        root.style.setProperty('--sy', y.toFixed(1));
        if (bar) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? Math.min(1, y / max) : 0;
            bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        }
        ticking = false;
    }
    function onScroll() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    if (!enter) return;

    document.body.classList.add('intro-open');

    // ---- إغلاق الدخلة ----
    let closed = false;
    function closeIntro() {
        if (closed) return;
        closed = true;
        document.body.classList.remove('intro-open');
        enter.classList.add('hide');
        setTimeout(() => { if (enter.parentNode) enter.parentNode.removeChild(enter); }, 850);
    }

    // ---- الديمو: جولة تلقائية كتوريك شنو كاين فالموقع ----
    const demoBar = document.getElementById('demoBar');
    const demoLabel = document.getElementById('demoLabel');
    const demoStop = document.getElementById('demoStop');
    let demoTimers = [];
    let demoRunning = false;

    function clearDemo() {
        demoTimers.forEach(t => clearTimeout(t));
        demoTimers = [];
        demoRunning = false;
        if (demoBar) demoBar.classList.remove('on');
    }

    function scrollToY(y) {
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    function runDemo() {
        if (demoRunning) return;
        demoRunning = true;
        const steps = [
            { t: 0,    label: '🏠 الرئيسية — عروض الخدمة', run: () => { showHomePage(); scrollToY(0); } },
            { t: 2400, label: '🔎 نقلب على عرض بالبحث', run: () => { scrollToY(760); } },
            { t: 4600, label: '💼 عروض الخدمات', run: () => { showServicesPage(); } },
            { t: 7600, label: '🎓 عروض Stage', run: () => { showStagePage(); } },
            { t: 10600, label: '❓ كيفاش كيخدم الموقع', run: () => { showHowPage(); } },
            { t: 13400, label: '📄 صاوب CV فابور', run: () => { showCVPage(); } },
            { t: 16600, label: '✅ سالينا الجولة — مرحبا بيك!', run: () => { showHomePage(); scrollToY(0); } }
        ];

        if (demoBar) demoBar.classList.add('on');

        steps.forEach(st => {
            demoTimers.push(setTimeout(() => {
                if (!demoRunning) return;
                if (demoLabel) demoLabel.textContent = st.label;
                st.run();
                update();
            }, st.t));
        });

        // الديمو كيسالي وحدو
        demoTimers.push(setTimeout(() => { clearDemo(); }, 19400));
    }

    const btnEnter = document.getElementById('enterBtn');
    const btnDemo = document.getElementById('demoBtn');

    if (btnEnter) {
        btnEnter.addEventListener('click', (e) => {
            e.stopPropagation();
            closeIntro();
            showHomePage();
        });
    }

    if (btnDemo) {
        btnDemo.addEventListener('click', (e) => {
            e.stopPropagation();
            closeIntro();
            runDemo();
        });
    }

    if (demoStop) {
        demoStop.addEventListener('click', (e) => {
            e.stopPropagation();
            clearDemo();
        });
    }

    // زر Escape كيسد الدخلة (بلا ديمو)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !closed) closeIntro();
    });
})();
