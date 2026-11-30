
const text = {
  en: {
    heading: "How can we help you today?",
    intro: "Find healthcare services and understand your next steps.",
    placeholder: "Type your question here...",
    empty: "Please type a question first.",
    hospital: "To find a hospital or clinic, use a trusted map or official health directory. Check its address, contact number and opening hours before visiting. This demo does not have live hospital listings.",
    appointment: "To book an appointment, contact the clinic and ask about available timings, consultation fees, location and documents you may need to bring.",
    bp: "Blood pressure is the force of blood pushing against the walls of your blood vessels. A blood pressure test measures it. A healthcare professional can explain what your reading means.",
    fever: "Fever is a rise in body temperature. Its causes can vary. If you are concerned about a fever, or it persists, speak with a qualified healthcare professional.",
    health: "I can share general health information, but I cannot diagnose illnesses or recommend medicines or treatments. Please consult a qualified healthcare professional for personal health concerns.",
    language: "Use the language selector above to switch between English and Telugu."
  },

  te: {
    heading: "ఈ రోజు మేము మీకు ఎలా సహాయం చేయగలం?",
    intro: "ఆరోగ్య సేవలను కనుగొని తదుపరి చర్యలను తెలుసుకోండి.",
    placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    empty: "దయచేసి ముందుగా మీ ప్రశ్నను టైప్ చేయండి.",
    hospital: "ఆసుపత్రి లేదా క్లినిక్‌ను కనుగొనడానికి నమ్మకమైన మ్యాప్ లేదా అధికారిక డైరెక్టరీని ఉపయోగించండి. వెళ్లే ముందు చిరునామా, ఫోన్ నంబర్, పని వేళలను నిర్ధారించుకోండి. ఈ నమూనాలో ప్రత్యక్ష ఆసుపత్రుల జాబితా లేదు.",
    appointment: "అపాయింట్‌మెంట్ కోసం క్లినిక్‌ను సంప్రదించి అందుబాటులో ఉన్న సమయాలు, ఫీజులు, చిరునామా మరియు తీసుకురావాల్సిన పత్రాల గురించి అడగండి.",
    bp: "రక్తపోటు అంటే రక్తనాళాల గోడలపై రక్తం కలిగించే ఒత్తిడి. రక్తపోటు పరీక్ష ద్వారా దీనిని కొలుస్తారు. మీ రీడింగ్ అర్థాన్ని వైద్య నిపుణుడిని అడిగి తెలుసుకోండి.",
    fever: "జ్వరం అంటే శరీర ఉష్ణోగ్రత పెరగడం. దీనికి వివిధ కారణాలు ఉండవచ్చు. జ్వరం గురించి ఆందోళన ఉంటే లేదా తగ్గకపోతే అర్హత కలిగిన వైద్య నిపుణుడిని సంప్రదించండి.",
    health: "నేను సాధారణ ఆరోగ్య సమాచారాన్ని అందించగలను. కానీ వ్యాధులను నిర్ధారించలేను లేదా మందులు, చికిత్సలను సూచించలేను. వ్యక్తిగత ఆరోగ్య సమస్యల కోసం వైద్య నిపుణుడిని సంప్రదించండి.",
    language: "పైభాగంలోని భాషా ఎంపిక ద్వారా తెలుగు, ఇంగ్లీష్ మధ్య మారవచ్చు."
  }
};

let lang = "en";

const $ = id => document.getElementById(id);

function setLang(value) {
  lang = value;
  document.documentElement.lang = value;
  $("heading").textContent = text[value].heading;
  $("intro").textContent = text[value].intro;
  $("question").placeholder = text[value].placeholder;
  $("answer").textContent = "";
  $("status").textContent = "";
}

function getTopic(question) {
  const q = question.toLowerCase();

  if (/hospital|clinic|హాస్పిటల్|ఆసుపత్రి|వైద్యశాల/.test(q)) {
    return "hospital";
  }

  if (/appointment|book|booking|అపాయింట్|బుకింగ్/.test(q)) {
    return "appointment";
  }

  if (/blood pressure|bp|రక్తపోటు/.test(q)) {
    return "bp";
  }

  if (/fever|temperature|జ్వరం/.test(q)) {
    return "fever";
  }

  if (/language|తెలుగు|english|భాష/.test(q)) {
    return "language";
  }

  return "health";
}

$("language").addEventListener("change", event => {
  setLang(event.target.value);
});

document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    $("answer").textContent = text[lang][button.dataset.topic];
  });
});

$("ask").addEventListener("click", () => {
  const question = $("question").value.trim();

  if (!question) {
    $("answer").textContent = text[lang].empty;
    return;
  }

  const topic = getTopic(question);
  $("answer").textContent = text[lang][topic];
});

$("voice").addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    $("status").textContent =
      "Voice recognition is not supported in this browser. Please type instead.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = lang === "te" ? "te-IN" : "en-IN";

  $("status").textContent =
    lang === "te" ? "వింటున్నాం…" : "Listening…";

  recognition.onresult = event => {
    $("question").value = event.results[0][0].transcript;
    $("status").textContent =
      lang === "te"
        ? "మాటలు టెక్స్ట్‌గా మార్చబడ్డాయి. మార్గదర్శకం పొందండి."
        : "Speech converted to text. Press Get guidance.";
  };

  recognition.onerror = () => {
    $("status").textContent =
      "Voice input failed. Please type your question.";
  };

  recognition.start();
});
    
