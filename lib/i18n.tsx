"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Language = "EN" | "AR" | "TR"

export const translations = {
  EN: {
    nav: {
      home: "Home",
      about: "Why Us?",
      services: "Services",
      portfolio: "Portfolio",
      testimonials: "Testimonials",
      contact: "Contact Us"
    },
    hero: {
      badge: "Available for new projects",
      title1: "Professional website",
      title2: "that reflects your value",
      desc: "Modern design, fast performance, and a user experience that builds trust from the first visit",
      start: "Start Now",
      view: "Contact Us",
      stats: {
        completed: "Projects Completed",
        happy: "Happy Clients",
        years: "Years Experience"
      }
    },
    problems: {
      title: "Does your website present you correctly?",
      points: [
        "Old design that doesn't reflect the quality of your work",
        "Slow browsing that annoys visitors",
        "Unclear user experience",
        "Website exists... but without results"
      ]
    },
    solution: {
      title: "A better experience starts here",
      desc: "We work on improving every detail of your website to make it faster, clearer, and easier to use, giving your customers a comfortable experience and enhancing their trust in you",
      button: "Start Now"
    },
    whyUs: {
      title: "Why Choose Us?",
      desc: "We provide high-quality digital solutions that focus on achieving your goals and building trust with your customers.",
      features: [
        { title: "Focus on Results", desc: "We focus on actual results and performance, not just appearance." },
        { title: "Thoughtful Design", desc: "Designs carefully crafted to build and enhance customer trust." },
        { title: "High Speed & Performance", desc: "Top-tier performance and speed without any technical errors." },
        { title: "Clear User Experience", desc: "Easy and intuitive navigation for all your website visitors." },
        { title: "After-Delivery Support", desc: "Reliable technical support even after the project is delivered." }
      ]
    },
    services: {
      title: "Our Services",
      desc: "We offer a comprehensive range of digital services to meet all your needs",
      readMore: "Read More",
      list: [
        { title: "Modern & Easy-to-use UI Design", desc: "We design attractive and easy-to-use user interfaces that ensure a distinctive user experience." },
        { title: "Fast & Stable Web Development", desc: "We develop integrated websites using the latest technologies with a focus on performance and stability." },
        { title: "Performance & UX Optimization", desc: "We improve your website speed and user experience to ensure the best results and visitor satisfaction." },
        { title: "Fixing Technical Problems", desc: "We provide comprehensive technical solutions and fix all problems that hinder your website performance." },
        { title: "Full Compatibility with All Devices", desc: "We ensure your website works perfectly on all screen sizes, from smartphones to desktops." }
      ]
    },
    portfolio: {
      title: "Portfolio & Results",
      desc: "Samples of the latest projects we have implemented for our clients",
      viewProject: "View Project",
      categories: {
        ecommerce: "E-commerce",
        corporate: "Corporate Websites",
        webapp: "Web Apps",
        education: "Educational Platforms",
        restaurant: "Restaurant Websites",
        news: "News Websites"
      },
      p1_title: "Integrated E-commerce",
      p1_desc: "Designing and developing a professional e-commerce store with an integrated payment system",
      p2_title: "Consulting Firm Website",
      p2_desc: "A professional website for a financial and management consulting firm",
      p3_title: "Task Management App",
      p3_desc: "Advanced dashboard for managing projects and tasks",
      p4_title: "Educational Platform",
      p4_desc: "Interactive educational platform with a subscription system",
      p5_title: "Luxury Restaurant Website",
      p5_desc: "Elegant restaurant website with a reservation system and interactive menu",
      p6_title: "News Portal",
      p6_desc: "Fast and responsive news portal for all devices"
    },
    testimonials: {
      title: "Testimonials",
      desc: "What our clients say about their experience with us",
      t1_name: "Ahmed Al-Khaldi",
      t1_role: "Business Owner",
      t1_content: "The design was very professional and the site speed is excellent.",
      t2_name: "Sarah Al-Mansour",
      t2_role: "Store Owner",
      t2_content: "A clear difference after developing the site, it started attracting more customers.",
      t3_name: "Mohammed Al-Otaibi",
      t3_role: "Entrepreneur",
      t3_content: "Smooth dealing and a result better than expected."
    },
    contact: {
      title: "Contact Us",
      desc: "Do you have a project in mind? We are here to help you turn your ideas into a distinctive digital reality. Contact us now!",
      formTitle: "Send Your Message",
      name: "Name",
      namePlace: "Enter your name",
      email: "Email",
      message: "Message",
      msgPlace: "Write your message here...",
      send: "Send Message",
      directTitle: "Direct Contact",
      directDesc: "We are available to answer your inquiries and help you at any time. Feel free to contact us via WhatsApp for a quick response.",
      wa: "Contact via WhatsApp",
      emailLabel: "Email",
      hoursLabel: "Working Hours"
    },
    footer: {
      desc: "We turn your ideas into professional websites that come to life. Your trusted partner in the digital design world.",
      linksTitle: "Quick Links",
      socialTitle: "Follow Us",
      rights: "Startups. All rights reserved.",
      madeWith: "Made with ♥ in the Arab region"
    },
    finalCta: {
      title: "Are you ready to develop your website?",
      desc: "Every day of delay means losing potential customers. Start now and make your website work for you.",
      button: "Contact Us Now"
    }
  },
  AR: {
    nav: {
      home: "الرئيسية",
      about: "لماذا نحن؟",
      services: "الخدمات",
      portfolio: "أعمالي",
      testimonials: "آراء العملاء",
      contact: "تواصل معنا"
    },
    hero: {
      badge: "متاحون للمشاريع الجديدة",
      title1: "موقع احترافي",
      title2: "يعكس قيمة عملك",
      desc: "تصميم عصري، أداء سريع، وتجربة استخدام تخلّي العميل يثق فيك من أول زيارة",
      start: "ابدأ الآن",
      view: "تواصل معنا",
      stats: {
        completed: "مشروع منجز",
        happy: "عميل سعيد",
        years: "سنوات خبرة"
      }
    },
    problems: {
      title: "هل موقعك يقدّمك بالشكل الصحيح؟",
      points: [
        "تصميم قديم لا يعكس جودة عملك",
        "بطء في التصفح يزعج الزوار",
        "تجربة استخدام غير واضحة",
        "موقع موجود… لكن بدون نتائج"
      ]
    },
    solution: {
      title: "تجربة أفضل تبدأ من هنا",
      desc: "نعمل على تحسين كل تفصيلة في موقعك ليصبح أسرع، أوضح، وأسهل في الاستخدام مما يمنح عملاءك تجربة مريحة ويعزّز ثقتهم بك",
      button: "ابدأ الآن"
    },
    whyUs: {
      title: "لماذا نحن؟",
      desc: "نحن نقدم حلولاً رقمية عالية الجودة تركز على تحقيق أهدافك وبناء الثقة مع عملائك.",
      features: [
        { title: "نركّز على النتائج وليس الشكل فقط", desc: "اهتمامنا الأول هو تحقيق نتائج فعلية تساهم في نمو عملك." },
        { title: "تصميم مدروس يعزز ثقة العملاء", desc: "تصاميمنا ليست مجرد ألوان، بل هي استراتيجية لبناء المصداقية." },
        { title: "سرعة وأداء عالي بدون أخطاء", desc: "نضمن لك موقعاً فائق السرعة يعمل بسلاسة على كافة المنصات." },
        { title: "تجربة استخدام سهلة وواضحة", desc: "نجعل تصفح موقعك تجربة ممتعة وسهلة لأي زائر." },
        { title: "دعم فني بعد التسليم", desc: "نحن معك دائماً لضمان استمرارية عمل موقعك بأفضل وجه." }
      ]
    },
    services: {
      title: "خدماتنا",
      desc: "نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية جميع احتياجاتك",
      readMore: "اقرأ المزيد",
      list: [
        { title: "تصميم واجهات حديثة وسهلة الاستخدام", desc: "نصمم واجهات مستخدم جذابة وسهلة الاستخدام تضمن تجربة مستخدم مميزة تزيد من تفاعل زوار موقعك." },
        { title: "تطوير مواقع سريعة ومستقرة", desc: "نطور مواقع إلكترونية متكاملة باستخدام أحدث التقنيات مع التركيز على الأداء والسرعة والأمان." },
        { title: "تحسين الأداء وتجربة المستخدم", desc: "نعمل على تحسين سرعة موقعك وتجربة المستخدم لضمان أفضل النتائج ورضا الزوار." },
        { title: "معالجة المشاكل التقنية", desc: "نقدم حلولاً تقنية متكاملة ونعالج كافة المشاكل التي تعيق أداء موقعك الإلكتروني." },
        { title: "توافق كامل مع جميع الأجهزة", desc: "نضمن عمل موقعك بشكل مثالي على جميع مقاسات الشاشات من الهواتف الذكية إلى أجهزة الحاسوب." }
      ]
    },
    portfolio: {
      title: "أعمالنا ونتائجنا",
      desc: "نماذج من أحدث المشاريع التي قمنا بتنفيذها لعملائنا",
      viewProject: "عرض المشروع",
      categories: {
        ecommerce: "متاجر إلكترونية",
        corporate: "مواقع شركات",
        webapp: "تطبيقات ويب",
        education: "منصات تعليمية",
        restaurant: "مواقع مطاعم",
        news: "مواقع إخبارية"
      },
      p1_title: "متجر إلكتروني متكامل",
      p1_desc: "تصميم وتطوير متجر إلكتروني احترافي مع نظام دفع متكامل",
      p2_title: "موقع شركة استشارات",
      p2_desc: "موقع احترافي لشركة استشارات مالية وإدارية",
      p3_title: "تطبيق إدارة المهام",
      p3_desc: "لوحة تحكم متقدمة لإدارة المشاريع والمهام",
      p4_title: "منصة تعليمية",
      p4_desc: "منصة تعليمية تفاعلية مع نظام اشتراكات",
      p5_title: "موقع مطعم فاخر",
      p5_desc: "موقع أنيق لمطعم مع نظام حجوزات وقائمة طعام تفاعلية",
      p6_title: "بوابة أخبار",
      p6_desc: "بوابة إخبارية سريعة ومتجاوبة مع جميع الأجهزة"
    },
    testimonials: {
      title: "آراء العملاء",
      desc: "ماذا يقول عملاؤنا عن تجربتهم معنا",
      t1_name: "أحمد الخالدي",
      t1_role: "صاحب عمل",
      t1_content: "التصميم كان احترافي جدًا وسرعة الموقع ممتازة",
      t2_name: "سارة المنصور",
      t2_role: "صاحبة متجر",
      t2_content: "فرق واضح بعد تطوير الموقع، صار يجذب عملاء أكثر",
      t3_name: "محمد العتيبي",
      t3_role: "رائد أعمال",
      t3_content: "تعامل سلس ونتيجة أفضل من المتوقع"
    },
    contact: {
      title: "تواصل معنا",
      desc: "هل لديك مشروع في ذهنك؟ نحن هنا لمساعدتك في تحويل أفكارك إلى واقع رقمي مميز. تواصل معنا الآن!",
      formTitle: "أرسل رسالتك",
      name: "الاسم",
      namePlace: "أدخل اسمك",
      email: "البريد الإلكتروني",
      message: "الرسالة",
      msgPlace: "اكتب رسالتك هنا...",
      send: "إرسال الرسالة",
      directTitle: "تواصل مباشر",
      directDesc: "نحن متواجدون للرد على استفساراتك ومساعدتك في أي وقت. لا تتردد في التواصل معنا عبر واتساب للحصول على رد سريع.",
      wa: "تواصل عبر واتساب",
      emailLabel: "البريد الإلكتروني",
      hoursLabel: "أوقات العمل"
    },
    footer: {
      desc: "نحول أفكارك إلى مواقع احترافية تنبض بالحياة. شريكك الموثوق في عالم التصميم الرقمي.",
      linksTitle: "روابط سريعة",
      socialTitle: "تابعنا",
      rights: "Startups. جميع الحقوق محفوظة.",
      madeWith: "صُنع بـ ♥ في المنطقة العربية"
    },
    finalCta: {
      title: "هل أنت مستعد لتطوير موقعك؟",
      desc: "كل يوم تأخير يعني خسارة عملاء محتملين. ابدأ الآن واجعل موقعك يعمل لصالحك",
      button: "تواصل معنا الآن"
    }
  },
  TR: {
    nav: {
      home: "Ana Sayfa",
      about: "Neden Biz?",
      services: "Hizmetler",
      portfolio: "Portföy",
      testimonials: "Yorumlar",
      contact: "İletişim"
    },
    hero: {
      badge: "Yeni projeler için müsaitiz",
      title1: "Sizin için profesyonel",
      title2: "değerinizi yansıtan web sitesi",
      desc: "Modern tasarım, hızlı performans ve ilk ziyaretten itibaren güven veren bir kullanıcı deneyimi",
      start: "Hemen Başla",
      view: "Bize Ulaşın",
      stats: {
        completed: "Tamamlanan Proje",
        happy: "Mutlu Müşteri",
        years: "Yıllık Tecrübe"
      }
    },
    problems: {
      title: "Web siteniz sizi doğru yansıtıyor mu?",
      points: [
        "İşinizin kalitesini yansıtmayan eski tasarım",
        "Ziyaretçileri rahatsız eden yavaş gezinme",
        "Belirsiz kullanıcı deneyimi",
        "Web sitesi var... ama sonuç yok"
      ]
    },
    solution: {
      title: "Daha iyi bir deneyim burada başlıyor",
      desc: "Müşterilerinize rahat bir deneyim sunmak ve size olan güvenlerini artırmak için web sitenizin her detayını daha hızlı, daha net ve kullanımı daha kolay olacak şekilde geliştiriyoruz.",
      button: "Hemen Başla"
    },
    whyUs: {
      title: "Neden Bizi Seçmelisiniz?",
      desc: "Hedeflerinize ulaşmaya ve müşterilerinizle güven oluşturmaya odaklanan yüksek kaliteli dijital çözümler sunuyoruz.",
      features: [
        { title: "Sonuç Odaklıyız", desc: "Sadece görünüme değil, gerçek sonuçlara ve performansa odaklanıyoruz." },
        { title: "Düşünülmüş Tasarım", desc: "Müşteri güvenini oluşturmak ve artırmak için özenle hazırlanmış tasarımlar." },
        { title: "Yüksek Hız ve Performans", desc: "Teknik hatalar olmadan üst düzey performans ve hız." },
        { title: "Net Kullanıcı Deneyimi", desc: "Tüm ziyaretçileriniz için kolay ve sezgisel gezinme." },
        { title: "Teslimat Sonrası Destek", desc: "Proje teslim edildikten sonra bile güvenilir teknik destek." }
      ]
    },
    services: {
      title: "Hizmetlerimiz",
      desc: "Tüm ihtiyaçlarınızı karşılamak için kapsamlı dijital hizmetler sunuyoruz",
      readMore: "Devamını Oku",
      list: [
        { title: "Modern ve Kullanımı Kolay Arayüz", desc: "Fark yaratan bir kullanıcı deneyimi sağlayan çekici ve kullanımı kolay arayüzler tasarlıyoruz." },
        { title: "Hızlı ve Kararlı Web Geliştirme", desc: "Performans ve kararlılığa odaklanarak en son teknolojilerle entegre web siteleri geliştiriyoruz." },
        { title: "Performans ve UX Optimizasyonu", desc: "En iyi sonuçları sağlamak için web sitenizin hızını ve kullanıcı deneyimini iyileştiriyoruz." },
        { title: "Teknik Sorunların Giderilmesi", desc: "Kapsamlı teknik çözümler sunuyor ve performansınızı engelleyen tüm sorunları çözüyoruz." },
        { title: "Tüm Cihazlarla Tam Uyumluluk", desc: "Web sitenizin akıllı telefonlardan masaüstüne kadar tüm ekranlarda kusursuz çalışmasını sağlıyoruz." }
      ]
    },
    portfolio: {
      title: "Portföy ve Sonuçlar",
      desc: "Müşterilerimiz için uyguladığımız en son projelerden örnekler",
      viewProject: "Projeyi Görüntüle",
      categories: {
        ecommerce: "E-ticaret",
        corporate: "Kurumsal Web Siteleri",
        webapp: "Web Uygulamaları",
        education: "Eğitim Platformları",
        restaurant: "Restoran Web Siteleri",
        news: "Haber Web Siteleri"
      },
      p1_title: "Entegre E-ticaret",
      p1_desc: "Entegre ödeme sistemi ile profesyonel bir e-ticaret mağazası tasarımı",
      p2_title: "Danışmanlık Firması Sitesi",
      p2_desc: "Bir finans ve yönetim danışmanlığı firması için profesyonel web sitesi",
      p3_title: "Görev Yönetim Uygulaması",
      p3_desc: "Projeleri ve görevleri yönetmek için gelişmiş kontrol paneli",
      p4_title: "Eğitim Platformu",
      p4_desc: "Abonelik sistemine sahip etkileşimli eğitim platformu",
      p5_title: "Lüks Restoran Web Sitesi",
      p5_desc: "Rezervasyon sistemi ve interaktif menüye sahip şık restoran web sitesi",
      p6_title: "Haber Portalı",
      p6_desc: "Tüm cihazlar için hızlı ve duyarlı haber portalı"
    },
    testimonials: {
      title: "Müşteri Yorumları",
      desc: "Müşterilerimiz bizimle olan deneyimleri hakkında ne diyor",
      t1_name: "Ahmet Halidi",
      t1_role: "İşletme Sahibi",
      t1_content: "Tasarım çok profesyoneldi ve site hızı mükemmel.",
      t2_name: "Sara Mansur",
      t2_role: "Mağaza Sahibi",
      t2_content: "Siteyi geliştirdikten sonra net bir fark oldu, daha fazla müşteri çekmeye başladı.",
      t3_name: "Muhammed Uteybi",
      t3_role: "Girişimci",
      t3_content: "Sorunsuz süreç ve beklenenden daha iyi bir sonuç."
    },
    contact: {
      title: "Bize Ulaşın",
      desc: "Aklınızda bir proje mi var? Fikirlerinizi farklı bir dijital gerçekliğe dönüştürmenize yardımcı olmak için buradayız. Şimdi iletişime geçin!",
      formTitle: "Mesajınızı Gönderin",
      name: "İsim",
      namePlace: "İsminizi girin",
      email: "E-posta",
      message: "Mesaj",
      msgPlace: "Mesajınızı buraya yazın...",
      send: "Mesajı Gönder",
      directTitle: "Doğrudan İletişim",
      directDesc: "Sorularınızı yanıtlamak ve size yardımcı olmak için hazırız. Hızlı yanıt için WhatsApp üzerinden iletişime geçin.",
      wa: "WhatsApp ile İletişime Geç",
      emailLabel: "E-posta",
      hoursLabel: "Çalışma Saatleri"
    },
    footer: {
      desc: "Fikirlerinizi canlanan profesyonel web sitelerine dönüştürüyoruz. Dijital tasarım dünyasındaki güvenilir ortağınız.",
      linksTitle: "Hızlı Bağlantılar",
      socialTitle: "Bizi Takip Edin",
      rights: "Startups. Tüm hakları saklıdır.",
      madeWith: "Arap bölgesinde ♥ ile yapıldı"
    },
    finalCta: {
      title: "Web sitenizi geliştirmeye hazır mısınız?",
      desc: "Gecikilen her gün potansiyel müşteri kaybı demektir. Hemen başlayın ve web sitenizin sizin için çalışmasını sağlayın.",
      button: "Hemen İletişime Geçin"
    }
  }
}

type I18nContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.EN;
}

const I18nContext = createContext<I18nContextType | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("EN")

  useEffect(() => {
    document.documentElement.dir = lang === "AR" ? "rtl" : "ltr"
    document.documentElement.lang = lang.toLowerCase()
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used within I18nProvider")
  return context
}
