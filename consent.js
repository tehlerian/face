/* ═══════════════════════════════════════════════════════════
   consent.js — БИСКВИТКИ + GOOGLE ANALYTICS + META PIXEL (общо за всички страници)

   Този файл се зарежда от всяка страница веднага след
   библиотеката на Silktide Consent Manager:

     <script src="…/silktide-consent-manager.js"></script>
     <script src="consent.js"></script>

   ★ Всичко за банера с бисквитки, Google Analytics и Meta Pixel
     се променя САМО ТУК — не е нужно да се пипа всяка страница.
     Кодът на Meta Pixel НЕ се слага в страниците: оттук той се
     зарежда само след съгласие за „Маркетингови“ бисквитки.

   Какво може да се смени:
     • GA_ID            — номерът на Google Analytics 4
     • META_PIXEL_ID    — номерът на Meta Pixel (рекламите във Facebook и Instagram)
     • COOKIE_COLORS    — цветовете на банера
     • COOKIE_TEXTS     — текстовете на банера и настройките
═══════════════════════════════════════════════════════════ */

var GA_ID = 'G-J3RM10J6K9';
var META_PIXEL_ID = '4501509529994070';

var COOKIE_COLORS = {
  primaryColor:            '#B8892E',
  backgroundColor:         '#faf8f4',
  textColor:               '#4b494b',
  iconColor:               '#B8892E',
  iconBackgroundColor:     '#FAF8F4',
  backdropBackgroundColor: '#00000033'
};

var COOKIE_TEXTS = {
  essentialLabel:  'Задължителни',
  essentialDesc:   '<p>Задължителни бисквитки</p>',
  analyticsLabel:  'Аналитични',
  analyticsDesc:   '<p>Google Analytics: показва ни кои страници се четат. Без вашето съгласие работи без бисквитки.</p>',
  marketingLabel:  'Маркетингови',
  marketingDesc:   '<p>Meta Pixel: измерва рекламите ни във Facebook и Instagram и ни позволява да ги показваме на хора, посетили сайта. Зарежда се само ако го разрешите.</p>',
  promptText:      '<p>С ваше съгласие използваме бисквитки, за да виждаме кои страници се четат, да измерваме рекламите си във Facebook и Instagram и да ги показваме на хора, посетили сайта. Подробности има в <a href="/privacy-policy.html">Политиката за поверителност</a>.</p>',
  acceptAll:       'Приеми',
  acceptAllAria:   'Приеми бисквитки',
  reject:          'Откажи',
  rejectAria:      'Откажи бисквитки',
  preferences:     'Настройки',
  preferencesAria: 'Настройки на бисквитки',
  prefsTitle:      'Настройване на бисквитките',
  prefsText:       '<p>Уважаваме вашето желание за анонимност</p>',
  save:            'Запази и Затвори'
};

/* Същите текстове на английски — показват се на страниците с <html lang="en"> */
var COOKIE_TEXTS_EN = {
  essentialLabel:  'Essential',
  essentialDesc:   '<p>Essential cookies</p>',
  analyticsLabel:  'Analytics',
  analyticsDesc:   '<p>Google Analytics: shows us which pages people read. Without your consent it works without cookies.</p>',
  marketingLabel:  'Marketing',
  marketingDesc:   '<p>Meta Pixel: measures our Facebook and Instagram ads and lets us show them to people who have visited the site. It loads only if you allow it.</p>',
  promptText:      '<p>With your consent we use cookies to see which pages people read, to measure our Facebook and Instagram ads and to show them to people who have visited the site. Details are in our <a href="/privacy-policy.html">Privacy Policy</a> (in Bulgarian).</p>',
  acceptAll:       'Accept',
  acceptAllAria:   'Accept cookies',
  reject:          'Decline',
  rejectAria:      'Decline cookies',
  preferences:     'Settings',
  preferencesAria: 'Cookie settings',
  prefsTitle:      'Cookie settings',
  prefsText:       '<p>We respect your wish for privacy</p>',
  save:            'Save and close'
};

/* ════════════════════════════════════════════════
   НЕ Е НУЖНО ДА СЕ РЕДАКТИРА ПО-ДОЛУ
════════════════════════════════════════════════ */

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

/* 1. Consent Mode v2 — по подразбиране всичко по избор е "denied",
      освен ако посетителят вече е дал съгласие при предишно посещение. */
(function () {
  function stored(key) {
    try { return localStorage.getItem(key) === 'true'; } catch (e) { return false; }
  }
  var analytics = stored('stcm.consent.analytics') ? 'granted' : 'denied';
  var marketing = stored('stcm.consent.marketing') ? 'granted' : 'denied';
  gtag('consent', 'default', {
    analytics_storage:     analytics,
    ad_storage:            marketing,
    ad_user_data:          marketing,
    ad_personalization:    marketing,
    functionality_storage: 'granted',
    security_storage:      'granted'
  });
})();

/* 2. Цветове на банера (надписват стойностите по подразбиране на Silktide) */
(function () {
  var css = '#stcm-wrapper{' +
    '--boxShadow:-5px 5px 10px 0px #00000012, 0px 0px 50px 0px #0000001a;' +
    '--fontFamily:Helvetica Neue, Segoe UI, Arial, sans-serif;' +
    '--primaryColor:' + COOKIE_COLORS.primaryColor + ';' +
    '--backgroundColor:' + COOKIE_COLORS.backgroundColor + ';' +
    '--textColor:' + COOKIE_COLORS.textColor + ';' +
    '--backdropBackgroundColor:' + COOKIE_COLORS.backdropBackgroundColor + ';' +
    '--backdropBackgroundBlur:0px;' +
    '--iconColor:' + COOKIE_COLORS.iconColor + ';' +
    '--iconBackgroundColor:' + COOKIE_COLORS.iconBackgroundColor + ';' +
    '}';
  var style = document.createElement('style');
  style.id = 'silktide-consent-manager-overrides';
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);
})();

/* 3. Meta Pixel — зарежда се само след съгласие за „Маркетингови“: при
      натискане в банера или при следващо посещение, ако съгласието вече е
      дадено (onAccept в т. 4). При оттегляне спира да изпраща данни. */
function loadMetaPixel() {
  if (window.fbq) { fbq('consent', 'grant'); return; }
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

/* 4. Silktide Consent Manager — банерът с бисквитки */
(function () {
  if (!window.silktideConsentManager) return;
  var T = /^en/i.test(document.documentElement.lang || '') ? COOKIE_TEXTS_EN : COOKIE_TEXTS;
  window.silktideConsentManager.init({
    backdrop: { show: false },
    icon:     { position: 'bottomRight' },
    prompt:   { position: 'bottomRight' },
    consentTypes: [
      {
        id: 'essential',
        label: T.essentialLabel,
        description: T.essentialDesc,
        required: true
      },
      {
        id: 'analytics',
        label: T.analyticsLabel,
        description: T.analyticsDesc,
        defaultValue: false,
        /* само включва бисквитките; самият Google Analytics се зарежда винаги (т. 5) */
        gtag: 'analytics_storage'
      },
      {
        id: 'marketing',
        label: T.marketingLabel,
        description: T.marketingDesc,
        defaultValue: false,
        gtag: ['ad_storage', 'ad_user_data', 'ad_personalization'],
        onAccept: loadMetaPixel,
        onReject: function () {
          if (window.fbq) fbq('consent', 'revoke');
        }
      }
    ],
    text: {
      prompt: {
        description: T.promptText,
        acceptAllButtonText: T.acceptAll,
        acceptAllButtonAccessibleLabel: T.acceptAllAria,
        rejectNonEssentialButtonText: T.reject,
        rejectNonEssentialButtonAccessibleLabel: T.rejectAria,
        preferencesButtonText: T.preferences,
        preferencesButtonAccessibleLabel: T.preferencesAria
      },
      preferences: {
        title: T.prefsTitle,
        description: T.prefsText,
        saveButtonText: T.save,
        saveButtonAccessibleLabel: T.save,
        creditLinkText: '+',
        creditLinkAccessibleLabel: '+'
      }
    }
  });
})();

/* 5. Google Analytics 4 — зарежда се при всяко посещение; докато няма съгласие
      за „Аналитични“, работи без бисквитки (Consent Mode v2). Съгласието само
      включва бисквитките, затова GA не се зарежда втори път. */
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
