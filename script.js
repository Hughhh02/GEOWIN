// Change this one line to your real inbox before going live.
const CONTACT_EMAIL = "hello@geowin.example";

(function () {
  // Contact link in the footer follows CONTACT_EMAIL.
  const contact = document.getElementById("contact-link");
  if (contact) {
    contact.href = "mailto:" + CONTACT_EMAIL;
    contact.textContent = CONTACT_EMAIL;
  }

  // Hero: the one orchestrated moment. Lines arrive in order, then the marker
  // sweeps over "Your company". Skipped entirely for reduced motion.
  const card = document.getElementById("answer-card");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (card && !reduce) {
    const parts = card.querySelectorAll(".answer-q-text, .answer-a .answer-who, .answer-line");
    let delay = 0.15;
    parts.forEach(function (el, i) {
      el.style.setProperty("--d", delay + "s");
      delay += i === 0 ? 0.6 : 0.32;
    });
    const mark = card.querySelector("mark.you");
    if (mark) mark.style.setProperty("--d", delay + 0.3 + "s");
    card.classList.add("js-anim");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { card.classList.add("is-playing"); });
    });
  }

  // Snapshot form: no server needed. It checks the fields, then opens the
  // visitor's email app with the request filled in.
  const form = document.getElementById("snapshot-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.classList.remove("is-error");

    const fields = {
      name: form.elements.name,
      email: form.elements.email,
      website: form.elements.website
    };
    const problems = [];
    Object.keys(fields).forEach(function (key) {
      const input = fields[key];
      const ok = input.value.trim() !== "" && input.checkValidity();
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok) problems.push(input);
    });

    if (problems.length) {
      status.classList.add("is-error");
      status.textContent = problems.length === 1
        ? "Check the highlighted field. Websites need to start with https://."
        : "Fill in your name, a valid work email and your website (starting with https://).";
      problems[0].focus();
      return;
    }

    const v = function (name) { return (form.elements[name].value || "").trim(); };
    const body = [
      "Name: " + v("name"),
      "Email: " + v("email"),
      "Website: " + v("website"),
      "Main market: " + (v("market") || "Not given"),
      "Buyer question: " + (v("question") || "Not given")
    ].join("\n");

    const href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Free AI snapshot request: " + v("website")) +
      "&body=" + encodeURIComponent(body);

    window.location.href = href;
    status.textContent = "Your email app should open with the request filled in. Press send there. If nothing opened, email us at " + CONTACT_EMAIL + ".";
  });
})();
