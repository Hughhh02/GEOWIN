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
  sent: (email) => "Request sent. We'll email your snapshot to " + email + " within two working days. A confirmation is on its way to your inbox.",
  failed: (email) => "We couldn't send that from the page, so your email app should open with the request filled in. Press send there, or email us at " + email + ".",
  failedUncertain: (email) => "We couldn't confirm whether that request reached us, so nothing was resent automatically. Please check your inbox for a confirmation before contacting us again at " + email + ", so we don't create a duplicate request."
}, window.GEOWIN_T || {});

// Lead emails to us stay in English whatever the page language.
const VERDICT_EN = { first: "Yes, first", listed: "Yes, but not first", missing: "No, not at all" };
const PAGE_LANG = document.documentElement.lang || "en";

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

  // Use uncertain-delivery copy only where it exists in the page language:
  // an explicit GEOWIN_T override, or the English default source. Other
  // pages keep their existing localized `failed` copy (see handoff note).
  function uncertainText() {
    if (window.GEOWIN_T && typeof window.GEOWIN_T.failedUncertain === "function") return T.failedUncertain(CONTACT_EMAIL);
    return PAGE_LANG === "en" ? T.failedUncertain(CONTACT_EMAIL) : null;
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
      const openMailApp = () => {
        window.location.href = "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(lines.join("\n"));
      };
      const button = form.querySelector('button[type="submit"]');

      // Spam trap: real visitors never see or fill this field.
      if (form.elements._honey && form.elements._honey.value) return;

      const showUncertain = () => {
        status.classList.add("is-error");
        const text = uncertainText();
        if (text) {
          status.textContent = text;
          return;
        }
        status.textContent = T.failed(CONTACT_EMAIL);
        openMailApp();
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

      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS) : null;
      try {
        let res;
        try {
          res = await fetch("https://formsubmit.co/ajax/" + FORM_ID, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
            signal: controller ? controller.signal : undefined
          });
        } catch (fetchError) {
          // Timeout (AbortError from our controller), offline and other
          // network failures: delivery is uncertain, so never auto-retry.
          showUncertain();
          return;
        }
        let data = null;
        let malformed = false;
        try {
          data = await res.json();
        } catch (parseError) {
          malformed = true;
        }
        if (controller && controller.signal.aborted) {
          showUncertain();
        } else if (!malformed && res.ok && data && String(data.success) === "true") {
          form.reset();
          status.textContent = T.sent(payload.email);
        } else if (malformed && res.ok) {
          // A 2xx without a parseable provider confirmation is not success.
          showUncertain();
        } else {
          // HTTP error or explicit provider failure: keep the manual
          // email fallback; values are retained and nothing is resent.
          status.classList.add("is-error");
          status.textContent = T.failed(CONTACT_EMAIL);
          openMailApp();
        }
      } finally {
        if (timer) clearTimeout(timer);
        submitting = false;
        if (button) button.disabled = false;
      }
    });
  }

  /* ---------- Language menu: close on outside click or Escape ---------- */
  const langMenu = $(".lang-menu");
  if (langMenu) {
    document.addEventListener("click", (e) => { if (langMenu.open && !langMenu.contains(e.target)) langMenu.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && langMenu.open) { langMenu.open = false; langMenu.querySelector("summary").focus(); } });
  }

  /* ---------- Sticky CTA on phones: after the hero, not over the form ---------- */
  const sticky = $("#sticky-cta");
  const hero = $("#test");
  const contactSection = $("#contact");
  if (sticky && "IntersectionObserver" in window) {
    let pastHero = false, atContact = false;
    const update = () => sticky.classList.toggle("is-visible", pastHero && !atContact);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update(); }).observe(contactSection);
  }
})();
