/**
 * Kontakt-Versand – an EINER Stelle gekapselt.
 *
 * Das Formular ruft nur ContactService.send(daten) auf. Wohin die Daten gehen,
 * steht ausschließlich hier in CONTACT_CONFIG. Zum „Scharfschalten“ siehe README:
 *
 *   mode: "demo"      → nichts wird verschickt, nach kurzer Pause kommt „Erfolg“
 *   mode: "formspree" → POST an https://formspree.io/f/<formId>
 *   mode: "endpoint"  → POST (JSON) an eine eigene URL, z. B. /api/kontakt
 *
 * send() liefert immer ein Promise, das bei Erfolg auflöst und bei einem
 * Fehler mit einer verständlichen deutschen Meldung (Error.message) ablehnt.
 */
(function () {
  "use strict";

  var CONTACT_CONFIG = {
    mode: "demo",
    formspreeId: "",          // z. B. "xayzabcd" – aus dem Formspree-Dashboard
    endpoint: "",             // z. B. "/api/kontakt" für ein eigenes Backend
    timeoutMs: 15000
  };

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        reject(new Error("Der Server antwortet nicht. Bitte versuchen Sie es später noch einmal oder rufen Sie uns an."));
      }, ms);
      promise.then(function (v) { clearTimeout(timer); resolve(v); },
                   function (e) { clearTimeout(timer); reject(e); });
    });
  }

  function postJson(url, data) {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (res) {
      if (!res.ok) {
        throw new Error("Ihre Nachricht konnte nicht gesendet werden (Fehler " + res.status + "). Bitte versuchen Sie es erneut oder schreiben Sie uns eine E-Mail.");
      }
      return true;
    }, function () {
      throw new Error("Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung.");
    });
  }

  function send(data) {
    var cfg = CONTACT_CONFIG;
    var payload = {
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      anliegen: data.topicLabel,
      nachricht: data.message,
      einwilligung: data.consent === true,
      _subject: "Anfrage über die Website: " + data.topicLabel
    };

    if (cfg.mode === "formspree") {
      if (!cfg.formspreeId) return Promise.reject(new Error("Formspree ist nicht konfiguriert."));
      return withTimeout(postJson("https://formspree.io/f/" + cfg.formspreeId, payload), cfg.timeoutMs);
    }
    if (cfg.mode === "endpoint") {
      if (!cfg.endpoint) return Promise.reject(new Error("Kein Versand-Endpunkt konfiguriert."));
      return withTimeout(postJson(cfg.endpoint, payload), cfg.timeoutMs);
    }

    // Demo-Modus: Es verlassen keine Daten den Browser.
    return new Promise(function (resolve) { setTimeout(resolve, 700); });
  }

  window.ContactService = { send: send, config: CONTACT_CONFIG };
})();
