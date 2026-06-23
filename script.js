// ===== بيانات الترجمة =====
const translations = {
    en: {
        "header-title": "Smart Web Tools",
        "header-subtitle": "20+ Free Professional Tools for Daily Use",
        "tool-word-counter": "Word Counter",
        "tool-password-generator": "Password Generator",
        "tool-unit-converter": "Unit Converter",
        "tool-qr-generator": "QR Generator",
        "tool-text-to-binary": "Text to Binary",
        "tool-binary-to-text": "Binary to Text",
        "tool-age-calculator": "Age Calculator",
        "tool-ip-finder": "What is my IP?",
        "tool-color-picker": "Color Picker",
        "tool-typing-test": "Typing Test",
        "tool-daily-quote": "Daily Quote",
        "tool-todo": "To-Do List",
        "tool-habit-tracker": "Habit Tracker",
        "tool-keyboard-tester": "Keyboard Tester",
        "tool-dead-pixel": "Dead Pixel Check",
        "tool-stopwatch": "Stopwatch",
        "tool-password-strength": "Password Strength",
        "tool-bmi": "BMI Calculator",
        "tool-quick-notes": "Quick Notes",
        "tool-tally": "Tally Counter",
        "tool-base64": "Base64 Encode/Decode",
        "tool-url-parser": "URL Parser",
        "tool-random-number": "Random Number Generator",
        "tool-percentage": "Percentage Calculator",
        "tool-discount": "Discount Calculator",
        "tool-days-between": "Days Between Dates",
        "tool-countdown": "Countdown Timer",
        "tool-precise-age": "Age (Days/Hours/Minutes)",
        "tool-hijri": "Gregorian to Hijri",
        "tool-guess-number": "Guess the Number",
        "tool-device-info": "Device Info",
        "tool-speed-test": "Internet Speed Test",
        "tool-currency": "Currency Converter",
        "tool-json-formatter": "JSON Formatter",
        "tool-image-base64": "Image to Base64",
        "tool-world-clock": "World Clock",
        "tool-random-name": "Random Name Picker",
        "tool-images-to-pdf": "Images to PDF",
        "tool-pdf-to-images": "PDF to Images",
        "tool-mp4-to-mp3": "MP4 to MP3",
        "tool-mp3-to-wav": "MP3 to WAV",
        "tool-image-to-ico": "Image to ICO",
        "footer-copyright": "© 2026 <strong>Ziad Tamer</strong>. All rights reserved.",
        "footer-credit": 'Designed & Developed with ❤️ by <a href="https://github.com/ziadtamerdev1" target="_blank">Ziad Tamer</a>',
        "favorites": "Favorites",
        "categories": "Categories",
        "no-favorites": "No favorites yet. Click ★ next to any tool to add it.",
        "no-categories": "No categories found."

    },
    ar: {
        "header-title": "أدوات ويب ذكية",
        "header-subtitle": "٢٠+ أداة مجانية واحترافية للاستخدام اليومي",
        "tool-word-counter": "عداد الكلمات",
        "tool-password-generator": "مولد كلمات المرور",
        "tool-unit-converter": "محول الطول",
        "tool-qr-generator": "مولد QR",
        "tool-text-to-binary": "نص إلى ثنائي",
        "tool-binary-to-text": "ثنائي إلى نص",
        "tool-age-calculator": "حاسبة العمر",
        "tool-ip-finder": "ما هو عنوان IP الخاص بي؟",
        "tool-color-picker": "منتقي الألوان",
        "tool-typing-test": "اختبار سرعة الكتابة",
        "tool-daily-quote": "اقتباس اليوم",
        "tool-todo": "قائمة المهام",
        "tool-habit-tracker": "متتبع العادات",
        "tool-keyboard-tester": "اختبار لوحة المفاتيح",
        "tool-dead-pixel": "فحص البيكسلات الميتة",
        "tool-stopwatch": "ساعة إيقاف",
        "tool-password-strength": "قوة كلمة المرور",
        "tool-bmi": "حاسبة مؤشر كتلة الجسم",
        "tool-quick-notes": "ملاحظات سريعة",
        "tool-tally": "عداد",
        "tool-base64": "تشفير Base64 (ترميز/فك)",
        "tool-url-parser": "مفكك الروابط (URL)",
        "tool-random-number": "مولد أرقام عشوائية",
        "tool-percentage": "حاسبة النسبة المئوية",
        "tool-discount": "حاسبة الخصم",
        "tool-days-between": "الفرق بين تاريخين (باليوم)",
        "tool-countdown": "مؤقت تنازلي",
        "tool-precise-age": "العمر باليوم/الساعة/الدقيقة",
        "tool-hijri": "تحويل ميلادي لهجري",
        "tool-guess-number": "لعبة تخمين الرقم",
        "tool-device-info": "معلومات جهازك",
        "tool-speed-test": "اختبار سرعة الإنترنت",
        "tool-currency": "تحويل العملات",
        "tool-json-formatter": "منسق JSON",
        "tool-image-base64": "صورة إلى Base64",
        "tool-world-clock": "ساعة عالمية",
        "tool-random-name": "اختيار اسم عشوائي",
        "tool-images-to-pdf": "صور إلى PDF",
        "tool-pdf-to-images": "PDF إلى صور",
        "tool-mp4-to-mp3": "MP4 إلى MP3",
        "tool-mp3-to-wav": "MP3 إلى WAV",
        "tool-image-to-ico": "صورة إلى ICO",
        "footer-copyright": "© 2026 <strong>زياد تامر</strong>. جميع الحقوق محفوظة.",
        "footer-credit": 'صمم وطور بحب ❤️ بواسطة <a href="https://github.com/ziadtamerdev1" target="_blank">زياد تامر</a>',
        "favorites": "المفضلة",
        "categories": "الأقسام",
        "no-favorites": "لا توجد أدوات مفضلة بعد. اضغط على ★ بجانب أي أداة لإضافتها.",
        "no-categories": "لا توجد أقسام حتى الآن."

    }
};

// ===== ترجمة أسماء الأقسام =====
const categoryTranslations = {
    en: {
        'نصوص': 'Text',
        'أمان': 'Security',
        'تحويل': 'Convert',
        'أدوات': 'Tools',
        'حساب': 'Math',
        'شبكة': 'Network',
        'تصميم': 'Design',
        'إنتاجية': 'Productivity',
        'ألعاب': 'Games',
        'تطوير': 'Development',
        'أخرى': 'Other'
    },
    ar: {
        'نصوص': 'نصوص',
        'أمان': 'أمان',
        'تحويل': 'تحويل',
        'أدوات': 'أدوات',
        'حساب': 'حساب',
        'شبكة': 'شبكة',
        'تصميم': 'تصميم',
        'إنتاجية': 'إنتاجية',
        'ألعاب': 'ألعاب',
        'تطوير': 'تطوير',
        'أخرى': 'أخرى'
    }
};

let currentLang = localStorage.getItem("lang") || "en";

// ===== دالة تحديث الأزرار والتبويبات =====
function updateNavButtons(lang) {
    const btnTranslations = {
        en: { favoritesTitle: 'Favorites', categoriesTitle: 'Categories' },
        ar: { favoritesTitle: 'المفضلة', categoriesTitle: 'الأقسام' }
    };
    const langData = btnTranslations[lang] || btnTranslations.en;

    const favBtn = document.getElementById('favorites-btn');
    if (favBtn) favBtn.title = langData.favoritesTitle;

    const catBtn = document.getElementById('categories-btn');
    if (catBtn) catBtn.title = langData.categoriesTitle;

    const tabFav = document.querySelector('.tab-btn[data-tab="favorites"]');
    const tabCat = document.querySelector('.tab-btn[data-tab="categories"]');
    if (tabFav) tabFav.textContent = '❤️ ' + langData.favoritesTitle;
    if (tabCat) tabCat.textContent = '📂 ' + langData.categoriesTitle;

    // تحديث عنوان المودال
    const modalTitle = document.querySelector('.modal-box h2');
    if (modalTitle) {
        const titles = {
            en: '📂 Categories',
            ar: '📂 الأقسام'
        };
        modalTitle.textContent = titles[lang] || titles.en;
    }

    // تحديث عنوان زر الأقسام في الناف بار
    if (catBtn) {
        const catLabels = {
            en: '📂',
            ar: '📂'
        };
        // نحافظ على الأيقونة ونغير الـ title بس
    }

    // تحديث زر اللغة نفسه
    document.getElementById('current-lang-label').textContent = lang.toUpperCase();
}

// ===== دالة تغيير اللغة =====
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;

    // ترجمة كل العناصر اللي عليها data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            if (key === "footer-copyright" || key === "footer-credit") {
                el.innerHTML = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    // تحديث الأزرار والتبويبات
    updateNavButtons(lang);

    // إعادة تحديث المحتوى في المودال لو مفتوح
    const modal = document.getElementById('mainModal');
    if (modal && modal.classList.contains('active')) {
        const activeTab = document.querySelector('.tab-content.active');
        if (activeTab) {
            const tabId = activeTab.id;
            if (tabId === 'tabFavorites') {
                renderFavorites();
            } else if (tabId === 'tabCategories') {
                renderCategories();
            }
        }
    }
}

// =============================================
// 1. نظام المفضلة (Favorites)
// =============================================
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function updateFavStars() {
    document.querySelectorAll('.tool-card .fav-star').forEach(star => {
        const toolName = star.dataset.tool;
        if (favorites.includes(toolName)) {
            star.classList.add('active');
            star.textContent = '★';
        } else {
            star.classList.remove('active');
            star.textContent = '☆';
        }
    });
}

function toggleFavorite(toolName, starEl) {
    const index = favorites.indexOf(toolName);
    if (index > -1) {
        favorites.splice(index, 1);
        starEl.classList.remove('active');
        starEl.textContent = '☆';
    } else {
        favorites.push(toolName);
        starEl.classList.add('active');
        starEl.textContent = '★';
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// =============================================
// 2. المودال الموحد والتبويبات
// =============================================
let currentTab = 'favorites';

function openModal(tab = 'favorites') {
    const modal = document.getElementById('mainModal');
    modal.classList.add('active');
    switchTab(tab);
}

function closeModal() {
    document.getElementById('mainModal').classList.remove('active');
}

function switchTab(tab) {
    currentTab = tab;

    // تحديث الأزرار
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    // تحديث المحتوى
    document.querySelectorAll('.tab-content').forEach(content => {
        const contentId = content.id;
        const expectedId = 'tab' + tab.charAt(0).toUpperCase() + tab.slice(1);
        content.classList.toggle('active', contentId === expectedId);
    });

    // ملء المحتوى حسب التبويب
    if (tab === 'favorites') {
        renderFavorites();
    } else if (tab === 'categories') {
        renderCategories();
    }
}

// ===== عرض المفضلة (مترجمة) =====
function renderFavorites() {
    const container = document.getElementById('favoritesList');
    container.innerHTML = '';

    if (favorites.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:#888;padding:20px;">${translations[currentLang]['no-favorites']}</p>`;
        return;
    }

    const grid = document.createElement('div');
    grid.className = 'fav-grid';

    favorites.forEach(toolName => {
        const card = document.querySelector(`.tool-card .fav-star[data-tool="${toolName}"]`)?.closest('.tool-card');
        if (card) {
            const imgSrc = card.querySelector('img')?.src || '';
            const link = card.getAttribute('href') || '#';

            // جلب الاسم المترجم
            const i18nKey = card.querySelector('h3')?.getAttribute('data-i18n');
            let displayName = toolName;
            if (i18nKey && translations[currentLang] && translations[currentLang][i18nKey]) {
                displayName = translations[currentLang][i18nKey];
            }

            const item = document.createElement('a');
            item.className = 'fav-item';
            item.href = link;
            item.innerHTML = `
                <img src="${imgSrc}" alt="${displayName}">
                <span>${displayName}</span>
            `;
            grid.appendChild(item);
        }
    });

    container.appendChild(grid);
}

// ===== عرض الأقسام (مترجمة) =====
function renderCategories() {
    const container = document.getElementById('categoriesList');
    container.innerHTML = '';

    const categories = {};
    document.querySelectorAll('.tool-card').forEach(card => {
        const cat = card.dataset.category || 'أخرى';
        if (!categories[cat]) categories[cat] = [];
        categories[cat].push(card);
    });

    const sortedCategories = Object.keys(categories).sort();

    if (sortedCategories.length === 0) {
        container.innerHTML = `<p style="text-align:center;color:#888;padding:20px;">${translations[currentLang]['no-categories']}</p>`;
        return;
    }

    sortedCategories.forEach(catKey => {
        const section = document.createElement('div');
        section.className = 'category-section';

        // ترجمة اسم القسم
        const catName = categoryTranslations[currentLang]?.[catKey] || catKey;

        const title = document.createElement('h3');
        title.className = 'category-title';
        title.textContent = catName;
        section.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'category-grid';

        categories[catKey].forEach(card => {
            const imgSrc = card.querySelector('img')?.src || '';
            const link = card.getAttribute('href') || '#';

            // جلب الاسم المترجم للأداة
            const i18nKey = card.querySelector('h3')?.getAttribute('data-i18n');
            let displayName = card.querySelector('h3')?.textContent || 'أداة';
            if (i18nKey && translations[currentLang] && translations[currentLang][i18nKey]) {
                displayName = translations[currentLang][i18nKey];
            }

            const item = document.createElement('a');
            item.className = 'category-item';
            item.href = link;
            item.innerHTML = `
                <img src="${imgSrc}" alt="${displayName}">
                <span>${displayName}</span>
            `;
            grid.appendChild(item);
        });

        section.appendChild(grid);
        container.appendChild(section);
    });
}

// =============================================
// 3. شريط البحث
// =============================================
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "🔍 Search for a tool...";
    searchInput.id = "toolSearch";

    searchInput.style.cssText = `
        width: 100%;
        max-width: 500px;
        padding: 12px 25px;
        margin: 0 auto 40px auto;
        display: block;
        border-radius: 30px;
        border: 2px solid #645bff;
        outline: none;
        font-size: 16px;
        box-shadow: 0 4px 15px rgba(100, 91, 255, 0.1);
        transition: 0.3s;
    `;

    const header = document.querySelector("header");
    if (header) {
        header.insertAdjacentElement("afterend", searchInput);
    }

    // ترجمة placeholder حسب اللغة
    function updateSearchPlaceholder() {
        const placeholders = {
            en: '🔍 Search for a tool...',
            ar: '🔍 ابحث عن أداة...'
        };
        searchInput.placeholder = placeholders[currentLang] || placeholders.en;
    }
    updateSearchPlaceholder();

    searchInput.addEventListener("input", () => {
        const term = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".tool-card");

        cards.forEach((card) => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            if (title.includes(term)) {
                card.style.display = "flex";
                card.style.animation = "fadeIn 0.3s ease forwards";
            } else {
                card.style.display = "none";
            }
        });
    });

    // تحديث placeholder عند تغيير اللغة
    const originalSetLanguage = setLanguage;
    setLanguage = function(lang) {
        originalSetLanguage(lang);
        updateSearchPlaceholder();
    };
});

// =============================================
// 4. أنيميشن البطاقات
// =============================================
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleSheet);

document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".tool-card");
    cards.forEach((card, index) => {
        const delay = 0.05 + index * 0.05;
        card.style.animationDelay = delay + "s";
    });
});

// =============================================
// 5. ربط الأزرار والأحداث
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // زر اللغة
    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const newLang = currentLang === "en" ? "ar" : "en";
            setLanguage(newLang);
        });
    }

    // زر المفضلة
    document.getElementById('favorites-btn').addEventListener('click', () => openModal('favorites'));

    // زر الأقسام
    document.getElementById('categories-btn').addEventListener('click', () => openModal('categories'));

    // زر الإغلاق
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);

    // إغلاق بالضغط على الخلفية
    document.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });

    // إغلاق بالضغط على ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });

    // تبديل التبويبات
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    // ربط نجوم المفضلة
    document.querySelectorAll('.tool-card .fav-star').forEach(star => {
        star.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(this.dataset.tool, this);
        });
    });

    // تحديث النجوم
    updateFavStars();

    // ===== تعيين اللغة الافتراضية =====
    setLanguage(currentLang);
});