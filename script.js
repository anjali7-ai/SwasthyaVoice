
const answers = {
  en: {
    empty: "Please type a question first.",
    hospital: "To find a hospital or clinic, use a trusted map or official health directory. Check its address and opening hours before visiting. This demo has no live hospital listings.",
    appointment: "To book an appointment, contact the clinic. Ask about available timings, fees, location and required documents.",
    blood: "Blood pressure is the force of blood pushing against blood vessel walls. A blood pressure test measures it. Ask a healthcare professional to explain your reading.",
    fever: "Fever is a rise in body temperature. It can have different causes. If you are worried or the fever persists, consult a healthcare professional.",
    diabetes: "Diabetes is a condition in which blood glucose levels become too high. Blood tests can check for diabetes. A doctor can explain testing and management.",
    nutrition: "Good nutrition means eating a variety of foods, including fruits, vegetables, grains, pulses and protein-rich foods.",
    water: "Water helps regulate body temperature, digest food and maintain normal body functions. Drink water regularly.",
    hygiene: "Personal hygiene includes bathing, wearing clean clothes, keeping nails clean and washing hands regularly.",
    exercise: "Regular physical activity supports heart health, muscles, bones and general wellbeing. Walking, cycling and playing sports are examples.",
    sleep: "Sleep is important for memory, learning, growth and overall health. Try to maintain a regular sleep schedule.",
    dental: "Brush your teeth twice daily using fluoride toothpaste. Clean between your teeth and visit a dentist regularly.",
    handwashing: "Wash your hands with soap and clean water, especially before eating and after using the toilet.",
    vaccination: "Vaccines help protect people against certain infectious diseases. Follow the vaccination schedule recommended by healthcare professionals.",
    firstaid: "First aid is immediate help given to someone who is injured or suddenly unwell. For serious emergencies, contact emergency services.",
    mental: "Mental wellbeing includes how we think, feel and manage everyday challenges. Talking to someone you trust or seeking professional support can help.",
    language: "You can switch between English and Telugu using the language selector.",
    acne: "Acne is a common skin condition that can cause pimples, blackheads and whiteheads. Clean your skin gently and avoid picking or squeezing pimples. Consult a dermatologist if it persists.",
    eczema: "Eczema can cause dry, itchy and inflamed skin. Gentle skin care and fragrance-free moisturisers may help. Consult a dermatologist for advice.",
    ringworm: "Ringworm is a fungal skin infection. It may cause an itchy, ring-shaped rash. It is not caused by a worm. Consult a healthcare professional for proper diagnosis and treatment. Avoid sharing towels or clothing.",
    psoriasis: "Psoriasis is a long-term inflammatory skin condition that can cause raised, scaly patches. It is not contagious. A dermatologist can help with diagnosis and management.",
    scabies: "Scabies is a contagious skin condition caused by tiny mites. It often causes itching, especially at night. Medical assessment and treatment are important.",
    dermatitis: "Contact dermatitis is skin irritation that can happen after contact with substances such as soaps or fragrances. Avoid suspected irritants and consult a healthcare professional if symptoms continue.",
    skin: "Skin conditions can have different causes and may look similar. Keep your skin clean and avoid irritating products. Consult a dermatologist about persistent, spreading or painful symptoms. This website cannot diagnose skin conditions.",
    health: "I can share general healthcare information, but I cannot diagnose illnesses or recommend medicines or treatments. For personal health concerns, consult a qualified healthcare professional."
  },

  te: {
    empty: "దయచేసి ముందుగా మీ ప్రశ్నను టైప్ చేయండి.",
    hospital: "ఆసుపత్రి లేదా క్లినిక్‌ను కనుగొనడానికి నమ్మకమైన మ్యాప్ లేదా అధికారిక ఆరోగ్య డైరెక్టరీని ఉపయోగించండి. వెళ్లే ముందు చిరునామా, పని వేళలను నిర్ధారించుకోండి. ఈ నమూనాలో ప్రత్యక్ష ఆసుపత్రుల జాబితా లేదు.",
    appointment: "అపాయింట్‌మెంట్ కోసం క్లినిక్‌ను సంప్రదించండి. సమయాలు, ఫీజులు, చిరునామా మరియు అవసరమైన పత్రాల గురించి అడగండి.",
    blood: "రక్తపోటు అంటే రక్తనాళాల గోడలపై రక్తం కలిగించే ఒత్తిడి. రక్తపోటు పరీక్ష ద్వారా దీనిని కొలుస్తారు. మీ రీడింగ్ గురించి వైద్య నిపుణుడిని అడగండి.",
    fever: "జ్వరం అంటే శరీర ఉష్ణోగ్రత పెరగడం. దీనికి వివిధ కారణాలు ఉండవచ్చు. జ్వరం తగ్గకపోతే వైద్య నిపుణుడిని సంప్రదించండి.",
    diabetes: "మధుమేహం అనేది రక్తంలో గ్లూకోజ్ స్థాయి ఎక్కువగా ఉండే ఆరోగ్య పరిస్థితి. రక్త పరీక్షల ద్వారా దీనిని గుర్తించవచ్చు. వైద్యుడిని సంప్రదించండి.",
    nutrition: "మంచి పోషకాహారం అంటే పండ్లు, కూరగాయలు, ధాన్యాలు, పప్పులు మరియు ప్రోటీన్ ఉన్న ఆహారాలను తీసుకోవడం.",
    water: "నీరు శరీర ఉష్ణోగ్రతను నియంత్రించడానికి, ఆహారం జీర్ణం కావడానికి సహాయపడుతుంది. రోజంతా తగినంత నీరు తాగండి.",
    hygiene: "వ్యక్తిగత పరిశుభ్రతలో స్నానం చేయడం, శుభ్రమైన దుస్తులు ధరించడం, గోళ్లను శుభ్రంగా ఉంచడం మరియు చేతులు కడుక్కోవడం ఉంటాయి.",
    exercise: "క్రమం తప్పకుండా వ్యాయామం చేయడం గుండె, కండరాలు మరియు ఎముకల ఆరోగ్యానికి మంచిది. నడక, సైక్లింగ్ మరియు ఆటలు ఉదాహరణలు.",
    sleep: "నిద్ర జ్ఞాపకశక్తి, చదువు, ఎదుగుదల మరియు ఆరోగ్యానికి చాలా ముఖ్యం. ప్రతిరోజూ ఒకే సమయానికి నిద్రపోవడానికి ప్రయత్నించండి.",
    dental: "రోజుకు రెండుసార్లు ఫ్లోరైడ్ టూత్‌పేస్ట్‌తో పళ్లు తోముకోవాలి. క్రమం తప్పకుండా దంత వైద్యుడిని సంప్రదించండి.",
    handwashing: "తినే ముందు మరియు మరుగుదొడ్డి ఉపయోగించిన తర్వాత చేతులను సబ్బు, శుభ్రమైన నీటితో కడుక్కోవాలి.",
    vaccination: "టీకాలు కొన్ని అంటువ్యాధుల నుంచి రక్షణ కల్పించడంలో సహాయపడతాయి. వైద్య నిపుణులు సూచించిన టీకాల షెడ్యూల్‌ను అనుసరించండి.",
    firstaid: "ప్రథమ చికిత్స అంటే గాయపడిన లేదా అనారోగ్యానికి గురైన వ్యక్తికి వెంటనే అందించే ప్రాథమిక సహాయం. తీవ్రమైన పరిస్థితుల్లో అత్యవసర సేవలను సంప్రదించండి.",
    mental: "మానసిక ఆరోగ్యం అంటే మన ఆలోచనలు, భావాలు మరియు రోజువారీ సమస్యలను ఎదుర్కొనే విధానం. నమ్మకమైన వ్యక్తితో మాట్లాడండి లేదా నిపుణుల సహాయం పొందండి.",
    language: "భాషా ఎంపిక ద్వారా తెలుగు మరియు ఇంగ్లీష్ మధ్య మారవచ్చు.",
    acne: "మొటిమలు ఒక సాధారణ చర్మ సమస్య. చర్మాన్ని సున్నితంగా శుభ్రం చేసుకోండి. మొటిమలను గిల్లడం లేదా పిండడం చేయకండి. సమస్య కొనసాగితే చర్మ వైద్యుడిని సంప్రదించండి.",
    eczema: "ఎగ్జిమా వల్ల చర్మం పొడిబారడం, దురద మరియు వాపు రావచ్చు. సున్నితమైన చర్మ సంరక్షణ చేయండి. చర్మ వైద్యుడిని సంప్రదించండి.",
    ringworm: "తామర అనేది ఫంగస్ వల్ల వచ్చే చర్మ ఇన్ఫెక్షన్. ఇది వలయాకార దద్దుర్లు మరియు దురదకు కారణం కావచ్చు. ఇది పురుగు వల్ల రాదు. వైద్యుడిని సంప్రదించండి. తువ్వాళ్లు లేదా దుస్తులను ఇతరులతో పంచుకోకండి.",
    psoriasis: "సోరియాసిస్ అనేది దీర్ఘకాలిక చర్మ సమస్య. దీనివల్ల చర్మంపై పొలుసుల్లాంటి మచ్చలు ఏర్పడవచ్చు. ఇది అంటువ్యాధి కాదు. చర్మ వైద్యుడిని సంప్రదించండి.",
    scabies: "గజ్జి అనేది చిన్న పురుగుల వల్ల వచ్చే అంటువ్యాధి చర్మ సమస్య. ముఖ్యంగా రాత్రివేళ దురద ఎక్కువగా ఉండవచ్చు. వైద్య పరీక్ష మరియు చికిత్స అవసరం.",
    dermatitis: "సబ్బులు లేదా సువాసన పదార్థాలు వంటి కొన్ని వస్తువులు చర్మాన్ని తాకినప్పుడు చర్మంలో చికాకు రావచ్చు. సమస్య కొనసాగితే వైద్యుడిని సంప్రదించండి.",
    skin: "చర్మ సమస్యలకు వివిధ కారణాలు ఉండవచ్చు. చర్మాన్ని శుభ్రంగా ఉంచండి. సమస్య కొనసాగినా లేదా నొప్పి ఉన్నా చర్మ వైద్యుడిని సంప్రదించండి. ఈ వెబ్‌సైట్ చర్మ వ్యాధులను నిర్ధారించలేదు.",
    health: "నేను సాధారణ ఆరోగ్య సమాచారాన్ని అందించగలను. కానీ వ్యాధులను నిర్ధారించలేను లేదా మందులను సూచించలేను. వ్యక్తిగత ఆరోగ్య సమస్యల కోసం వైద్య నిపుణుడిని సంప్రదించండి."
  }
};

let lang = "en";

const $ = id => document.getElementById(id);

function setLang(value) {
  lang = value;
  document.documentElement.lang = value;
  $("answer").textContent = "";
  $("status").textContent = "";
}

function getTopic(question) {
  const q = question.toLowerCase();

  if (/hospital|clinic|ఆసుపత్రి|హాస్పిటల్|క్లినిక్/.test(q)) return "hospital";
  if (/appointment|booking|book|అపాయింట్|బుకింగ్/.test(q)) return "appointment";
  if (/blood pressure|\bbp\b|రక్తపోటు/.test(q)) return "blood";
  if (/diabetes|sugar disease|మధుమేహం|షుగర్ వ్యాధి/.test(q)) return "diabetes";
  if (/fever|temperature|జ్వరం/.test(q)) return "fever";
  if (/nutrition|food|diet|పోషకాహారం|ఆహారం/.test(q)) return "nutrition";
  if (/water|hydration|నీరు|దాహం/.test(q)) return "water";
  if (/hygiene|cleanliness|శుభ్రత|పరిశుభ్రత/.test(q)) return "hygiene";
  if (/exercise|fitness|walking|వ్యాయామం|నడక/.test(q)) return "exercise";
  if (/sleep|నిద్ర/.test(q)) return "sleep";
  if (/dental|teeth|tooth|పళ్లు|దంతాలు/.test(q)) return "dental";
  if (/handwash|hand washing|wash hands|చేతులు కడుక్కోవడం/.test(q)) return "handwashing";
  if (/vaccine|vaccination|immunization|టీకా|టీకాలు/.test(q)) return "vaccination";
  if (/first aid|injury|emergency|ప్రథమ చికిత్స|గాయం/.test(q)) return "firstaid";
  if (/mental health|stress|anxiety|మానసిక ఆరోగ్యం/.test(q)) return "mental";

  if (/acne|pimple|pimples|blackhead|whitehead|మొటిమలు|మొటిమ/.test(q)) return "acne";
  if (/eczema|ఎగ్జిమా/.test(q)) return "eczema";
  if (/ringworm|fungal infection|తామర/.test(q)) return "ringworm";
  if (/psoriasis|సోరియాసిస్/.test(q)) return "psoriasis";
  if (/scabies|గజ్జి/.test(q)) return "scabies";
  if (/contact dermatitis|dermatitis|సంపర్క చర్మశోథం/.test(q)) return "dermatitis";
  if (/skin|rash|itchy skin|dry skin|చర్మం|దద్దుర్లు|దురద/.test(q)) return "skin";

  if (/language|telugu|english|భాష|తెలుగు/.test(q)) return "language";

  return "health";
}

// Language selector
$("language").addEventListener("change", event => {
  setLang(event.target.value);
});

// Topic buttons
document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    $("answer").textContent =
      answers[lang][topic] || answers[lang].health;
  });
});

// Get guidance button
$("ask").addEventListener("click", () => {
  const question = $("question").value.trim();

  if (!question) {
    $("answer").textContent = answers[lang].empty;
    return;
  }

  const topic = getTopic(question);
  $("answer").textContent = answers[lang][topic];
});

// Voice input button
$("voice").addEventListener("click", () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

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
    $("question").value =
      event.results[0][0].transcript;

    $("status").textContent =
      lang === "te"
        ? "మీ ప్రశ్న నమోదు చేయబడింది. ఇప్పుడు Get guidance నొక్కండి."
        : "Your question has been captured. Press Get guidance.";
  };

  recognition.onerror = () => {
    $("status").textContent =
      "Voice input failed. Please type your question.";
  };

  recognition.start();
});
// ENGLISH AND TELUGU TEXT-TO-SPEECH

const listenButton = document.getElementById("listenAnswer");

if (listenButton) {
    listenButton.addEventListener("click", function () {

        const answer = document.getElementById("answer").innerText;
        const language = document.getElementById("language").value;

        if (!answer.trim()) {
            alert("Please ask a question first!");
            return;
        }

        if (!("speechSynthesis" in window)) {
            alert("Your browser does not support text-to-speech.");
            return;
        }

        const isTelugu =
            language.toLowerCase().includes("te") ||
            language.includes("తెలుగు");

        const speech = new SpeechSynthesisUtterance(answer);

        speech.lang = isTelugu ? "te-IN" : "en-IN";
        speech.rate = 0.9;
        speech.pitch = 1;

        function speakAnswer() {
            const voices = window.speechSynthesis.getVoices();

            const selectedVoice = voices.find(voice =>
                voice.lang.toLowerCase().startsWith(isTelugu ? "te" : "en")
            );

            if (isTelugu && !selectedVoice) {
                alert("Telugu voice is not available in your browser.");
                return;
            }

            if (selectedVoice) {
                speech.voice = selectedVoice;
            }

            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(speech);
        }

        const voices = window.speechSynthesis.getVoices();

        if (voices.length > 0) {
            speakAnswer();
        } else {
            window.speechSynthesis.addEventListener(
                "voiceschanged",
                speakAnswer,
                { once: true }
            );
        }
    });
                                  }
