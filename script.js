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
let hasAnswer = false;
const $ = id => document.getElementById(id);

// ---------- Emergency answers (added) ----------
answers.en.emergency = "This may be an emergency. Call 112 right away (108 for an ambulance in many states) or go to the nearest hospital. If you are having thoughts of harming yourself, please tell someone you trust and call 112 or Tele-MANAS at 14416 now. This website cannot give medical advice.";
answers.te.emergency = "ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే 112కు కాల్ చేయండి (చాలా రాష్ట్రాల్లో అంబులెన్స్ కోసం 108) లేదా దగ్గరలోని ఆసుపత్రికి వెళ్లండి. మిమ్మల్ని మీరు హాని చేసుకోవాలనే ఆలోచనలు ఉంటే, మీరు నమ్మే వ్యక్తికి చెప్పండి మరియు వెంటనే 112 లేదా టెలి-మానస్ 14416కు కాల్ చేయండి. ఈ వెబ్‌సైట్ వైద్య సలహా ఇవ్వలేదు.";

// ---------- Page text in both languages ----------
const ui = {
  en: {
    heading: "How can we help you today?",
    intro: "Find healthcare services and understand your next steps.",
    placeholder: "Type your question here...",
    ask: "Get guidance",
    voice: "🎙 Speak",
    listen: "🔊 Listen to Answer",
    status: "Voice input depends on browser support and microphone permission.",
    answerDefault: "Your guidance will appear here.",
    services: "Explore services",
    learn: "Learn more",
    cards: [
      ["🏥 Finding healthcare", "Learn how to locate hospitals and clinics using trusted directories."],
      ["📅 Appointments", "Prepare questions before contacting a healthcare facility."],
      ["❤️ Health information", "Find reliable public-health information and know when to ask a professional."],
      ["🌐 Language support", "Switch between English and Telugu."]
    ],
    safety: "<b>Safety notice:</b> This is an educational prototype. It does not diagnose, prescribe, book appointments, or replace a qualified healthcare professional. For emergencies, contact local emergency services (in India: <b>112</b> for emergencies, <b>108</b> for an ambulance in many states).",
    noVoice: "Voice recognition is not supported in this browser. Please type instead.",
    listening: "Listening…",
    captured: "Your question has been captured. Press Get guidance.",
    micDenied: "Microphone permission was denied. Allow it in your browser settings or type instead.",
    voiceFailed: "Voice input failed. Please type your question.",
    noSpeech: "I did not hear anything. Please try again.",
    noAnswer: "Please ask a question first.",
    noTts: "Your browser does not support text-to-speech.",
    noTeVoice: "A Telugu voice is not available on this device."
  },
  te: {
    heading: "ఈరోజు మేము మీకు ఎలా సహాయం చేయగలం?",
    intro: "ఆరోగ్య సేవలను కనుగొనండి మరియు తదుపరి దశలను అర్థం చేసుకోండి.",
    placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    ask: "మార్గదర్శకం పొందండి",
    voice: "🎙 మాట్లాడండి",
    listen: "🔊 సమాధానం వినండి",
    status: "వాయిస్ ఇన్‌పుట్ బ్రౌజర్ సపోర్ట్ మరియు మైక్రోఫోన్ అనుమతిపై ఆధారపడి ఉంటుంది.",
    answerDefault: "మీ మార్గదర్శకం ఇక్కడ కనిపిస్తుంది.",
    services: "సేవలను అన్వేషించండి",
    learn: "మరింత తెలుసుకోండి",
    cards: [
      ["🏥 ఆరోగ్య సేవలను కనుగొనడం", "నమ్మకమైన డైరెక్టరీలను ఉపయోగించి ఆసుపత్రులు, క్లినిక్‌లను ఎలా కనుగొనాలో తెలుసుకోండి."],
      ["📅 అపాయింట్‌మెంట్లు", "ఆరోగ్య కేంద్రాన్ని సంప్రదించే ముందు అడగాల్సిన ప్రశ్నలను సిద్ధం చేసుకోండి."],
      ["❤️ ఆరోగ్య సమాచారం", "నమ్మదగిన ప్రజారోగ్య సమాచారాన్ని కనుగొనండి మరియు ఎప్పుడు వైద్య నిపుణుడిని అడగాలో తెలుసుకోండి."],
      ["🌐 భాషా మద్దతు", "ఇంగ్లీష్ మరియు తెలుగు మధ్య మారండి."]
    ],
    safety: "<b>భద్రతా సూచన:</b> ఇది విద్యా ప్రయోజనాల కోసం రూపొందించిన నమూనా మాత్రమే. ఇది వ్యాధులను నిర్ధారించదు, మందులను సూచించదు, అపాయింట్‌మెంట్లు బుక్ చేయదు, అర్హత కలిగిన వైద్య నిపుణులకు ప్రత్యామ్నాయం కాదు. అత్యవసర పరిస్థితుల్లో <b>112</b>కు కాల్ చేయండి (అంబులెన్స్ కోసం చాలా రాష్ట్రాల్లో <b>108</b>).",
    noVoice: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు పని చేయదు. దయచేసి టైప్ చేయండి.",
    listening: "వింటున్నాం…",
    captured: "మీ ప్రశ్న నమోదు చేయబడింది. ఇప్పుడు 'మార్గదర్శకం పొందండి' నొక్కండి.",
    micDenied: "మైక్రోఫోన్ అనుమతి లభించలేదు. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి లేదా టైప్ చేయండి.",
    voiceFailed: "వాయిస్ ఇన్‌పుట్ విఫలమైంది. దయచేసి మీ ప్రశ్నను టైప్ చేయండి.",
    noSpeech: "ఏమీ వినిపించలేదు. మళ్లీ ప్రయత్నించండి.",
    noAnswer: "ముందుగా ఒక ప్రశ్న అడగండి.",
    noTts: "మీ బ్రౌజర్ టెక్స్ట్-టు-స్పీచ్‌కు మద్దతు ఇవ్వదు.",
    noTeVoice: "ఈ పరికరంలో తెలుగు వాయిస్ అందుబాటులో లేదు."
  }
};


ui.en.less = "Show less";
ui.te.less = "తక్కువ చూపించు";

// ---------- Detailed content for the "Explore services" cards ----------
const details = {
  en: {
    hospital: {
      title: "How to find a hospital or clinic",
      points: [
        "Use a trusted map app or your state government's official health website to search near you.",
        "Check the address, opening hours and available services before you travel.",
        "Call ahead if you can, and ask whether you need to bring any documents.",
        "In an emergency, do not search. Call 112 right away (108 for an ambulance in many states)."
      ],
      note: "This demo does not show live hospital listings."
    },
    appointment: {
      title: "How to prepare for an appointment",
      points: [
        "Phone the clinic or ask at the reception desk how appointments are booked.",
        "Ask about available timings, which days the doctor is present, and the fees.",
        "Write down your symptoms and when they started before you go.",
        "Carry an ID, past reports or prescriptions, and a list of medicines you take."
      ],
      note: "This website cannot book appointments."
    },
    health: {
      title: "How to find reliable health information",
      points: [
        "Prefer official sources such as government health departments and recognised hospitals.",
        "Be careful with health tips from social media or forwarded messages. Check with a professional first.",
        "Government telemedicine services such as eSanjeevani may let you consult a doctor online.",
        "See a healthcare professional if symptoms are severe, getting worse, or last a long time."
      ],
      note: "This website gives general information and cannot diagnose."
    },
    language: {
      title: "How to change the language",
      points: [
        "Use the language menu at the top of the page to choose English or తెలుగు.",
        "The whole page changes, including buttons, cards and the safety notice.",
        "You can speak or type your question in the selected language.",
        "Listen to Answer reads in the selected language. A Telugu voice depends on your device."
      ],
      note: "This prototype supports English and Telugu only."
    }
  },
  te: {
    hospital: {
      title: "ఆసుపత్రి లేదా క్లినిక్‌ను ఎలా కనుగొనాలి",
      points: [
        "మీ దగ్గరలో వెతకడానికి నమ్మకమైన మ్యాప్ యాప్ లేదా మీ రాష్ట్ర ప్రభుత్వ అధికారిక ఆరోగ్య వెబ్‌సైట్‌ను ఉపయోగించండి.",
        "వెళ్లే ముందు చిరునామా, పని వేళలు మరియు అందుబాటులో ఉన్న సేవలను నిర్ధారించుకోండి.",
        "వీలైతే ముందే ఫోన్ చేసి, ఏవైనా పత్రాలు తీసుకురావాలా అని అడగండి.",
        "అత్యవసర పరిస్థితిలో వెతుకుతూ కూర్చోకండి. వెంటనే 112కు కాల్ చేయండి (చాలా రాష్ట్రాల్లో అంబులెన్స్ కోసం 108)."
      ],
      note: "ఈ నమూనాలో ప్రత్యక్ష ఆసుపత్రుల జాబితా లేదు."
    },
    appointment: {
      title: "అపాయింట్‌మెంట్ కోసం ఎలా సిద్ధమవ్వాలి",
      points: [
        "అపాయింట్‌మెంట్ ఎలా బుక్ చేయాలో తెలుసుకోవడానికి క్లినిక్‌కు ఫోన్ చేయండి లేదా రిసెప్షన్‌లో అడగండి.",
        "అందుబాటులో ఉన్న సమయాలు, వైద్యుడు ఉండే రోజులు మరియు ఫీజుల గురించి అడగండి.",
        "మీ లక్షణాలు మరియు అవి ఎప్పుడు మొదలయ్యాయో వెళ్లే ముందు రాసుకోండి.",
        "గుర్తింపు కార్డు, పాత రిపోర్టులు లేదా ప్రిస్క్రిప్షన్లు, మీరు వాడే మందుల జాబితా తీసుకెళ్లండి."
      ],
      note: "ఈ వెబ్‌సైట్ అపాయింట్‌మెంట్లు బుక్ చేయదు."
    },
    health: {
      title: "నమ్మదగిన ఆరోగ్య సమాచారం ఎలా కనుగొనాలి",
      points: [
        "ప్రభుత్వ ఆరోగ్య శాఖలు మరియు గుర్తింపు పొందిన ఆసుపత్రుల వంటి అధికారిక వనరులను ఎంచుకోండి.",
        "సోషల్ మీడియా లేదా ఫార్వర్డ్ చేసిన సందేశాల్లోని ఆరోగ్య సలహాలను నమ్మే ముందు వైద్య నిపుణుడిని అడగండి.",
        "ఈసంజీవని వంటి ప్రభుత్వ టెలిమెడిసిన్ సేవల ద్వారా ఆన్‌లైన్‌లో వైద్యుడిని సంప్రదించే అవకాశం ఉండవచ్చు.",
        "లక్షణాలు తీవ్రంగా ఉన్నా, పెరుగుతున్నా లేదా చాలా కాలం కొనసాగినా వైద్య నిపుణుడిని కలవండి."
      ],
      note: "ఈ వెబ్‌సైట్ సాధారణ సమాచారం మాత్రమే ఇస్తుంది, వ్యాధులను నిర్ధారించదు."
    },
    language: {
      title: "భాషను ఎలా మార్చాలి",
      points: [
        "పేజీ పైన ఉన్న భాషా మెనూ ద్వారా English లేదా తెలుగును ఎంచుకోండి.",
        "బటన్లు, కార్డులు మరియు భద్రతా సూచనతో సహా మొత్తం పేజీ మారుతుంది.",
        "ఎంచుకున్న భాషలో మీ ప్రశ్నను మాట్లాడవచ్చు లేదా టైప్ చేయవచ్చు.",
        "'సమాధానం వినండి' ఎంచుకున్న భాషలో చదువుతుంది. తెలుగు వాయిస్ మీ పరికరంపై ఆధారపడి ఉంటుంది."
      ],
      note: "ఈ నమూనాలో ఇంగ్లీష్ మరియు తెలుగు మాత్రమే ఉన్నాయి."
    }
  }
};

function toggleDetails(button) {
  const card = button.closest("article");
  const t = ui[lang];
  const existing = card.querySelector(".topic-details");

  if (existing) {
    existing.remove();
    button.textContent = t.learn;
    button.setAttribute("aria-expanded", "false");
    return;
  }

  const info = (details[lang] || {})[button.dataset.topic];
  if (!info) return;

  const box = document.createElement("div");
  box.className = "topic-details";
  box.style.cssText = "margin-top:12px;padding:12px 14px;border-radius:10px;background:rgba(37,99,235,0.08);text-align:left;font-size:0.95em;line-height:1.5;";

  const title = document.createElement("strong");
  title.textContent = info.title;
  box.appendChild(title);

  const list = document.createElement("ol");
  list.style.cssText = "margin:8px 0 8px 18px;padding:0;";
  info.points.forEach(point => {
    const li = document.createElement("li");
    li.style.marginBottom = "6px";
    li.textContent = point;
    list.appendChild(li);
  });
  box.appendChild(list);

  const note = document.createElement("em");
  note.textContent = info.note;
  box.appendChild(note);

  card.appendChild(box);
  button.textContent = t.less;
  button.setAttribute("aria-expanded", "true");
}

function applyLanguage() {
  const t = ui[lang];
  document.documentElement.lang = lang;
  $("heading").textContent = t.heading;
  $("intro").textContent = t.intro;
  $("question").placeholder = t.placeholder;
  $("ask").textContent = t.ask;
  $("voice").textContent = t.voice;
  $("listenAnswer").textContent = t.listen;
  $("status").textContent = t.status;
  $("answer").textContent = t.answerDefault;
  hasAnswer = false;

  const servicesTitle = document.querySelector("main > h2");
  if (servicesTitle) servicesTitle.textContent = t.services;

  document.querySelectorAll(".cards article").forEach((card, i) => {
    if (!t.cards[i]) return;
    card.querySelector("h3").textContent = t.cards[i][0];
    card.querySelector("p").textContent = t.cards[i][1];
    const cardButton = card.querySelector("button");
    cardButton.textContent = t.learn;
    cardButton.setAttribute("aria-expanded", "false");
    const open = card.querySelector(".topic-details");
    if (open) open.remove();
  });

  const safety = document.querySelector("aside");
  if (safety) safety.innerHTML = t.safety;
}

function showAnswer(text) {
  $("answer").textContent = text;
  hasAnswer = true;
}

function getTopic(question) {
  const q = question.toLowerCase();

  // Emergencies first
  if (/chest pain|heart attack|stroke|can.?t breathe|cannot breathe|trouble breathing|difficulty breathing|unconscious|severe bleeding|snake|poison|overdose|suicide|suicidal|kill myself|self.?harm|ఛాతీ నొప్పి|ఛాతి నొప్పి|ఊపిరి ఆడ|స్పృహ|పాము|విషం|ఆత్మహత్య/.test(q)) return "emergency";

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
  if (/handwash|hand washing|wash hands|చేతులు కడుక్కోవడం/.tes
