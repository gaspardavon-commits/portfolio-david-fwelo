const form = document.querySelector("#demande");
const service = document.querySelector("#prestation");
const languageField = document.querySelector("#champ-langue");
const language = document.querySelector("#langue");
const sendButton = document.querySelector("#envoyer");
const notice = document.querySelector("#form-note");
const status = document.querySelector("#retour");

function getEndpoint(value) {
  try {
    const url = new URL(String(value || "").trim());
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    // Configuration vide ou incomplète : la page reste en mode aperçu.
  }
  return null;
}
const endpoint = getEndpoint(window.PORTFOLIO_CONTACT?.webhookUrl);

function updateLanguageField() {
  const needsLanguage = service.value === "Cours de langue";
  languageField.hidden = !needsLanguage;
  language.disabled = !needsLanguage;
  language.required = needsLanguage;
}
service.addEventListener("change", updateLanguageField);

const wanted = new URLSearchParams(location.search).get("prestation");
if (wanted && [...service.options].some(o => o.value === wanted || o.text === wanted)) service.value = wanted;
updateLanguageField();

if (endpoint) {
  sendButton.disabled = false;
  notice.textContent = "Après l’envoi, une référence de suivi s’affiche.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!endpoint || sendButton.disabled || !form.reportValidity()) return;
  sendButton.disabled = true;
  status.textContent = "Envoi en cours…";
  try {
    const d = Object.fromEntries(new FormData(form));
    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "omit",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(d),
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 400) {
      status.textContent = "Certaines informations sont invalides. Vérifiez le formulaire.";
      return;
    }
    if (!response.ok) throw new Error("Échec du webhook");
    let reference = "";
    try { reference = (await response.json()).reference || ""; } catch { /* réponse sans corps */ }
    form.reset();
    updateLanguageField();
    status.textContent = reference
      ? `Merci, votre demande est enregistrée. Référence : ${reference}`
      : "Merci, votre demande a été transmise.";
  } catch {
    status.textContent = "L’envoi n’a pas pu être confirmé. Votre message est toujours dans le formulaire.";
  } finally {
    sendButton.disabled = false;
  }
});
