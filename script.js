// Change this one line to your real inbox before going live.
const CONTACT_EMAIL = "geowinsg@gmail.com";
// FormSubmit form ID (private alias for CONTACT_EMAIL, issued after activation).
const FORM_ID = "2dc91d1f48317dc6e7cb3047cf5b83d2";
const REQUEST_TIMEOUT_MS = 15000;

// On-page text. Language pages override these through window.GEOWIN_T (see /th/, /vi/ etc.).
const T = Object.assign({
  scoreLow: "AI tools have very little to go on. The upside: these are some of the fastest things to fix.",
  scoreLowCta: "Get a free snapshot",
  scoreMid: "You're findable, but probably not first. The gaps you left unticked are usually why a competitor gets named ahead of you.",
  scoreMidCta: "See who's ahead of you",
  scoreHigh: "A strong foundation. The next step is measuring how often AI tools actually name you, and where you're missing.",
  scoreHighCta: "Measure it for free",
  errBoth: "Add your work email and your website, for example yourcompany.com.",
  errEmail: "Check your email address.",
  errSite: "Add your website, for example yourcompany.com.",
  sending: "Sending your request…",
  autoresponse: (site) => "Thanks for requesting a free AI snapshot of " + site +
    ". We'll run your buyer questions on the main AI tools and send your one-page snapshot within two working days. " +
    "If you have anything to add, just reply to this email. Hugh and Hugo, GeoWin Consultancy",
  quoteAutoresponse: (site) => "Thanks for requesting a tailored solutions quote for " + site +
    ". We'll reply to arrange a short conversation about your visibility strategy. " +
    "If you have anything to add, just reply to this email. Hugh and Hugo, GeoWin Consultancy",
  submitSnapshot: "Request my free snapshot",
  submitQuote: "Request my quote",
  sent: (email) => "Request accepted. We'll email your snapshot to " + email + " within two working days.",
  failed: (email) => "We couldn't send that request from the page. Your details are still in the form, or you can email us at " + email + ".",
  failedUncertain: (email) => "We couldn't confirm whether that request reached us, so nothing was resent automatically and your details are still in the form. You can email us to ask whether that previous enquiry arrived, rather than sending a new request, at " + email + ":"
}, window.GEOWIN_T || {});

// Lead emails to us stay in English whatever the page language.
const PAGE_LANG = document.documentElement.lang || "en";

// Success, failure and uncertain copy is resolved explicitly by page
// language here, rather than using window.GEOWIN_T.sent or
// window.GEOWIN_T.failed, whose existing localized wording promises an
// automatic confirmation or says an email app will open automatically.
// The provider's _autoresponse does not work for AJAX submissions or when
// reCAPTCHA is disabled (both apply here), so success copy says only that
// the request was accepted; the existing _autoresponse field is retained
// in the payload for compatibility but is never promised to the user.
// Failure and uncertain outcomes never open a mail app automatically; the
// link appended to the status message is the explicit, user-initiated
// email action, labelled as a resubmission fallback after a definite
// failure and as a follow-up asking whether a previous enquiry arrived
// after an uncertain outcome. The site publishes only the five languages
// below; an unsupported language falls back to English explicitly instead
// of claiming a localized message.
const UI_COPY = {
  en: {
    sent: (email) => "Request accepted. We'll email your snapshot to " + email + " within two working days.",
    sentQuote: (email) => "Quote request accepted. We'll reply to " + email + " about your tailored solutions quote.",
    submitSnapshot: "Request my free snapshot",
    submitQuote: "Request my quote",
    failed: (email) => "We couldn't send that request from the page. Your details are still in the form. You can email us at " + email + " instead:",
    failedUncertain: (email) => "We couldn't confirm whether that request reached us, so nothing was resent automatically and your details are still in the form. You can email us to ask whether that previous enquiry arrived, rather than sending a new request, at " + email + ":",
    emailAction: "Email this request to us instead",
    followUpAction: "Email us to ask whether that previous enquiry arrived"
  },
  "zh-Hant": {
    sent: (email) => "我們已接受你的申請。我們會在兩個工作天內把快照寄到 " + email + "。",
    sentQuote: (email) => "我們已接受你的報價申請。我們會寄到 " + email + "，與你討論專屬的可見度策略。",
    submitSnapshot: "申請免費快照",
    submitQuote: "申請專屬報價",
    failed: (email) => "我們無法從網頁送出這份申請。你的資料仍保留在表格中。你可以改為寄信到 " + email + " 給我們：",
    failedUncertain: (email) => "我們無法確認這份申請是否已送達，因此沒有自動重新送出，你的資料仍保留在表格中。你可以寄信到 " + email + " 詢問先前的申請是否已送達，而不是再送出一份新申請：",
    emailAction: "改用電子郵件寄出這份申請",
    followUpAction: "寄信詢問先前的申請是否已送達"
  },
  th: {
    sent: (email) => "เราได้รับคำขอของคุณเรียบร้อยแล้ว เราจะส่งสแนปช็อตไปที่ " + email + " ภายในสองวันทำการ",
    sentQuote: (email) => "ได้รับคำขอใบเสนอราคาแล้ว เราจะตอบกลับไปที่ " + email + " เพื่อพูดคุยเรื่องกลยุทธ์การมองเห็นสำหรับธุรกิจของคุณ",
    submitSnapshot: "ขอรับสแนปช็อตฟรี",
    submitQuote: "ขอรับใบเสนอราคา",
    failed: (email) => "เราไม่สามารถส่งคำขอนี้จากหน้าเว็บได้ ข้อมูลของคุณยังอยู่ในแบบฟอร์ม คุณสามารถอีเมลหาเราที่ " + email + " แทนได้:",
    failedUncertain: (email) => "เราไม่สามารถยืนยันได้ว่าคำขอนี้ส่งมาถึงเราหรือไม่ จึงไม่ได้ส่งซ้ำโดยอัตโนมัติ และข้อมูลของคุณยังอยู่ในแบบฟอร์ม คุณสามารถอีเมลหาเราที่ " + email + " เพื่อถามว่าคำขอก่อนหน้านี้มาถึงเราหรือไม่ แทนที่จะส่งคำขอใหม่:",
    emailAction: "อีเมลคำขอนี้ถึงเราแทน",
    followUpAction: "อีเมลถามว่าคำขอก่อนหน้านี้มาถึงเราหรือไม่"
  },
  id: {
    sent: (email) => "Permintaan telah diterima. Kami akan mengirim snapshot ke " + email + " dalam dua hari kerja.",
    sentQuote: (email) => "Permintaan penawaran telah diterima. Kami akan membalas ke " + email + " untuk membahas strategi visibilitas untuk bisnis Anda.",
    submitSnapshot: "Minta snapshot gratis",
    submitQuote: "Minta penawaran",
    failed: (email) => "Kami tidak dapat mengirim permintaan tersebut dari halaman ini. Detail Anda masih ada di formulir. Anda dapat mengirim email kepada kami di " + email + " sebagai gantinya:",
    failedUncertain: (email) => "Kami tidak dapat memastikan apakah permintaan tersebut sudah sampai kepada kami, jadi permintaan tersebut tidak dikirim ulang secara otomatis dan detail Anda masih ada di formulir. Anda dapat mengirim email kepada kami di " + email + " untuk menanyakan apakah permintaan sebelumnya sudah sampai, daripada mengirim permintaan baru:",
    emailAction: "Kirim permintaan ini melalui email kepada kami",
    followUpAction: "Email kami untuk menanyakan apakah permintaan sebelumnya sudah sampai"
  },
  vi: {
    sent: (email) => "Yêu cầu đã được tiếp nhận. Chúng tôi sẽ gửi ảnh chụp tới " + email + " trong vòng hai ngày làm việc.",
    sentQuote: (email) => "Đã tiếp nhận yêu cầu báo giá. Chúng tôi sẽ phản hồi tới " + email + " để trao đổi về chiến lược hiển thị cho doanh nghiệp của bạn.",
    submitSnapshot: "Yêu cầu ảnh chụp miễn phí",
    submitQuote: "Yêu cầu báo giá",
    failed: (email) => "Chúng tôi không thể gửi yêu cầu này từ trang. Thông tin của bạn vẫn còn trong biểu mẫu. Bạn có thể gửi email cho chúng tôi tại " + email + " thay thế:",
    failedUncertain: (email) => "Chúng tôi không thể xác nhận yêu cầu này đã đến với chúng tôi hay chưa, nên yêu cầu đã không được gửi lại tự động và thông tin của bạn vẫn còn trong biểu mẫu. Bạn có thể gửi email cho chúng tôi tại " + email + " để hỏi xem yêu cầu trước đó đã đến chưa, thay vì gửi một yêu cầu mới:",
    emailAction: "Gửi yêu cầu này qua email cho chúng tôi",
    followUpAction: "Gửi email để hỏi xem yêu cầu trước đó đã đến chưa"
  }
};

function resolveUiCopy() {
  const raw = (PAGE_LANG || "").trim().toLowerCase().replace(/_/g, "-");
  if (raw === "en" || raw.startsWith("en-")) return UI_COPY.en;
  if (raw === "zh" || raw.startsWith("zh-")) return UI_COPY["zh-Hant"];
  if (raw === "th" || raw.startsWith("th-")) return UI_COPY.th;
  if (raw === "id" || raw.startsWith("id-")) return UI_COPY.id;
  if (raw === "vi" || raw.startsWith("vi-")) return UI_COPY.vi;
  return UI_COPY.en;
}
const uiCopy = resolveUiCopy();

/* ---------- Privacy-first analytics adapter (disabled by default) ----------
   Local/testable only: no provider, transport, external loader, cookies,
   storage, identifiers, global event queue, account config or real
   collection in this repository. A test may inject a sink before this
   script runs:

     window.__GEOWIN_ANALYTICS_TEST__ = { enabled: true, sink: (event) => {} };

   Nothing is buffered while disabled/absent, and an absent, disabled,
   throwing or rejecting sink cannot alter navigation or enquiry behaviour:
   calls are synchronous, isolated, never awaited and never retried.

   Finite event schema (payloads are frozen and carry only these keys):
     page_view             { event, path, locale, referrer }
     snapshot_cta_click    { event, path, locale, cta }
     quote_cta_click       { event, path, locale, cta }
     snapshot_request_accepted { event, path, locale }
     quote_request_accepted    { event, path, locale }
   path is a fixed canonical homepage path (/, /zh, /th, /id, /vi): the
   trailing-slash and index.html aliases of those paths normalize to the
   canonical path, and no raw path, query, hash or referrer is ever sent.
   locale is the matching allowlisted locale (en, zh-Hant, th, id, vi).
   referrer is a coarse category only (direct, internal, ai, search,
   social, referral, unknown), classified locally from the hostname with
   exact or dot-boundary host matching; the hostname/URL itself is never
   emitted. cta is an allowlisted DOM-location category (header, hero,
   snapshot_offer, score, preview, industry, sticky, solutions, other).

   Scope and attribution limits: only genuine explicit contact CTAs emit
   click events -- quote only when the link carries data-intent="quote",
   snapshot otherwise -- matching the intent those links already select.
   General main-nav Contact navigation emits nothing and retains the
   user's selected intent, and changing the intent radio itself emits
   nothing. Acceptance events fire once only on the existing
   provider-confirmed acceptance branch (HTTP ok with success true/"true");
   "accepted" never means delivered or qualified, and invalid, honeypot,
   duplicate, rejected, uncertain or timed-out submissions emit nothing.
   There is no session/user stitching, so counts cannot be attributed to
   individuals or journeys, and the finite referrer host lists are coarse
   categories, not an exhaustive source taxonomy. The proposed future
   provider candidate is Umami's free tier, subject to separate plan,
   privacy, terms and owner-configuration review with no paid commitment;
   any loader, config or privacy disclosure is a separately gated issue. */
const analytics = (function () {
  const canonical = (path, locale) => Object.freeze({ path, locale });
  const HOMEPAGES = Object.freeze({
    "/": canonical("/", "en"),
    "/index.html": canonical("/", "en"),
    "/zh": canonical("/zh", "zh-Hant"),
    "/zh/": canonical("/zh", "zh-Hant"),
    "/zh/index.html": canonical("/zh", "zh-Hant"),
    "/th": canonical("/th", "th"),
    "/th/": canonical("/th", "th"),
    "/th/index.html": canonical("/th", "th"),
    "/id": canonical("/id", "id"),
    "/id/": canonical("/id", "id"),
    "/id/index.html": canonical("/id", "id"),
    "/vi": canonical("/vi", "vi"),
    "/vi/": canonical("/vi", "vi"),
    "/vi/index.html": canonical("/vi", "vi")
  });
  const CTA_CATEGORIES = Object.freeze([
    "header", "hero", "snapshot_offer", "score", "preview", "industry", "sticky", "solutions", "other"
  ]);
  const SITE_HOST = "geowin.vercel.app";
  const stripDot = (host) => (host.endsWith(".") ? host.slice(0, -1) : host);
  let currentHost = "";
  try {
    currentHost = stripDot((window.location.hostname || "").toLowerCase());
  } catch (error) {
    currentHost = "";
  }
  // Exact or dot-boundary hostname matching only; substring matches are
  // never accepted, so google.com.evil.example and notgoogle.com stay
  // "referral" rather than becoming "search".
  const REFERRER_GROUPS = Object.freeze({
    ai: Object.freeze([
      "chatgpt.com", "chat.openai.com", "openai.com", "perplexity.ai",
      "claude.ai", "anthropic.com", "gemini.google.com", "copilot.microsoft.com",
      "deepseek.com", "chat.deepseek.com", "grok.com", "x.ai", "you.com",
      "poe.com", "meta.ai", "mistral.ai"
    ]),
    search: Object.freeze([
      "google.com", "google.com.sg", "google.co.uk", "google.com.au", "google.ca",
      "google.de", "google.fr", "google.co.in", "google.co.jp", "google.com.hk",
      "google.com.tw", "google.co.th", "google.co.id", "google.com.vn",
      "google.com.my", "bing.com", "duckduckgo.com", "yahoo.com", "baidu.com",
      "yandex.com", "yandex.ru", "ecosia.org", "startpage.com", "search.brave.com"
    ]),
    social: Object.freeze([
      "linkedin.com", "lnkd.in", "facebook.com", "fb.com", "instagram.com",
      "x.com", "twitter.com", "t.co", "reddit.com", "youtube.com", "youtu.be",
      "tiktok.com", "threads.net", "telegram.org", "t.me", "whatsapp.com",
      "pinterest.com", "medium.com", "quora.com"
    ])
  });

  const hostMatches = (host, domain) => host === domain || host.endsWith("." + domain);

  function classifyReferrer(raw) {
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) return "direct";
    let url;
    try {
      url = new URL(value);
    } catch (error) {
      return "unknown";
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return "unknown";
    let host = (url.hostname || "").toLowerCase();
    if (host.endsWith(".")) host = host.slice(0, -1);
    if (!host || host.startsWith("[")) return "unknown";
    if (hostMatches(host, SITE_HOST)) return "internal";
    if (currentHost && host === currentHost) return "internal";
    const groups = ["ai", "search", "social"];
    for (let i = 0; i < groups.length; i += 1) {
      const name = groups[i];
      if (REFERRER_GROUPS[name].some((domain) => hostMatches(host, domain))) return name;
    }
    return "referral";
  }

  function ctaCategory(link) {
    if (!link || typeof link.closest !== "function") return null;
    if (link.id === "score-cta" || link.closest("#score-cta")) return "score";
    if (link.closest("#sticky-cta")) return "sticky";
    if (link.closest(".solutions-cta")) return "solutions";
    if (link.closest(".site-header")) return "header";
    if (link.closest(".hero")) return "hero";
    if (link.closest(".managed-snapshot-cta")) return "snapshot_offer";
    if (link.closest(".snapshot-preview-cta")) return "preview";
    if (link.closest(".industry-cta")) return "industry";
    return "other";
  }

  // A hidden control (e.g. the score CTA before any check is ticked) is not
  // a user-reachable activation, so a programmatic dispatch on it emits
  // nothing.
  function isUserVisible(link) {
    try {
      if (!link || link.hidden) return false;
      let el = link;
      while (el && el.nodeType === 1) {
        if (el.hidden) return false;
        el = el.parentElement;
      }
      if (typeof link.getClientRects !== "function" || !link.getClientRects().length) return false;
      if (typeof getComputedStyle === "function") {
        const style = getComputedStyle(link);
        if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse") return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  let page = null;
  let sink = null;
  try {
    const pathname = window.location.pathname || "";
    if (Object.prototype.hasOwnProperty.call(HOMEPAGES, pathname)) page = HOMEPAGES[pathname];
  } catch (error) {
    page = null;
  }
  if (page) {
    try {
      const config = window.__GEOWIN_ANALYTICS_TEST__;
      if (config && config.enabled === true && typeof config.sink === "function") sink = config.sink;
    } catch (error) {
      sink = null;
    }
  }
  let referrer = "direct";
  if (sink) {
    try {
      referrer = classifyReferrer(document.referrer);
    } catch (error) {
      referrer = "unknown";
    }
  }
  let pageViewSent = false;

  function deliver(payload) {
    if (!sink || !page) return;
    try {
      const result = sink(Object.freeze(payload));
      if (result && typeof result.then === "function") {
        try {
          result.then(undefined, () => {});
        } catch (error) {
          // A broken sink must never affect the form, navigation or focus.
        }
      }
    } catch (error) {
      // A broken sink must never affect the form, navigation or focus.
    }
  }

  return Object.freeze({
    pageView() {
      if (!sink || !page || pageViewSent) return;
      pageViewSent = true;
      deliver({ event: "page_view", path: page.path, locale: page.locale, referrer });
    },
    ctaClick(link) {
      if (!sink || !page) return;
      const category = ctaCategory(link);
      if (!category || CTA_CATEGORIES.indexOf(category) === -1) return;
      if (!isUserVisible(link)) return;
      let intent = "snapshot";
      try {
        intent = link.getAttribute("data-intent") === "quote" ? "quote" : "snapshot";
      } catch (error) {
        intent = "snapshot";
      }
      deliver({
        event: intent === "quote" ? "quote_cta_click" : "snapshot_cta_click",
        path: page.path, locale: page.locale, cta: category
      });
    },
    requestAccepted(intent) {
      if (!sink || !page) return;
      deliver({
        event: intent === "quote" ? "quote_request_accepted" : "snapshot_request_accepted",
        path: page.path, locale: page.locale
      });
    }
  });
})();
analytics.pageView();

(function () {
  const $ = (sel) => document.querySelector(sel);

  // Footer contact link follows CONTACT_EMAIL.
  const contact = $("#contact-link");
  if (contact) { contact.href = "mailto:" + CONTACT_EMAIL; contact.textContent = CONTACT_EMAIL; }

  /* ---------- Snapshot explorer: user-controlled stage tabs ----------
     Progressive enhancement: without JS every stage panel stays readable.
     With JS only the selected stage is shown; arrow keys move between
     tabs (automatic activation), Home/End jump to the ends. */
  const explorer = $("[data-snapshot-explorer]");
  if (explorer) {
    const tabs = Array.from(explorer.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    if (tabs.length && panels.every(Boolean)) {
      explorer.classList.add("is-enhanced");
      const selectTab = (index, focus) => {
        tabs.forEach((tab, i) => {
          const selected = i === index;
          tab.setAttribute("aria-selected", selected ? "true" : "false");
          tab.tabIndex = selected ? 0 : -1;
          panels[i].hidden = !selected;
        });
        if (focus) tabs[index].focus();
      };
      tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => selectTab(i, false));
        tab.addEventListener("keydown", (event) => {
          let next = null;
          if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (i + 1) % tabs.length;
          else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = tabs.length - 1;
          if (next !== null) { event.preventDefault(); selectTab(next, true); }
        });
      });
      const initial = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
      selectTab(initial >= 0 ? initial : 0, false);
    }
  }

  /* ---------- Discovery tabs: illustrative industry examples ----------
     Same progressive-enhancement pattern as the snapshot explorer above:
     without JS every panel stays readable; with JS only the selected
     panel is shown. Arrow keys move between tabs (automatic activation),
     Home/End jump to the ends. */
  const discovery = $("[data-discovery-tabs]");
  if (discovery) {
    const dtabs = Array.from(discovery.querySelectorAll('[role="tab"]'));
    const dpanels = dtabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    if (dtabs.length && dpanels.every(Boolean)) {
      discovery.classList.add("is-enhanced");
      const selectDiscovery = (index, focus) => {
        dtabs.forEach((tab, i) => {
          const selected = i === index;
          tab.setAttribute("aria-selected", selected ? "true" : "false");
          tab.tabIndex = selected ? 0 : -1;
          dpanels[i].hidden = !selected;
        });
        if (focus) dtabs[index].focus();
      };
      dtabs.forEach((tab, i) => {
        tab.addEventListener("click", () => selectDiscovery(i, false));
        tab.addEventListener("keydown", (event) => {
          let next = null;
          if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (i + 1) % dtabs.length;
          else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (i - 1 + dtabs.length) % dtabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = dtabs.length - 1;
          if (next !== null) { event.preventDefault(); selectDiscovery(next, true); }
        });
      });
      const dinitial = dtabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
      selectDiscovery(dinitial >= 0 ? dinitial : 0, false);
    }
  }

  /* ---------- Reveal on scroll (progressive enhancement) ----------
     Content is fully visible without JS, when IntersectionObserver is
     unavailable, and under reduced motion. With JS, sections below the
     hero start hidden only after this code adds .reveal-init, then the
     observer reveals each once; a safety timeout reveals any remainder
     so essential content can never stay hidden by this enhancement. */
  const prefersReducedMotion = typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = Array.from(document.querySelectorAll("main section:not(.hero)"));
    if (revealTargets.length) {
      revealTargets.forEach((el) => el.classList.add("reveal-init"));
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: "0px 0px -8% 0px" });
      revealTargets.forEach((el) => revealObserver.observe(el));
      setTimeout(() => {
        revealTargets.forEach((el) => el.classList.add("is-revealed"));
        revealObserver.disconnect();
      }, 4000);
    }
  }

  /* ---------- Six quick checks ---------- */
  const checks = Array.from(document.querySelectorAll("#checks input"));
  function updateScore() {
    const n = checks.filter((c) => c.checked).length;
    const fill = $("#score-fill");
    fill.style.width = (n / 6) * 100 + "%";
    fill.classList.toggle("is-good", n >= 5);
    $("#score-num").textContent = n;
    const text = $("#score-text");
    const cta = $("#score-cta");
    const touched = checks.some((c) => c.dataset.touched);
    if (!touched) return;
    cta.hidden = false;
    if (n <= 2) {
      text.textContent = T.scoreLow;
      cta.textContent = T.scoreLowCta;
    } else if (n <= 4) {
      text.textContent = T.scoreMid;
      cta.textContent = T.scoreMidCta;
    } else {
      text.textContent = T.scoreHigh;
      cta.textContent = T.scoreHighCta;
    }
  }
  checks.forEach((c) => c.addEventListener("change", () => { c.dataset.touched = "1"; updateScore(); }));

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  const status = $("#form-status");
  let submitting = false;

  // Quote or free snapshot: the visible choice in the form is the single
  // source of truth. Contact links carry data-intent="quote" when they mean
  // a quote; every other contact link means the free snapshot. The submit
  // label follows the selection so the button never promises the other offer.
  const selectedIntent = () => {
    if (!form) return "snapshot";
    const checked = form.querySelector('input[name="intent"]:checked');
    return checked && checked.value === "quote" ? "quote" : "snapshot";
  };
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;
  const syncIntentLabel = () => {
    if (!submitButton) return;
    submitButton.textContent = selectedIntent() === "quote" ? uiCopy.submitQuote : uiCopy.submitSnapshot;
  };
  if (form) {
    form.querySelectorAll('input[name="intent"]').forEach((input) => {
      input.addEventListener("change", syncIntentLabel);
    });
    syncIntentLabel();
  }
  const setIntent = (intent) => {
    if (!form) return;
    const radio = form.querySelector('input[name="intent"][value="' + (intent === "quote" ? "quote" : "snapshot") + '"]');
    if (!radio) return;
    if (!radio.checked) radio.checked = true;
    syncIntentLabel();
  };

  function isValidWebsite(raw) {
    const value = (raw || "").trim();
    if (!value || value.startsWith("//") || /[\s\\\u0000-\u001f\u007f]/.test(value)) return false;
    const schemeWithSlashes = value.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):\/\//);
    if (schemeWithSlashes) {
      if (!/^https?$/i.test(schemeWithSlashes[1]) || value.slice(schemeWithSlashes[0].length).startsWith("/")) return false;
    } else {
      const colon = value.indexOf(":");
      const delimiter = value.search(/[/?#]/);
      if (colon !== -1 && (delimiter === -1 || colon < delimiter) && !/^\d+(?:[/?#].*)?$/.test(value.slice(colon + 1))) return false;
    }
    let url;
    try {
      url = new URL(schemeWithSlashes ? value : "https://" + value);
    } catch (e) {
      return false;
    }
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password) return false;
    let hostname = url.hostname;
    if (!hostname || hostname.startsWith("[")) return false;
    if (hostname.endsWith(".")) hostname = hostname.slice(0, -1);
    if (!hostname || hostname.length > 253) return false;
    const labels = hostname.split(".");
    if (labels.length < 2) return false;
    if (labels.some((label) => !label || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label))) return false;
    if (labels.length === 4 && labels.every((label) => /^\d+$/.test(label) && Number(label) <= 255)) return true;
    const tld = labels[labels.length - 1];
    return /^xn--[a-z0-9-]+$/i.test(tld) || /^[a-z]{2,}$/i.test(tld);
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitting) return;
      status.classList.remove("is-error");
      const email = form.elements.email;
      const site = form.elements.website;
      const emailOk = email.value.trim() !== "" && email.checkValidity();
      const siteOk = isValidWebsite(site.value);
      email.setAttribute("aria-invalid", emailOk ? "false" : "true");
      site.setAttribute("aria-invalid", siteOk ? "false" : "true");
      if (!emailOk || !siteOk) {
        status.classList.add("is-error");
        status.textContent = !emailOk && !siteOk
          ? T.errBoth
          : !emailOk ? T.errEmail : T.errSite;
        (!emailOk ? email : site).focus();
        return;
      }

      const v = (name) => (form.elements[name].value || "").trim();
      const isQuote = selectedIntent() === "quote";
      const enquiryLabel = isQuote ? "Tailored solutions quote" : "Free AI snapshot";
      const lines = [
        "Enquiry type: " + enquiryLabel,
        "Email: " + v("email"),
        "Website: " + v("website"),
        "Name: " + (v("name") || "Not given"),
        "What we sell: " + (v("service") || "Not given"),
        "Main market: " + (v("market") || "Not given")
      ];
      const done = checks.filter((c) => c.dataset.touched).length ? checks.filter((c) => c.checked).length + " of 6" : "";
      if (done) lines.push("Quick checks: " + done);
      if (v("notes")) lines.push("Notes: " + v("notes"));

      if (PAGE_LANG !== "en") lines.push("Page language: " + PAGE_LANG);
      const subject = (PAGE_LANG !== "en" ? "[" + PAGE_LANG.toUpperCase() + "] " : "") +
        (isQuote ? "Tailored solutions quote request: " : "Free AI snapshot request: ") + v("website");
      const mailtoHref = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      // Uncertain delivery gets a distinct follow-up draft, not a fresh
      // request: it asks whether the previous enquiry arrived and says not
      // to treat it as a new request unless that enquiry did not arrive.
      // The entered details are included only so the previous enquiry can
      // be identified. Lead emails stay in English whatever the page language.
      const followUpSubject = (PAGE_LANG !== "en" ? "[" + PAGE_LANG.toUpperCase() + "] " : "") + "Follow-up: did my previous enquiry arrive? " + v("website");
      const followUpMailtoHref = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(followUpSubject) +
        "&body=" + encodeURIComponent(
          "Hello,\n\n" +
          "I recently submitted a " + (isQuote ? "tailored solutions quote request" : "request for a free AI snapshot") +
          " from your website, and I am following up to ask whether that previous enquiry arrived. Please do not treat this as a new request unless my previous enquiry did not arrive.\n\n" +
          "Details from that enquiry:\n" + lines.join("\n"));
      const button = form.querySelector('button[type="submit"]');

      // Spam trap: real visitors never see or fill this field.
      if (form.elements._honey && form.elements._honey.value) return;

      // Only explicit user activation of this link may open a mail app.
      // It is rendered into the live status region, is keyboard-focusable
      // like any link, and never transmits anything by itself. A definite
      // failure offers the request itself by email; an uncertain outcome
      // offers the distinct follow-up draft and label instead.
      const showFailure = (kind) => {
        status.classList.add("is-error");
        status.textContent = uiCopy[kind](CONTACT_EMAIL);
        const fallback = document.createElement("a");
        fallback.href = kind === "failedUncertain" ? followUpMailtoHref : mailtoHref;
        fallback.textContent = kind === "failedUncertain" ? uiCopy.followUpAction : uiCopy.emailAction;
        status.appendChild(document.createTextNode(" "));
        status.appendChild(fallback);
      };

      submitting = true;
      if (button) button.disabled = true;
      status.textContent = T.sending;

      const payload = {
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _autoresponse: isQuote ? T.quoteAutoresponse(v("website")) : T.autoresponse(v("website")),
        "enquiry type": enquiryLabel,
        email: v("email"),
        website: v("website"),
        name: v("name") || "Not given",
        "what they sell": v("service") || "Not given",
        "main market": v("market") || "Not given",
        details: lines.slice(6).join("\n") || "None"
      };

      // The provider contract assumed here is the one the existing code
      // already relied on: a successful HTTP response whose JSON object
      // carries success as boolean true or the string "true" means the
      // request was accepted; success as boolean false or the string
      // "false" is an explicit rejection. The provider's public AJAX
      // documentation shows JSON examples but not a complete
      // success/rejection schema, so this assumption is not treated as
      // formally guaranteed. Everything else (malformed or
      // interrupted body, null/array/missing/ambiguous success values,
      // HTTP errors without an explicit rejection, network failure and
      // timeout) cannot establish delivery or non-delivery, so it is
      // treated as uncertain and is never retried automatically.
      // Without AbortController a bounded timeout cannot be guaranteed,
      // so no request is attempted at all and the failure is definite:
      // the user can still use the explicit email fallback.
      let controller = null;
      let timer = null;
      try {
        if (typeof AbortController === "undefined" || typeof fetch !== "function") {
          showFailure("failed");
          return;
        }
        try {
          controller = new AbortController();
        } catch (e) {
          showFailure("failed");
          return;
        }
        timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        const withAbort = (promise) => {
          const signal = controller.signal;
          if (!signal || typeof signal.addEventListener !== "function") return promise;
          return Promise.race([promise, new Promise((_, reject) => {
            if (signal.aborted) {
              reject(new Error("Request aborted"));
              return;
            }
            signal.addEventListener("abort", () => reject(new Error("Request aborted")), { once: true });
          })]);
        };

        let res;
        try {
          res = await withAbort(fetch("https://formsubmit.co/ajax/" + FORM_ID, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
            signal: controller.signal
          }));
        } catch (fetchError) {
          // Timeout, offline and other network failures: delivery is
          // uncertain, so the input is kept and nothing is resent.
          showFailure("failedUncertain");
          return;
        }

        let data = null;
        let malformed = false;
        try {
          data = await withAbort(res.json());
        } catch (parseError) {
          malformed = true;
        }

        const isRecord = data !== null && typeof data === "object" && !Array.isArray(data);
        const aborted = Boolean(controller.signal && controller.signal.aborted);
        if (aborted || malformed || !isRecord) {
          showFailure("failedUncertain");
        } else if (res.ok && (data.success === true || data.success === "true")) {
          form.reset();
          syncIntentLabel();
          analytics.requestAccepted(isQuote ? "quote" : "snapshot");
          status.textContent = isQuote ? uiCopy.sentQuote(payload.email) : uiCopy.sent(payload.email);
        } else if (data.success === false || data.success === "false") {
          showFailure("failed");
        } else {
          showFailure("failedUncertain");
        }
      } finally {
        if (timer) clearTimeout(timer);
        submitting = false;
        if (button) button.disabled = false;
      }
    });
  }

  /* ---------- Responsive navigation + language menu (coordinated) ----------
     English home only for the toggle/nav; the language menu exists on every
     page. Layered Escape: the most recently opened disclosure is topmost
     (the language popup is the visual fallback if tracking missed an open),
     one Escape closes only that layer and returns focus to its trigger, and
     a second Escape closes the remaining layer. Opening/closing by toggle,
     link, outside click or breakpoint crossing keeps the layer in sync.
     Pages without the toggle/nav keep the previous language behaviour. */
  const menuToggle = $("#menu-toggle");
  const mainNav = $("#main-nav");
  const langMenu = $(".lang-menu");
  let topLayer = null;
  const navIsOpen = () => Boolean(mainNav && mainNav.classList.contains("is-open"));
  const langIsOpen = () => Boolean(langMenu && langMenu.open);
  function markClosed(layer) {
    if (topLayer !== layer) return;
    topLayer = layer === "nav" ? (langIsOpen() ? "lang" : null) : (navIsOpen() ? "nav" : null);
  }
  function closeNav(restoreFocus) {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    markClosed("nav");
    if (restoreFocus) menuToggle.focus();
  }
  // Move focus to a same-page anchor target after the native scroll has
  // landed, mirroring the main-nav behaviour below.
  const focusAnchorTarget = (href) => {
    if (!href || !href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    setTimeout(() => target.focus({ preventScroll: true }), 0);
  };
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) topLayer = "nav"; else markClosed("nav");
    });
    mainNav.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      closeNav(false);
      focusAnchorTarget(link.getAttribute("href"));
    });
    let lastHeaderTarget = null;
    document.addEventListener("focusin", (e) => {
      if (e.target === document.body) return;
      lastHeaderTarget = (e.target === menuToggle || mainNav.contains(e.target)) ? e.target : null;
    });
    document.addEventListener("pointerdown", (e) => {
      const header = $(".site-header");
      if (header && !header.contains(e.target)) lastHeaderTarget = null;
    });
    const isVisible = (el) => Boolean(el && el.getClientRects().length && getComputedStyle(el).display !== "none");
    if (typeof window.matchMedia === "function") {
      const wide = window.matchMedia("(min-width: 1181px)");
      const onCrossing = (e) => {
        // Focus correction is deferred one task: hiding the previously
        // focused element can move focus to <body> after this event fires.
        if (e.matches) {
          const toggleHadFocus = document.activeElement === menuToggle ||
            (document.activeElement === document.body && lastHeaderTarget === menuToggle);
          closeNav(false);
          if (toggleHadFocus) setTimeout(() => {
            if (!isVisible(menuToggle)) {
              const first = mainNav.querySelector("a");
              if (isVisible(first)) first.focus({ preventScroll: true });
            }
          }, 0);
        } else if (!navIsOpen()) {
          const linkHadFocus = mainNav.contains(document.activeElement) ||
            (document.activeElement === document.body && lastHeaderTarget && mainNav.contains(lastHeaderTarget));
          if (linkHadFocus) setTimeout(() => {
            if (isVisible(menuToggle) &&
                (document.activeElement === document.body || mainNav.contains(document.activeElement))) {
              menuToggle.focus({ preventScroll: true });
            }
          }, 0);
        }
      };
      if (wide.addEventListener) wide.addEventListener("change", onCrossing);
      else if (wide.addListener) wide.addListener(onCrossing);
    }
    if (typeof MutationObserver === "function") {
      new MutationObserver(() => { if (navIsOpen()) topLayer = "nav"; else markClosed("nav"); })
        .observe(mainNav, { attributes: true, attributeFilter: ["class"] });
    }
  }
  /* Same-page contact CTAs: header, hero, the snapshot offer beside the
     Snapshot Explorer, score, preview, industry and sticky links. Landing
     focus on #contact mirrors the main-nav links above, while the native
     anchor scroll is left alone (no preventDefault), so CSS reduced-motion
     handling still applies. Modifier/middle clicks keep their default
     new-tab behaviour, main-nav links keep their delegated handling above,
     and links other than #contact are never given focus here. */
  document.querySelectorAll('a[href="#contact"]').forEach((link) => {
    if (mainNav && mainNav.contains(link)) return;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setIntent(link.getAttribute("data-intent") === "quote" ? "quote" : "snapshot");
      closeNav(false);
      focusAnchorTarget(link.getAttribute("href"));
      analytics.ctaClick(link);
    });
  });
  if (langMenu) {
    langMenu.addEventListener("toggle", () => {
      if (langMenu.open) topLayer = "lang"; else markClosed("lang");
    });
    document.addEventListener("click", (e) => {
      if (langMenu.open && !langMenu.contains(e.target)) { langMenu.open = false; markClosed("lang"); }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const langOpen = langIsOpen();
    const navOpen = navIsOpen();
    if (!langOpen && !navOpen) return;
    const layer = langOpen && navOpen ? (topLayer === "nav" ? "nav" : "lang") : (langOpen ? "lang" : "nav");
    e.preventDefault();
    if (layer === "lang") {
      langMenu.open = false;
      if (topLayer === "lang") topLayer = navOpen ? "nav" : null;
      const summary = langMenu.querySelector("summary");
      if (summary) summary.focus();
    } else {
      closeNav(true);
    }
  });

  /* ---------- Sticky CTA on phones: after the hero, not over the form ---------- */
  const sticky = $("#sticky-cta");
  const hero = $(".hero");
  const contactSection = $("#contact");
  if (sticky && hero && contactSection && "IntersectionObserver" in window) {
    let pastHero = false, atContact = false;
    const update = () => sticky.classList.toggle("is-visible", pastHero && !atContact);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update(); }).observe(contactSection);
  }
})();
