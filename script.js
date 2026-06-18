// ===== بيانات الترجمة (تم إضافة الـ 13 أداة جديدة) =====
const translations = {
    en: {
        "header-title": "Smart Web Tools",
        "header-subtitle": "20+ Free Professional Tools for Daily Use",
        // الأدوات القديمة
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
        // الأدوات الجديدة (الـ 13)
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
        // الفوتر
        "footer-copyright": '© 2026 <strong>Ziad Tamer</strong>. All rights reserved.',
        "footer-credit": 'Designed & Developed with ❤️ by <a href="https://github.com/ziadtamerdev1" target="_blank">Ziad Tamer</a>'
    },
    ar: {
        "header-title": "أدوات ويب ذكية",
        "header-subtitle": "٢٠+ أداة مجانية واحترافية للاستخدام اليومي",
        // الأدوات القديمة
        "tool-word-counter": "عداد الكلمات",
        "tool-password-generator": "مولد كلمات المرور",
        "tool-unit-converter": "محول الوحدات",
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
        // الأدوات الجديدة (الـ 13)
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
        // الفوتر
        "footer-copyright": '© 2026 <strong>زياد تامر</strong>. جميع الحقوق محفوظة.',
        "footer-credit": 'صمم وطور بحب ❤️ بواسطة <a href="https://github.com/ziadtamerdev1" target="_blank">زياد تامر</a>'
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (key === 'footer-copyright' || key === 'footer-credit') {
                el.innerHTML = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
    
    document.getElementById('current-lang-label').textContent = lang.toUpperCase();
}

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
    }
    setLanguage(currentLang);
});

// ===== شريط البحث =====
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Search for a tool...';
    searchInput.id = 'toolSearch';
    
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

    const header = document.querySelector('header');
    if (header) {
        header.insertAdjacentElement('afterend', searchInput);
    }

    searchInput.addEventListener('input', () => {
        const term = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll('.tool-card');

        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            if (title.includes(term)) {
                card.style.display = 'flex';
                card.style.animation = 'fadeIn 0.3s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== أنيميشن =====
const styleSheet = document.createElement('style');
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(styleSheet);