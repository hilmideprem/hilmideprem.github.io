// Interface strings. To add a language, add an entry here, add it to
// `languages` in content/site.json, and add <lang>.json + <doc>.<lang>.md
// files for every app.

export const UI = {
  en: {
    htmlLang: "en",
    dateLocale: "en-US",
    switchToAll: "Türkçe",
    switchToAllLabel: "Türkçe oku",
    skip: "Skip to content",
    home: "Home",
    navLabel: "Primary",
    breadcrumbLabel: "Breadcrumb",
    siteTitle: "Apps for iPhone & iPad",
    navApps: "Apps",
    navContact: "Contact",
    languageLabel: "Language",
    themeToggle: "Toggle dark mode",

    heroEyebrow: "Apps for iPhone & iPad",
    heroTitle: "Small apps, made with <em>care</em>.",
    heroLead:
      "We design focused apps that feel calm, work offline, and fit right into your day — no clutter, no noise.",
    heroCta: "Explore apps",
    heroSecondary: "Get in touch",

    appsTitle: "Our apps",
    appsLead:
      "Thoughtful apps for iPhone and iPad, each built to do one thing well.",
    exploreApp: (name) => `Explore ${name}`,
    comingSoon: "Coming soon",
    onTheAppStore: "On the App Store",

    appStoreButton: "View on the App Store",
    privacyTitle: "Privacy Policy",
    termsTitle: "Terms of Use",
    privacyShort: "Privacy",
    termsShort: "Terms",
    lastUpdated: "Last updated",
    minRead: (n) => `${n} min read`,
    appliesTo: (name) => `Applies to ${name} for iOS`,
    read: "Read",

    docsTitle: "Privacy & Terms",
    docsLead: "How your data is handled and the rules for using the app.",
    highlightsTitle: "At a glance",

    supportTitle: (name) => `Need a hand with ${name}?`,
    supportLead:
      "Questions, feedback, or something not working as expected? Send us an email and we'll get back to you as soon as we can.",
    supportCta: "Contact support",

    tocTitle: "On this page",
    relatedTitle: "Related document",
    backToApp: (name) => `All ${name} documents`,
    footQuestions: "Questions? Email us at",

    contactTitle: "Get in touch",
    contactLead:
      "Questions about an app, feedback, or just want to say hello? Drop us an email.",
    contactCta: "Email us",

    footerBlurb: "Carefully crafted apps for iPhone and iPad.",
    footerAppsTitle: "Apps",
    footerContactTitle: "Contact",
    footerRights: (year, name) => `© ${year} ${name}. All rights reserved.`,

    notFoundTitle: "Page not found",
    notFoundLead:
      "The page you're looking for doesn't exist or has moved. Try starting from the home page.",
    backHome: "Back to home",
  },

  tr: {
    htmlLang: "tr",
    dateLocale: "tr-TR",
    switchToAll: "English",
    switchToAllLabel: "Read in English",
    skip: "İçeriğe geç",
    home: "Ana sayfa",
    navLabel: "Ana menü",
    breadcrumbLabel: "Sayfa yolu",
    siteTitle: "iPhone ve iPad uygulamaları",
    navApps: "Uygulamalar",
    navContact: "İletişim",
    languageLabel: "Dil",
    themeToggle: "Koyu temayı aç/kapat",

    heroEyebrow: "iPhone ve iPad için uygulamalar",
    heroTitle: "Özenle tasarlanmış <em>küçük</em> uygulamalar.",
    heroLead:
      "Sade, çevrimdışı çalışan ve gününüze uyum sağlayan odaklı uygulamalar geliştiriyoruz — karmaşa yok, gürültü yok.",
    heroCta: "Uygulamaları keşfedin",
    heroSecondary: "İletişime geçin",

    appsTitle: "Uygulamalarımız",
    appsLead:
      "Her biri tek bir işi iyi yapmak için tasarlanmış, iPhone ve iPad uygulamaları.",
    exploreApp: (name) => `${name} uygulamasını keşfet`,
    comingSoon: "Çok yakında",
    onTheAppStore: "App Store'da",

    appStoreButton: "App Store'da görüntüle",
    privacyTitle: "Gizlilik Politikası",
    termsTitle: "Kullanım Koşulları",
    privacyShort: "Gizlilik",
    termsShort: "Koşullar",
    lastUpdated: "Son güncelleme",
    minRead: (n) => `${n} dk okuma`,
    appliesTo: (name) => `iOS için ${name} uygulaması`,
    read: "Oku",

    docsTitle: "Gizlilik ve Koşullar",
    docsLead: "Verilerinizin nasıl işlendiği ve uygulamayı kullanma kuralları.",
    highlightsTitle: "Bir bakışta",

    supportTitle: (name) => `${name} için yardıma mı ihtiyacınız var?`,
    supportLead:
      "Sorunuz mu var, geri bildirimde mi bulunmak istiyorsunuz ya da bir şey beklediğiniz gibi çalışmıyor mu? Bize e-posta gönderin, en kısa sürede dönüş yapalım.",
    supportCta: "Destek için yazın",

    tocTitle: "Bu sayfada",
    relatedTitle: "İlgili belge",
    backToApp: (name) => `Tüm ${name} belgeleri`,
    footQuestions: "Sorunuz mu var? Bize yazın:",

    contactTitle: "Bize ulaşın",
    contactLead:
      "Bir uygulamayla ilgili sorunuz, geri bildiriminiz ya da sadece bir merhabanız mı var? Bize e-posta gönderin.",
    contactCta: "E-posta gönderin",

    footerBlurb: "iPhone ve iPad için özenle geliştirilmiş uygulamalar.",
    footerAppsTitle: "Uygulamalar",
    footerContactTitle: "İletişim",
    footerRights: (year, name) => `© ${year} ${name}. Tüm hakları saklıdır.`,

    notFoundTitle: "Sayfa bulunamadı",
    notFoundLead:
      "Aradığınız sayfa mevcut değil veya taşınmış. Ana sayfadan başlamayı deneyin.",
    backHome: "Ana sayfaya dön",
  },
};
