// Change this one line to your real inbox before going live.
const CONTACT_EMAIL = "geowinsg@gmail.com";
// FormSubmit form ID (private alias for CONTACT_EMAIL, issued after activation).
const FORM_ID = "2dc91d1f48317dc6e7cb3047cf5b83d2";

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
    { name: "Ask ChatGPT", url: (q) => "https://chatgpt.com/?q=" + encodeURIComponent(q) },
    { name: "Ask Perplexity", url: (q) => "https://www.perplexity.ai/search?q=" + encodeURIComponent(q) },
    { name: "Ask Google AI Mode", url: (q) => "https://www.google.com/search?udm=50&q=" + encodeURIComponent(q) }
  ];

  function buildQuestions(s, l) {
    return [
      "Who offers the best " + s + " in " + l + "?",
      "Which " + s + " companies in " + l + " would you recommend for a small business?",
      "How much does " + s + " cost in " + l + "?",
      "Who are the most trusted " + s + " providers in " + l + ", and why?",
      "I need " + s + " in " + l + ". Who should I shortlist?"
    ];
  }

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
        err.textContent = "Fill in what you sell and where your customers are.";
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
        const copy = el("button", { type: "button" }, "Copy");
        copy.addEventListener("click", () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(q).then(() => { copy.textContent = "Copied"; setTimeout(() => { copy.textContent = "Copy"; }, 1500); });
          }
        });
        actions.appendChild(copy);
        li.appendChild(actions);
        list.appendChild(li);
      });
      list.classList.remove("is-new"); void list.offsetWidth; list.classList.add("is-new");

      hint.innerHTML = "";
      if (state.business) {
        hint.append("Look for ");
        hint.appendChild(el("mark", {}, state.business));
        hint.append(" in each answer, and note who's named before you. Each link opens in a new tab.");
      } else {
        hint.textContent = "Look for your business in each answer, and note who's named before you. Each link opens in a new tab.";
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
  const verdictCopy = {
    first: "Good start. The next question is whether you're named first every time, on every platform and for every question your buyers ask. Answers change from one run to the next. Our snapshot shows how consistent your position really is.",
    listed: "You're on the list, but someone else is getting the first call. Our free snapshot shows who's ahead of you and which sources the AI is trusting instead of yours.",
    missing: "That's the gap we close. Buyers who ask AI are being sent to your competitors. Our free snapshot shows who gets named instead of you, and what to fix first."
  };
  document.querySelectorAll(".chip[data-verdict]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-verdict]").forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      state.verdict = chip.textContent;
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
      text.textContent = "AI tools have very little to go on. The upside: these are some of the fastest things to fix.";
      cta.textContent = "Get a free snapshot";
    } else if (n <= 4) {
      text.textContent = "You're findable, but probably not first. The gaps you left unticked are usually why a competitor gets named ahead of you.";
      cta.textContent = "See who's ahead of you";
    } else {
      text.textContent = "A strong foundation. The next step is measuring how often AI tools actually name you, and where you're missing.";
      cta.textContent = "Measure it for free";
    }
  }
  checks.forEach((c) => c.addEventListener("change", () => { c.dataset.touched = "1"; updateScore(); }));

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  const status = $("#form-status");

  function prefillContact() {
    if (!form) return;
    if (state.service && !form.elements.service.value) form.elements.service.value = state.service;
    if (state.location && !form.elements.market.value) form.elements.market.value = state.location;
    if (state.service || state.verdict) $("#more-fields").open = true;
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.classList.remove("is-error");
      const email = form.elements.email;
      const site = form.elements.website;
      const emailOk = email.value.trim() !== "" && email.checkValidity();
      const siteOk = /\S+\.\S+/.test(site.value.trim());
      email.setAttribute("aria-invalid", emailOk ? "false" : "true");
      site.setAttribute("aria-invalid", siteOk ? "false" : "true");
      if (!emailOk || !siteOk) {
        status.classList.add("is-error");
        status.textContent = !emailOk && !siteOk
          ? "Add your work email and your website, for example yourcompany.com."
          : !emailOk ? "Check your email address." : "Add your website, for example yourcompany.com.";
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

      const subject = "Free AI snapshot request: " + v("website");
      const openMailApp = () => {
        window.location.href = "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(lines.join("\n"));
      };
      const button = form.querySelector('button[type="submit"]');

      // Spam trap: real visitors never see or fill this field.
      if (form.elements._honey && form.elements._honey.value) return;

      button.disabled = true;
      status.textContent = "Sending your request…";

      const payload = {
        _subject: subject,
        _template: "table",
        _captcha: "false",
        _autoresponse: "Thanks for requesting a free AI snapshot of " + v("website") +
          ". We'll run your buyer questions on the main AI tools and send your one-page snapshot within two working days. " +
          "If you have anything to add, just reply to this email. Hugh and Hugo, GeoWin Consultancy",
        email: v("email"),
        website: v("website"),
        name: v("name") || "Not given",
        "what they sell": v("service") || "Not given",
        "main market": v("market") || "Not given",
        details: lines.slice(5).join("\n") || "None"
      };

      fetch("https://formsubmit.co/ajax/" + FORM_ID, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          if (!ok || String(data.success) !== "true") throw new Error(data.message || "Not sent");
          form.reset();
          status.textContent = "Request sent. We'll email your snapshot to " + payload.email + " within two working days. A confirmation is on its way to your inbox.";
        })
        .catch(() => {
          status.classList.add("is-error");
          status.textContent = "We couldn't send that from the page, so your email app should open with the request filled in. Press send there, or email us at " + CONTACT_EMAIL + ".";
          openMailApp();
        })
        .finally(() => { button.disabled = false; });
    });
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
