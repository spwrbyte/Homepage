(function () {
  "use strict";

  /* ---------- Mobile Navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var desktop = window.matchMedia("(min-width: 64em)");

  function setNav(open, returnFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("span").textContent = open ? "Schließen" : "Menü";
    if (desktop.matches) { nav.hidden = false; return; }
    nav.hidden = !open;
    if (!open && returnFocus) toggle.focus();
  }

  if (toggle && nav) {
    setNav(false);
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setNav(!open);
      if (!open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && !desktop.matches) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setNav(false, true);
    });
    document.addEventListener("click", function (e) {
      if (!desktop.matches && toggle.getAttribute("aria-expanded") === "true" &&
          !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
    });
    desktop.addEventListener("change", function () { setNav(false); });
  }

  /* ---------- Aktiver Abschnitt in der Navigation ---------- */
  if ("IntersectionObserver" in window && nav) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = links[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          link.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Anliegen vorauswählen ---------- */
  var topic = document.getElementById("f-topic");
  var topicNote = document.getElementById("f-topic-note");
  var messageField = document.getElementById("f-message");
  var PLACEHOLDERS = {
    "": "Erzählen Sie uns kurz, was Sie suchen und wann es losgehen soll.",
    einstellplatz: "Zum Beispiel: Ich suche ab Mai eine Box mit Paddock für meine 12-jährige Stute.",
    unterricht: "Zum Beispiel: Ich bin 45, habe noch nie geritten und hätte gern eine Probestunde an der Longe.",
    therapie: "Für wen ist die Anfrage, und was wünschen Sie sich? Diagnosen besprechen wir lieber persönlich.",
    ferien: "Zum Beispiel: Meine Tochter (9) möchte in den Sommerferien einen Ferienkurs machen.",
    sonstiges: "Worum geht es? Wir melden uns so schnell wie möglich."
  };

  function updateTopicHints(fromLink) {
    if (!topic) return;
    if (messageField) messageField.placeholder = PLACEHOLDERS[topic.value] || PLACEHOLDERS[""];
    if (topicNote) {
      topicNote.textContent = fromLink && topic.value
        ? "Vorausgewählt: " + topic.options[topic.selectedIndex].text + ". Sie können es hier ändern."
        : "";
    }
  }

  if (topic) topic.addEventListener("change", function () { updateTopicHints(false); });

  document.querySelectorAll("[data-anliegen]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (topic) {
        topic.value = link.getAttribute("data-anliegen");
        clearError(topic);
        updateTopicHints(true);
      }
    });
  });

  /* ---------- Etiketten pendeln beim Hereinscrollen ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tags = document.querySelectorAll(".offer .tag-hang");
  if (!reduce && "IntersectionObserver" in window) {
    var swing = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-settled");
          swing.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    tags.forEach(function (t) { swing.observe(t); });
  } else {
    tags.forEach(function (t) { t.classList.add("is-settled"); });
  }

  /* ---------- Kontaktformular ---------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var success = document.getElementById("form-success");
  var banner = document.getElementById("form-error");
  var resetBtn = document.getElementById("form-reset");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn.innerHTML;

  var MESSAGES = {
    name: { valueMissing: "Bitte geben Sie Ihren Namen an." },
    email: {
      valueMissing: "Bitte geben Sie Ihre E-Mail-Adresse an, damit wir antworten können.",
      typeMismatch: "Diese E-Mail-Adresse sieht unvollständig aus. Beispiel: name@beispiel.de"
    },
    phone: { patternMismatch: "Bitte nur Ziffern, Leerzeichen und + ( ) / - verwenden." },
    topic: { valueMissing: "Bitte wählen Sie aus, worum es geht." },
    message: {
      valueMissing: "Bitte schreiben Sie uns kurz, worum es geht.",
      tooShort: "Ihre Nachricht ist noch etwas kurz – bitte mindestens 10 Zeichen."
    },
    consent: { valueMissing: "Bitte bestätigen Sie die Einwilligung, damit wir Ihre Anfrage bearbeiten dürfen." }
  };

  var errorIcon = '<svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg>';

  function validate(field) {
    var name = field.name;
    var value = field.type === "checkbox" ? field.checked : field.value.trim();
    var msg = "";

    if (field.required && (field.type === "checkbox" ? !value : value === "")) {
      msg = MESSAGES[name].valueMissing;
    } else if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      msg = MESSAGES.email.typeMismatch;
    } else if (name === "phone" && value && !/^[0-9+()\/\-\s]{5,}$/.test(value)) {
      msg = MESSAGES.phone.patternMismatch;
    } else if (name === "message" && value.length < 10) {
      msg = MESSAGES.message.tooShort;
    }

    var out = document.getElementById(field.id + "-error");
    if (msg) {
      field.setAttribute("aria-invalid", "true");
      if (out) out.innerHTML = errorIcon + "<span>" + msg + "</span>";
    } else {
      clearError(field);
    }
    return !msg;
  }

  function clearError(field) {
    field.removeAttribute("aria-invalid");
    var out = document.getElementById(field.id + "-error");
    if (out) out.textContent = "";
  }

  var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));

  fields.forEach(function (field) {
    // Erst nach dem ersten Verlassen prüfen, dann live korrigieren.
    field.addEventListener("blur", function () {
      if (field.value || field.dataset.touched || field.type === "checkbox") {
        field.dataset.touched = "1";
        if (field.type !== "checkbox" || field.getAttribute("aria-invalid")) validate(field);
      }
    });
    field.addEventListener(field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input", function () {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    banner.hidden = true;

    var firstInvalid = null;
    var invalidCount = 0;
    fields.forEach(function (field) {
      field.dataset.touched = "1";
      if (!validate(field)) {
        invalidCount++;
        if (!firstInvalid) firstInvalid = field;
      }
    });
    if (firstInvalid) {
      if (invalidCount > 1) {
        banner.innerHTML = errorIcon + " Bitte prüfen Sie " + invalidCount + " Angaben – die Hinweise stehen direkt an den Feldern.";
        banner.hidden = false;
      }
      firstInvalid.focus();
      return;
    }

    var el = form.elements;
    var data = {
      name: el.namedItem("name").value.trim(),
      email: el.namedItem("email").value.trim(),
      phone: el.namedItem("phone").value.trim(),
      topic: topic.value,
      topicLabel: topic.options[topic.selectedIndex].text,
      message: el.namedItem("message").value.trim(),
      consent: el.namedItem("consent").checked
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Wird gesendet …";

    window.ContactService.send(data).then(function () {
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }, function (err) {
      banner.innerHTML = errorIcon + " " + (err && err.message ? err.message : "Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal.");
      banner.hidden = false;
      banner.focus();
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitLabel;
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      fields.forEach(function (f) { clearError(f); delete f.dataset.touched; });
      updateTopicHints(false);
      success.hidden = true;
      form.hidden = false;
      form.querySelector("input").focus();
    });
  }
})();
