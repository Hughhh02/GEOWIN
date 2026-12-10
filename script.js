// Change this one line to your real inbox before going live.
const CONTACT_EMAIL = "geowinsg@gmail.com";
// FormSubmit form ID (private alias for CONTACT_EMAIL, issued after activation).
const FORM_ID = "2dc91d1f48317dc6e7cb3047cf5b83d2";
const REQUEST_TIMEOUT_MS = 15000;

// On-page text. Language pages override these through window.GEOWIN_T (see /th/, /vi/ etc.).
const T = Object.assign({
  askChatGPT: "Ask ChatGPT",
  askPerplexity: "Ask Perplexity",
  askGoogle: "Ask Google AI Mode",
  questions: (s, l) => [
    "Who offers the best " + s + " in " + l + "?",
    "Which " + s + " companies in " + l + " would you recommend for a small business?",
    "How much does " + s + " cost in " + l + "?",
    "Who are the most trusted " + s + " providers in " + l + ", and why?",
    "I need " + s + " in " + l + ". Who should I shortlist?"
  ],
  copy: "Copy",
  copied: "Copied",
  testerError: "Fill in what you sell and where your customers are.",
  hintWithName: ["Look for ", " in each answer, and note who's named before you. Each link opens in a new tab."],
  hintNoName: "Look for your business in each answer, and note who's named before you. Each link opens in a new tab.",
  verdict: {
    first: "Good start. The next question is whether you're named first every time, on every platform and for every question your buyers ask. Answers change from one run to the next. Our snapshot shows how consistent your position really is.",
    listed: "You're on the list, but someone else is getting the first call. Our free snapshot shows who's ahead of you and which sources the AI is trusting instead of yours.",
    missing: "That's the gap we close. Buyers who ask AI are being sent to your competitors. Our free snapshot shows who gets named instead of you, and what to fix first."
  },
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
  sent: (email) => "Request accepted. We'll email your snapshot to " + email + " within two working days.",
  failed: (email) => "We couldn't send that request from the page. Your details are still in the form, or you can email us at " + email + ".",
  failedUncertain: (email) => "We couldn't confirm whether that request reached us, so nothing was resent automatically and your details are still in the form. You can email us to ask whether that previous enquiry arrived, rather than sending a new request, at " + email + ":"
}, window.GEOWIN_T || {});

// Lead emails to us stay in English whatever the page language.
const VERDICT_EN = { first: "Yes, first", listed: "Yes, but not first", missing: "No, not at all" };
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
    failed: (email) => "We couldn't send that request from the page. Your details are still in the form. You can email us at " + email + " instead:",
    failedUncertain: (email) => "We couldn't confirm whether that request reached us, so nothing was resent automatically and your details are still in the form. You can email us to ask whether that previous enquiry arrived, rather than sending a new request, at " + email + ":",
    emailAction: "Email this request to us instead",
    followUpAction: "Email us to ask whether that previous enquiry arrived"
  },
  "zh-Hant": {
    sent: (email) => "我們已接受你的申請。我們會在兩個工作天內把快照寄到 " + email + "。",
    failed: (email) => "我們無法從網頁送出這份申請。你的資料仍保留在表格中。你可以改為寄信到 " + email + " 給我們：",
    failedUncertain: (email) => "我們無法確認這份申請是否已送達，因此沒有自動重新送出，你的資料仍保留在表格中。你可以寄信到 " + email + " 詢問先前的申請是否已送達，而不是再送出一份新申請：",
    emailAction: "改用電子郵件寄出這份申請",
    followUpAction: "寄信詢問先前的申請是否已送達"
  },
  th: {
    sent: (email) => "เราได้รับคำขอของคุณเรียบร้อยแล้ว เราจะส่งสแนปช็อตไปที่ " + email + " ภายในสองวันทำการ",
    failed: (email) => "เราไม่สามารถส่งคำขอนี้จากหน้าเว็บได้ ข้อมูลของคุณยังอยู่ในแบบฟอร์ม คุณสามารถอีเมลหาเราที่ " + email + " แทนได้:",
    failedUncertain: (email) => "เราไม่สามารถยืนยันได้ว่าคำขอนี้ส่งมาถึงเราหรือไม่ จึงไม่ได้ส่งซ้ำโดยอัตโนมัติ และข้อมูลของคุณยังอยู่ในแบบฟอร์ม คุณสามารถอีเมลหาเราที่ " + email + " เพื่อถามว่าคำขอก่อนหน้านี้มาถึงเราหรือไม่ แทนที่จะส่งคำขอใหม่:",
    emailAction: "อีเมลคำขอนี้ถึงเราแทน",
    followUpAction: "อีเมลถามว่าคำขอก่อนหน้านี้มาถึงเราหรือไม่"
  },
  id: {
    sent: (email) => "Permintaan telah diterima. Kami akan mengirim snapshot ke " + email + " dalam dua hari kerja.",
    failed: (email) => "Kami tidak dapat mengirim permintaan tersebut dari halaman ini. Detail Anda masih ada di formulir. Anda dapat mengirim email kepada kami di " + email + " sebagai gantinya:",
    failedUncertain: (email) => "Kami tidak dapat memastikan apakah permintaan tersebut sudah sampai kepada kami, jadi permintaan tersebut tidak dikirim ulang secara otomatis dan detail Anda masih ada di formulir. Anda dapat mengirim email kepada kami di " + email + " untuk menanyakan apakah permintaan sebelumnya sudah sampai, daripada mengirim permintaan baru:",
    emailAction: "Kirim permintaan ini melalui email kepada kami",
    followUpAction: "Email kami untuk menanyakan apakah permintaan sebelumnya sudah sampai"
  },
  vi: {
    sent: (email) => "Yêu cầu đã được tiếp nhận. Chúng tôi sẽ gửi ảnh chụp tới " + email + " trong vòng hai ngày làm việc.",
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

(function () {
  const $ = (sel) => document.querySelector(sel);
  const state = { service: "", location: "", business: "", verdict: "" };

  // Footer contact link follows CONTACT_EMAIL.
  const contact = $("#contact-link");
  if (contact) { contact.href = "mailto:" + CONTACT_EMAIL; contact.textContent = CONTACT_EMAIL; }

  /* ---------- Self-test: write the buyer questions ---------- */
  const testerForm = $("#tester-form");
  const results = $("#tester-results");
  const list = $("#questions");
  const hint = $("#results-hint");
  const err = $("#tester-error");

  const engines = [
    { name: T.askChatGPT, url: (q) => "https://chatgpt.com/?q=" + encodeURIComponent(q) },
    { name: T.askPerplexity, url: (q) => "https://www.perplexity.ai/search?q=" + encodeURIComponent(q) },
    { name: T.askGoogle, url: (q) => "https://www.google.com/search?udm=50&q=" + encodeURIComponent(q) }
  ];

  function buildQuestions(s, l) { return T.questions(s, l); }

  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach((k) => node.setAttribute(k, attrs[k]));
    if (text) node.textContent = text;
    return node;
  }

  if (testerForm) {
    testerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const s = testerForm.elements.service.value.trim();
      const l = testerForm.elements.location.value.trim();
      testerForm.elements.service.setAttribute("aria-invalid", s ? "false" : "true");
      testerForm.elements.location.setAttribute("aria-invalid", l ? "false" : "true");
      if (!s || !l) {
        err.textContent = T.testerError;
        (s ? testerForm.elements.location : testerForm.elements.service).focus();
        return;
      }
      err.textContent = "";
      state.service = s;
      state.location = l;
      state.business = testerForm.elements.business.value.trim();

      list.innerHTML = "";
      buildQuestions(s, l).forEach((q, i) => {
        const li = el("li");
        li.style.setProperty("--i", i);
        li.appendChild(el("p", { class: "q-text" }, q));
        const actions = el("div", { class: "q-actions" });
        engines.forEach((e) => actions.appendChild(el("a", { href: e.url(q), target: "_blank", rel: "noopener" }, e.name)));
        const copy = el("button", { type: "button" }, T.copy);
        copy.addEventListener("click", () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(q).then(() => { copy.textContent = T.copied; setTimeout(() => { copy.textContent = T.copy; }, 1500); });
          }
        });
        actions.appendChild(copy);
        li.appendChild(actions);
        list.appendChild(li);
      });
      list.classList.remove("is-new"); void list.offsetWidth; list.classList.add("is-new");

      hint.innerHTML = "";
      if (state.business) {
        hint.append(T.hintWithName[0]);
        hint.appendChild(el("mark", {}, state.business));
        hint.append(T.hintWithName[1]);
      } else {
        hint.textContent = T.hintNoName;
      }

      testerForm.hidden = true;
      results.hidden = false;
      prefillContact();
      const first = list.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    });

    $("#tester-reset").addEventListener("click", () => {
      results.hidden = true;
      testerForm.hidden = false;
      testerForm.elements.service.focus();
    });
  }

  /* ---------- Verdict: did the AI name you? ---------- */
  const verdictCopy = T.verdict;
  document.querySelectorAll(".chip[data-verdict]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-verdict]").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      state.verdict = VERDICT_EN[chip.dataset.verdict] || chip.textContent;
      $("#verdict-text").textContent = verdictCopy[chip.dataset.verdict];
      $("#verdict-result").hidden = false;
      prefillContact();
    });
  });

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

  function prefillContact() {
    if (!form) return;
    if (state.service && !form.elements.service.value) form.elements.service.value = state.service;
    if (state.location && !form.elements.market.value) form.elements.market.value = state.location;
    if (state.service || state.verdict) $("#more-fields").open = true;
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
      const lines = [
        "Email: " + v("email"),
        "Website: " + v("website"),
        "Name: " + (v("name") || "Not given"),
        "What we sell: " + (v("service") || "Not given"),
        "Main market: " + (v("market") || "Not given")
      ];
      if (state.business) lines.push("Business name used in self-test: " + state.business);
      if (state.verdict) lines.push("Self-test result: " + state.verdict);
      const done = checks.filter((c) => c.dataset.touched).length ? checks.filter((c) => c.checked).length + " of 6" : "";
      if (done) lines.push("Quick checks: " + done);
      if (v("notes")) lines.push("Notes: " + v("notes"));

      if (PAGE_LANG !== "en") lines.push("Page language: " + PAGE_LANG);
      const subject = (PAGE_LANG !== "en" ? "[" + PAGE_LANG.toUpperCase() + "] " : "") + "Free AI snapshot request: " + v("website");
      const mailtoHref = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      // Uncertain delivery gets a distinct follow-up draft, not a fresh
      // request: it asks whether the previous enquiry arrived and says not
      // to treat it as a new request unless that enquiry did not arrive.
      // The entered details are included only so the previous enquiry can
      // be identified. Lead emails stay in English (see VERDICT_EN above).
      const followUpSubject = (PAGE_LANG !== "en" ? "[" + PAGE_LANG.toUpperCase() + "] " : "") + "Follow-up: did my previous enquiry arrive? " + v("website");
      const followUpMailtoHref = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(followUpSubject) +
        "&body=" + encodeURIComponent(
          "Hello,\n\n" +
          "I recently submitted a request for a free AI snapshot from your website, and I am following up to ask whether that previous enquiry arrived. Please do not treat this as a new request unless my previous enquiry did not arrive.\n\n" +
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
        _autoresponse: T.autoresponse(v("website")),
        email: v("email"),
        website: v("website"),
        name: v("name") || "Not given",
        "what they sell": v("service") || "Not given",
        "main market": v("market") || "Not given",
        details: lines.slice(5).join("\n") || "None"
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
          status.textContent = uiCopy.sent(payload.email);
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
  if (menuToggle && mainNav) {
    const focusAnchorTarget = (href) => {
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      setTimeout(() => target.focus({ preventScroll: true }), 0);
    };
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
    const headerCta = $(".header-cta");
    if (headerCta) headerCta.addEventListener("click", () => {
      const wasOpen = navIsOpen();
      closeNav(false);
      if (wasOpen) focusAnchorTarget(headerCta.getAttribute("href"));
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
