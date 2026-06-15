/* ==========================================
   NAQAA - Main JavaScript
   ========================================== */

// ========== TRANSLATIONS ==========
const translations = {
    fr: {
        'loader.tagline': 'Qualité Professionnelle',
        'nav.home': 'Accueil',
        'nav.about': 'À propos',
        'nav.products': 'Produits',
        'nav.fragrances': 'Parfums',
        'nav.gallery': 'Galerie',
        'nav.testimonials': 'Avis',
        'nav.contact': 'Contact',
        'hero.badge': '✨ Marque Premium d\'Hygiène',
        'hero.title': 'La Propreté Redéfinie',
        'hero.subtitle': 'Des produits de nettoyage et d\'hygiène de qualité professionnelle, conçus pour offrir propreté, fraîcheur et protection durable à chaque foyer.',
        'hero.cta1': 'Découvrir nos produits',
        'hero.cta2': 'Nous contacter',
        'hero.mini1': '100% Efficace',
        'hero.mini2': 'Qualité Pro',
        'hero.mini3': 'Fiable',
        'hero.scroll': 'Défiler',
        'about.label': 'À Propos de Nous',
        'about.title': 'L\'Excellence au Service de la Propreté',
        'about.text1': 'NAQAA est une marque marocaine dédiée à fournir des solutions de nettoyage et d\'hygiène de qualité supérieure. Depuis notre création, nous nous engageons à offrir des produits efficaces, sûrs et agréablement parfumés.',
        'about.missionTitle': 'Notre Mission',
        'about.missionText': 'Offrir à chaque foyer marocain des produits de nettoyage efficaces, sûrs et accessibles.',
        'about.visionTitle': 'Notre Vision',
        'about.visionText': 'Devenir la référence en matière d\'hygiène et de propreté au Maroc et au-delà.',
        'about.qualityTitle': 'Engagement Qualité',
        'about.qualityText': 'Des formulations rigoureusement testées pour garantir performance et sécurité.',
        'about.cardTitle': 'Qualité Certifiée',
        'about.cardSub': 'Standards internationaux',
        'stats.s1': '+ Clients Satisfaits',
        'stats.s2': '+ Distributeurs',
        'stats.s3': '+ Produits Premium',
        'why.label': 'Nos Atouts',
        'why.title': 'Pourquoi Choisir NAQAA ?',
        'why.desc': 'Des avantages qui font la différence au quotidien',
        'why.f1Title': 'Qualité Pro',
        'why.f1Desc': 'Formulations professionnelles testées et approuvées pour des résultats impeccables.',
        'why.f2Title': 'Parfums Longue Durée',
        'why.f2Desc': 'Des fragrances élégantes qui persistent et transforment votre intérieur.',
        'why.f3Title': 'Désinfection Puissante',
        'why.f3Desc': 'Élimine 99.9% des bactéries et germes pour une hygiène parfaite.',
        'why.f4Title': 'Toutes Surfaces',
        'why.f4Desc': 'Adaptés à tous types de surfaces : sol, cuisine, salle de bain et plus.',
        'products.label': 'Notre Gamme',
        'products.title': 'Nos Produits Phares',
        'products.desc': 'Des solutions adaptées à chaque besoin de nettoyage',
        'products.popular': 'Populaire',
        'products.new': 'Nouveau',
        'products.premium': 'Premium',
        'products.p1Name': 'Javel Marine',
        'products.p1Desc': 'Eau de javel parfum marine pour une propreté fraîche et une désinfection totale.',
        'products.p2Name': 'Javel Citron',
        'products.p2Desc': 'Javel au parfum citronné pour éliminer les taches et parfumer agréablement.',
        'products.p3Name': 'Nettoyant Rose',
        'products.p3Desc': 'Nettoyant parfum rose, idéal pour les surfaces délicates avec une fragrance florale.',
        'products.p4Name': 'Nettoyant Citron',
        'products.p4Desc': 'Puissance du citron pour dégraisser et faire briller toutes vos surfaces.',
        'products.p5Name': 'Nettoyant Oud',
        'products.p5Desc': 'Une touche d\'oud oriental pour une expérience unique et raffinée.',
        'products.p6Name': 'Nettoyant Lavande',
        'products.p6Desc': 'Douceur apaisante de la lavande pour une maison fraîche et relaxante.',
        'products.order': 'Commander',
        'fragrances.label': 'Collections',
        'fragrances.title': 'Nos Familles de Parfums',
        'fragrances.desc': 'Des fragrances uniques pour chaque préférence',
        'fragrances.rose': 'Rose',
        'fragrances.lemon': 'Citron',
        'fragrances.lavender': 'Lavande',
        'fragrances.oud': 'Oud',
        'fragrances.marine': 'Marine',
        'gallery.label': 'Galerie',
        'gallery.title': 'Notre Univers en Images',
        'gallery.desc': 'Découvrez nos produits et notre savoir-faire',
        'testimonials.label': 'Témoignages',
        'testimonials.title': 'Ce Que Disent Nos Clients',
        'testimonials.t1Text': '"Les produits NAQAA ont transformé ma routine de nettoyage. Une qualité remarquable et des parfums exceptionnels !"',
        'testimonials.t1Name': 'Fatima Zahra',
        'testimonials.t1Role': 'Cliente Fidèle',
        'testimonials.t2Text': '"En tant que distributeur, je recommande NAQAA. La qualité constante et le service client sont irréprochables."',
        'testimonials.t2Name': 'Karim Bennani',
        'testimonials.t2Role': 'Distributeur',
        'testimonials.t3Text': '"Le parfum oud est incroyable ! Toute la maison sent bon pendant des heures. Bravo NAQAA pour ces produits."',
        'testimonials.t3Name': 'Sara El Amrani',
        'testimonials.t3Role': 'Cliente',
        'offers.title': 'Offres & Commandes',
        'offers.desc': 'Pour les commandes en gros, les distributeurs et les partenariats, contactez-nous directement via WhatsApp.',
        'offers.cta': 'Discuter sur WhatsApp',
        'distributor.label': 'Partenariat',
        'distributor.title': 'Devenez Distributeur NAQAA',
        'distributor.desc': 'Rejoignez notre réseau de distributeurs et bénéficiez d\'avantages exclusifs : prix préférentiels, support marketing, et produits à forte demande.',
        'distributor.b1': 'Prix grossiste avantageux',
        'distributor.b2': 'Support marketing complet',
        'distributor.b3': 'Livraison rapide',
        'distributor.b4': 'Formation produit gratuite',
        'distributor.formTitle': 'Demande de Partenariat',
        'contact.label': 'Contact',
        'contact.title': 'Contactez-Nous',
        'contact.desc': 'Notre équipe est à votre écoute',
        'contact.formTitle': 'Envoyez-nous un message',
        'contact.phoneLabel': 'Téléphone',
        'contact.hoursLabel': 'Horaires',
        'contact.hours': 'Lun - Sam : 9h00 - 18h00',
        'contact.emailPlaceholder': 'contact@naqaa.com',
        'form.fullName': 'Nom complet',
        'form.company': 'Nom de l\'entreprise',
        'form.phone': 'Téléphone',
        'form.email': 'Email',
        'form.city': 'Ville',
        'form.message': 'Votre message',
        'form.submit': 'Envoyer la demande',
        'form.submitContact': 'Envoyer le message',
        'map.title': 'Notre Localisation',
        'map.desc': 'Carte interactive bientôt disponible',
        'footer.about': 'Marque premium de produits de nettoyage et d\'hygiène, dédiée à la qualité et à l\'innovation pour des foyers propres et frais.',
        'footer.links': 'Liens Rapides',
        'footer.contact': 'Contact',
        'footer.newsletter': 'Newsletter',
        'footer.newsletterDesc': 'Recevez nos dernières offres et nouveautés',
        'footer.rights': 'Tous droits réservés'
    },
    ar: {
        'loader.tagline': 'جودة احترافية',
        'nav.home': 'الرئيسية',
        'nav.about': 'من نحن',
        'nav.products': 'المنتجات',
        'nav.fragrances': 'العطور',
        'nav.gallery': 'المعرض',
        'nav.testimonials': 'الآراء',
        'nav.contact': 'اتصل بنا',
        'hero.badge': '✨ علامة تجارية فاخرة للنظافة',
        'hero.title': 'النظافة بأسلوب جديد',
        'hero.subtitle': 'منتجات تنظيف ونظافة بجودة احترافية، مصممة لتوفير النظافة والانتعاش والحماية الدائمة لكل منزل.',
        'hero.cta1': 'اكتشف منتجاتنا',
        'hero.cta2': 'اتصل بنا',
        'hero.mini1': 'فعالية 100%',
        'hero.mini2': 'جودة احترافية',
        'hero.mini3': 'موثوقة',
        'hero.scroll': 'مرر للأسفل',
        'about.label': 'من نحن',
        'about.title': 'التميز في خدمة النظافة',
        'about.text1': 'نقاء هي علامة مغربية مكرسة لتقديم حلول تنظيف ونظافة عالية الجودة. منذ تأسيسنا، نلتزم بتقديم منتجات فعالة وآمنة وعطرة بشكل ممتع.',
        'about.missionTitle': 'رسالتنا',
        'about.missionText': 'توفير منتجات تنظيف فعالة وآمنة ومتاحة لكل بيت مغربي.',
        'about.visionTitle': 'رؤيتنا',
        'about.visionText': 'أن نكون المرجع في مجال النظافة والنظافة في المغرب وخارجه.',
        'about.qualityTitle': 'الالتزام بالجودة',
        'about.qualityText': 'تركيبات مختبرة بدقة لضمان الأداء والسلامة.',
        'about.cardTitle': 'جودة معتمدة',
        'about.cardSub': 'معايير دولية',
        'stats.s1': '+ عميل راضٍ',
        'stats.s2': '+ موزع',
        'stats.s3': '+ منتج متميز',
        'why.label': 'مميزاتنا',
        'why.title': 'لماذا تختار نقاء؟',
        'why.desc': 'مزايا تصنع الفرق في حياتك اليومية',
        'why.f1Title': 'جودة احترافية',
        'why.f1Desc': 'تركيبات احترافية مختبرة ومعتمدة لنتائج لا تشوبها شائبة.',
        'why.f2Title': 'عطور تدوم طويلاً',
        'why.f2Desc': 'عطور أنيقة تدوم طويلاً وتحول منزلك.',
        'why.f3Title': 'تعقيم قوي',
        'why.f3Desc': 'يقضي على 99.9% من البكتيريا والجراثيم لنظافة مثالية.',
        'why.f4Title': 'مناسب لجميع الأسطح',
        'why.f4Desc': 'مناسب لجميع أنواع الأسطح: الأرضيات، المطبخ، الحمام والمزيد.',
        'products.label': 'مجموعتنا',
        'products.title': 'منتجاتنا المميزة',
        'products.desc': 'حلول مناسبة لكل احتياجات التنظيف',
        'products.popular': 'الأكثر طلباً',
        'products.new': 'جديد',
        'products.premium': 'فاخر',
        'products.p1Name': 'مبيض بحري',
        'products.p1Desc': 'ماء جافيل بعطر بحري لنظافة منعشة وتعقيم كامل.',
        'products.p2Name': 'مبيض ليمون',
        'products.p2Desc': 'مبيض بعطر الليمون لإزالة البقع والتعطير اللطيف.',
        'products.p3Name': 'منظف ورد',
        'products.p3Desc': 'منظف بعطر الورد، مثالي للأسطح الحساسة بعطر زهري.',
        'products.p4Name': 'منظف ليمون',
        'products.p4Desc': 'قوة الليمون لإزالة الدهون وإضفاء اللمعان على أسطحك.',
        'products.p5Name': 'منظف عود',
        'products.p5Desc': 'لمسة عود شرقي لتجربة فريدة وراقية.',
        'products.p6Name': 'منظف لافندر',
        'products.p6Desc': 'لطف الخزامى المهدئ لمنزل منعش ومريح.',
        'products.order': 'اطلب الآن',
        'fragrances.label': 'مجموعاتنا',
        'fragrances.title': 'عائلات العطور لدينا',
        'fragrances.desc': 'عطور فريدة لكل تفضيل',
        'fragrances.rose': 'ورد',
        'fragrances.lemon': 'ليمون',
        'fragrances.lavender': 'لافندر',
        'fragrances.oud': 'عود',
        'fragrances.marine': 'بحري',
        'gallery.label': 'المعرض',
        'gallery.title': 'عالمنا بالصور',
        'gallery.desc': 'اكتشف منتجاتنا وخبرتنا',
        'testimonials.label': 'شهادات',
        'testimonials.title': 'ماذا يقول عملاؤنا',
        'testimonials.t1Text': '"منتجات نقاء غيرت روتيني في التنظيف. جودة رائعة وعطور استثنائية!"',
        'testimonials.t1Name': 'فاطمة الزهراء',
        'testimonials.t1Role': 'عميلة دائمة',
        'testimonials.t2Text': '"بصفتي موزعاً، أنصح بنقاء. الجودة الثابتة وخدمة العملاء لا تشوبهما شائبة."',
        'testimonials.t2Name': 'كريم بناني',
        'testimonials.t2Role': 'موزع',
        'testimonials.t3Text': '"عطر العود مذهل! المنزل بأكمله يفوح برائحة جميلة لساعات. أحسنتوا نقاء."',
        'testimonials.t3Name': 'سارة العمراني',
        'testimonials.t3Role': 'عميلة',
        'offers.title': 'العروض والطلبات',
        'offers.desc': 'للطلبات بالجملة، والموزعين، والشراكات، تواصلوا معنا مباشرةً عبر واتساب.',
        'offers.cta': 'تواصل عبر واتساب',
        'distributor.label': 'شراكة',
        'distributor.title': 'كن موزعاً لمنتجات نقاء',
        'distributor.desc': 'انضم إلى شبكتنا من الموزعين واستفد من المزايا الحصرية: أسعار تفضيلية، دعم تسويقي، ومنتجات ذات طلب عالٍ.',
        'distributor.b1': 'أسعار جملة مميزة',
        'distributor.b2': 'دعم تسويقي شامل',
        'distributor.b3': 'توصيل سريع',
        'distributor.b4': 'تدريب مجاني على المنتجات',
        'distributor.formTitle': 'طلب شراكة',
        'contact.label': 'اتصل بنا',
        'contact.title': 'تواصل معنا',
        'contact.desc': 'فريقنا في خدمتكم',
        'contact.formTitle': 'أرسل لنا رسالة',
        'contact.phoneLabel': 'الهاتف',
        'contact.hoursLabel': 'ساعات العمل',
        'contact.hours': 'الإثنين - السبت : 9:00 - 18:00',
        'contact.emailPlaceholder': 'contact@naqaa.com',
        'form.fullName': 'الاسم الكامل',
        'form.company': 'اسم الشركة',
        'form.phone': 'الهاتف',
        'form.email': 'البريد الإلكتروني',
        'form.city': 'المدينة',
        'form.message': 'رسالتك',
        'form.submit': 'إرسال الطلب',
        'form.submitContact': 'إرسال الرسالة',
        'map.title': 'موقعنا',
        'map.desc': 'الخريطة التفاعلية قريباً',
        'footer.about': 'علامة تجارية فاخرة لمنتجات التنظيف والنظافة، ملتزمة بالجودة والابتكار لمنازل نظيفة ومنعشة.',
        'footer.links': 'روابط سريعة',
        'footer.contact': 'اتصل بنا',
        'footer.newsletter': 'النشرة الإخبارية',
        'footer.newsletterDesc': 'احصل على آخر عروضنا وأخبارنا',
        'footer.rights': 'جميع الحقوق محفوظة'
    }
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Hide loader
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 1500);

    // Set year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Initialize features
    initNavbar();
    initLanguage();
    initTheme();
    initMobileMenu();
    initRevealAnimations();
    initCounters();
    initLightbox();
    initForms();
    initBackToTop();
});

// ========== LANGUAGE ==========
let currentLang = localStorage.getItem('naqaa-lang') || 'fr';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('naqaa-lang', lang);

    // Update document attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update all translated elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-i18n]').forEach(el => {
        const key = el.getAttribute('data-placeholder-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Update page title
    document.title = lang === 'ar'
        ? 'نقاء - منتجات التنظيف والنظافة الاحترافية'
        : 'NAQAA - Produits de Nettoyage & Hygiène Professionnels';
}

function initLanguage() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    setLanguage(currentLang);
}

// ========== THEME ==========
function initTheme() {
    const saved = localStorage.getItem('naqaa-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);

    document.getElementById('themeToggle').addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('naqaa-theme', next);
        updateThemeIcon(next);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Active link based on scroll
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // Smooth scroll on click
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
                // Close mobile menu
                document.getElementById('navMenu').classList.remove('show');
                document.getElementById('hamburger').classList.remove('active');
            }
        });
    });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('show');
    });

    // Close on outside click
    document.addEventListener('click', e => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('show');
            hamburger.classList.remove('active');
        }
    });
}

// ========== REVEAL ANIMATIONS ==========
function initRevealAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ========== COUNTERS ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    let counted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count);
                    const increment = target / speed;
                    let current = 0;
                    const update = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current) + '+';
                            requestAnimationFrame(update);
                        } else {
                            counter.textContent = target + '+';
                        }
                    };
                    update();
                });
            }
        });
    }, { threshold: 0.5 });

    if (counters.length) {
        observer.observe(counters[0].closest('.stats-section'));
    }
}

// ========== LIGHTBOX ==========
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const images = Array.from(galleryItems).map(item => item.querySelector('img').src);
    let currentIndex = 0;

    const show = (i) => {
        currentIndex = (i + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
        lightbox.classList.add('show');
    };

    galleryItems.forEach((item, i) => {
        item.addEventListener('click', () => show(i));
    });

    document.getElementById('lightboxClose').addEventListener('click', () => {
        lightbox.classList.remove('show');
    });

    document.getElementById('lightboxPrev').addEventListener('click', () => show(currentIndex - 1));
    document.getElementById('lightboxNext').addEventListener('click', () => show(currentIndex + 1));

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) lightbox.classList.remove('show');
    });

    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('show')) return;
        if (e.key === 'Escape') lightbox.classList.remove('show');
        if (e.key === 'ArrowLeft') show(currentIndex - 1);
        if (e.key === 'ArrowRight') show(currentIndex + 1);
    });
}

// ========== FORMS ==========
function initForms() {
    // Distributor form
    const dForm = document.getElementById('distributorForm');
    const dMessage = document.getElementById('dFormMessage');

    dForm.addEventListener('submit', e => {
        e.preventDefault();
        if (validateForm(dForm)) {
            dMessage.className = 'form-message success';
            dMessage.textContent = currentLang === 'ar'
                ? '✓ تم إرسال طلبكم بنجاح! سنتواصل معكم قريباً.'
                : '✓ Votre demande a été envoyée avec succès ! Nous vous contacterons bientôt.';
            dForm.reset();
            setTimeout(() => dMessage.className = 'form-message', 5000);
        } else {
            dMessage.className = 'form-message error';
            dMessage.textContent = currentLang === 'ar'
                ? 'يرجى ملء جميع الحقول بشكل صحيح.'
                : 'Veuillez remplir tous les champs correctement.';
        }
    });

    // Contact form
    const cForm = document.getElementById('contactForm');
    const cMessage = document.getElementById('cFormMessage');

    cForm.addEventListener('submit', e => {
        e.preventDefault();
        if (validateForm(cForm)) {
            cMessage.className = 'form-message success';
            cMessage.textContent = currentLang === 'ar'
                ? '✓ تم إرسال رسالتكم بنجاح! سنرد عليكم في أقرب وقت.'
                : '✓ Votre message a été envoyé avec succès ! Nous vous répondrons bientôt.';
            cForm.reset();
            setTimeout(() => cMessage.className = 'form-message', 5000);
        } else {
            cMessage.className = 'form-message error';
            cMessage.textContent = currentLang === 'ar'
                ? 'يرجى ملء جميع الحقول بشكل صحيح.'
                : 'Veuillez remplir tous les champs correctement.';
        }
    });

    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', e => {
        e.preventDefault();
        alert(currentLang === 'ar' ? 'شكراً لاشتراككم في نشرتنا الإخبارية!' : 'Merci pour votre inscription à notre newsletter !');
        e.target.reset();
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc2626';
            valid = false;
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            input.style.borderColor = '#dc2626';
            valid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    return valid;
}

// ========== BACK TO TOP ==========
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > 500);
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
