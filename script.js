const languageSelect = document.getElementById("language");
const messages = document.getElementById("messages");
const form = document.getElementById("chat-form");
const input = document.getElementById("question");

const translations = {
  en: {
    placeholder: "Type your health-awareness question...",
    greeting: "Namaste! I can share general health-awareness information. What would you like to learn about today?",
    emergency: "If this may be a medical emergency, seek urgent local medical help immediately. I cannot assess emergencies or provide treatment.",
    general: "I can share general educational information about this topic, but I cannot diagnose a condition or recommend medicines. For personal medical advice, please speak with a qualified healthcare professional or visit your local Primary Health Centre (PHC).",
    thanks: "You're welcome. What else would you like to learn about?"
  },
  hi: {
    placeholder: "स्वास्थ्य जागरूकता से जुड़ा सवाल लिखें...",
    greeting: "नमस्ते! मैं सामान्य स्वास्थ्य जागरूकता की जानकारी दे सकता हूँ। आज आप किस बारे में जानना चाहेंगे?",
    emergency: "यदि यह चिकित्सा आपातकाल हो सकता है, तो तुरंत स्थानीय चिकित्सा सहायता लें। मैं आपातकाल का आकलन या उपचार नहीं कर सकता।",
    general: "मैं इस विषय पर सामान्य शैक्षिक जानकारी दे सकता हूँ, लेकिन बीमारी का निदान या दवा की सलाह नहीं दे सकता। व्यक्तिगत चिकित्सा सलाह के लिए योग्य स्वास्थ्य पेशेवर या नज़दीकी प्राथमिक स्वास्थ्य केंद्र (PHC) से संपर्क करें।",
    thanks: "आपका स्वागत है। आप और क्या जानना चाहेंगे?"
  }
};

function currentLang() { return languageSelect.value; }

function addMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = `message ${type === "user" ? "user-message" : "bot-message"}`;
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function makeDemoReply(question) {
  const lang = currentLang();
  const q = question.toLowerCase();
  if (/emergency|unconscious|not breathing|severe bleeding|chest pain|आपात|बेहोश|सांस नहीं|तेज खून/.test(q)) {
    return translations[lang].emergency;
  }
  if (/medicine|tablet|dose|dosage|prescribe|दवा|गोली|खुराक/.test(q)) {
    return lang === "hi"
      ? "मैं दवा, खुराक या उपचार की सलाह नहीं दे सकता। कृपया डॉक्टर या योग्य स्वास्थ्यकर्मी से सलाह लें।"
      : "I can't recommend medicines, dosages, or treatments. Please consult a doctor or qualified healthcare worker.";
  }
  if (/thank|धन्यवाद|शुक्रिया/.test(q)) return translations[lang].thanks;
  return translations[lang].general;
}

function ask(question) {
  const clean = question.trim();
  if (!clean) return;
  addMessage(clean, "user");
  input.value = "";
  window.setTimeout(() => addMessage(makeDemoReply(clean), "bot"), 250);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  ask(input.value);
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => ask(button.dataset.question));
});

document.querySelectorAll(".topic-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("assistant").scrollIntoView({ behavior: "smooth" });
    const topic = button.dataset.topic;
    ask(`Tell me about ${topic}.`);
  });
});

languageSelect.addEventListener("change", () => {
  const lang = currentLang();
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
    element.textContent = element.dataset[lang];
  });
  input.placeholder = translations[lang].placeholder;
  messages.innerHTML = "";
  addMessage(translations[lang].greeting, "bot");
});

input.placeholder = translations.en.placeholder;
