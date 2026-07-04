import React, { useState, useEffect, useRef } from "react";

// ---------- LANGUAGE CODES ----------
const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧", speechCode: "en-IN" },
  { code: "hi", label: "हिंदी", flag: "🇮🇳", speechCode: "hi-IN" },
  { code: "or", label: "ଓଡ଼ିଆ", flag: "🇮🇳", speechCode: "or-IN" },
  { code: "ta", label: "தமிழ்", flag: "🇮🇳", speechCode: "ta-IN" },
  { code: "te", label: "తెలుగు", flag: "🇮🇳", speechCode: "te-IN" },
];

// ---------- UI TEXT ----------
const UI_TEXT = {
  en: {
    title: "HealthBot",
    diseaseList: "Disease List",
    clearChat: "Clear Chat",
    symptomCheck: "Symptom Check",
    bmiCalc: "BMI Calc",
    placeholder: "Type disease name...",
    send: "Send",
    greeting: "Hello! I am HealthBot. Type a disease name!",
    notFound: "Sorry, I don't have information about that. Try: fever, dengue, malaria, diabetes, cold, typhoid, cholera, tuberculosis, asthma, hypertension",
    listening: "Listening...",
    severeWarning: "⚠️ This looks serious. Please find a hospital near you immediately:",
    findHospital: "Find Nearby Hospital",
    symptomsLabel: "Symptoms",
    precautionsLabel: "Precautions",
    doctorLabel: "Doctor advice",
    availableDiseases: "Available diseases",
  },
  hi: {
    title: "हेल्थबॉट",
    diseaseList: "रोग सूची",
    clearChat: "चैट साफ़ करें",
    symptomCheck: "लक्षण जांच",
    bmiCalc: "बीएमआई गणना",
    placeholder: "रोग का नाम लिखें...",
    send: "भेजें",
    greeting: "नमस्ते! मैं हेल्थबॉट हूं। एक रोग का नाम लिखें!",
    notFound: "क्षमा करें, मेरे पास इसकी जानकारी नहीं है। कोशिश करें: fever, dengue, malaria, diabetes, cold",
    listening: "सुन रहा है...",
    severeWarning: "⚠️ यह गंभीर लग रहा है। कृपया तुरंत नजदीकी अस्पताल खोजें:",
    findHospital: "नजदीकी अस्पताल खोजें",
    symptomsLabel: "लक्षण",
    precautionsLabel: "सावधानियां",
    doctorLabel: "डॉक्टर की सलाह",
    availableDiseases: "उपलब्ध रोग",
  },
  or: {
    title: "ହେଲ୍ଥବଟ୍",
    diseaseList: "ରୋଗ ତାଲିକା",
    clearChat: "ଚାଟ୍ ସଫା କରନ୍ତୁ",
    symptomCheck: "ଲକ୍ଷଣ ଯାଞ୍ଚ",
    bmiCalc: "BMI ଗଣନା",
    placeholder: "ରୋଗର ନାମ ଲେଖନ୍ତୁ...",
    send: "ପଠାନ୍ତୁ",
    greeting: "ନମସ୍କାର! ମୁଁ ହେଲ୍ଥବଟ୍। ଏକ ରୋଗର ନାମ ଲେଖନ୍ତୁ!",
    notFound: "କ୍ଷମା କରନ୍ତୁ, ମୋ ପାଖରେ ସେହି ସୂଚନା ନାହିଁ। Try: fever, dengue, malaria, diabetes, cold",
    listening: "ଶୁଣୁଛି...",
    severeWarning: "⚠️ ଏହା ଗମ୍ଭୀର ଲାଗୁଛି। ଦୟାକରି ନିକଟସ୍ଥ ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ:",
    findHospital: "ନିକଟସ୍ଥ ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ",
    symptomsLabel: "ଲକ୍ଷଣ",
    precautionsLabel: "ସତର୍କତା",
    doctorLabel: "ଡାକ୍ତରୀ ପରାମର୍ଶ",
    availableDiseases: "ଉପଲବ୍ଧ ରୋଗ",
  },
  ta: {
    title: "ஹெல்த்பாட்",
    diseaseList: "நோய் பட்டியல்",
    clearChat: "அழிக்கவும்",
    symptomCheck: "அறிகுறி சோதனை",
    bmiCalc: "BMI கணக்கீடு",
    placeholder: "நோயின் பெயரை தட்டச்சு செய்யவும்...",
    send: "அனுப்பு",
    greeting: "வணக்கம்! நான் ஹெல்த்பாட். ஒரு நோயின் பெயரை தட்டச்சு செய்யவும்!",
    notFound: "மன்னிக்கவும், அந்த தகவல் இல்லை. முயற்சிக்கவும்: காய்ச்சல், டெங்கு, மலேரியா, சர்க்கரை நோய், சளி",
    listening: "கேட்கிறது...",
    severeWarning: "⚠️ இது கடுமையானதாக தெரிகிறது. உடனடியாக அருகிலுள்ள மருத்துவமனையை கண்டறியவும்:",
    findHospital: "அருகிலுள்ள மருத்துவமனை",
    symptomsLabel: "அறிகுறிகள்",
    precautionsLabel: "முன்னெச்சரிக்கைகள்",
    doctorLabel: "மருத்துவர் ஆலோசனை",
    availableDiseases: "கிடைக்கும் நோய்கள்",
  },
  te: {
    title: "హెల్త్‌బాట్",
    diseaseList: "వ్యాధుల జాబితా",
    clearChat: "చాట్ తొలగించు",
    symptomCheck: "లక్షణాల పరీక్ష",
    bmiCalc: "BMI గణన",
    placeholder: "వ్యాధి పేరు టైప్ చేయండి...",
    send: "పంపు",
    greeting: "నమస్కారం! నేను హెల్త్‌బాట్. వ్యాధి పేరు టైప్ చేయండి!",
    notFound: "క్షమించండి, ఆ సమాచారం లేదు. Try: fever, dengue, malaria, diabetes, cold",
    listening: "వింటోంది...",
    severeWarning: "⚠️ ఇది తీవ్రంగా అనిపిస్తుంది. వెంటనే సమీప ఆసుపత్రిని కనుగొనండి:",
    findHospital: "సమీప ఆసుపత్రి",
    symptomsLabel: "లక్షణాలు",
    precautionsLabel: "జాగ్రత్తలు",
    doctorLabel: "డాక్టర్ సలహా",
    availableDiseases: "అందుబాటులో ఉన్న వ్యాధులు",
  },
};

// ---------- DISEASE DATABASE ----------
const DISEASES = {
  fever: {
    severe: false,
    names: { en: "Fever", hi: "बुखार", or: "ଜ୍ବର", ta: "காய்ச்சல்", te: "జ్వరం" },
    matchWords: ["fever", "बुखार", "ज्वर", "ଜ୍ବର", "காய்ச்சல்", "kaaichal", "జ్వరం", "jwaram"],
    symptoms: {
      en: "High body temperature, headache, sweating, chills, weakness",
      hi: "शरीर का तापमान बढ़ना, सिरदर्द, पसीना, ठंड लगना, कमजोरी",
      or: "ଶରୀରର ତାପମାତ୍ରା ବୃଦ୍ଧି, ମୁଣ୍ଡବିନ୍ଧା, ଝାଳ, ଥଣ୍ଡା ଲାଗିବା, ଦୁର୍ବଳତା",
      ta: "உடல் வெப்பநிலை அதிகரிப்பு, தலைவலி, வியர்வை, குளிர், பலவீனம்",
      te: "శరీర ఉష్ణోగ్రత పెరగడం, తలనొప్పి, చెమట, చలి, బలహీనత",
    },
    precautions: {
      en: "Rest well, drink plenty of fluids, take paracetamol, monitor temperature",
      hi: "अच्छी तरह आराम करें, पर्याप्त पानी पिएं, पैरासिटामोल लें, तापमान पर नज़र रखें",
      or: "ଭଲରେ ଆରାମ କରନ୍ତୁ, ପ୍ରଚୁର ପାଣି ପିଅନ୍ତୁ, ପାରାସିଟାମଲ ଖାଆନ୍ତୁ, ତାପମାତ୍ରା ଯାଞ୍ଚ କରନ୍ତୁ",
      ta: "நன்றாக ஓய்வு எடுக்கவும், அதிக நீர் அருந்தவும், பாராசிட்டமால் எடுக்கவும், வெப்பநிலையை கண்காணிக்கவும்",
      te: "బాగా విశ్రాంతి తీసుకోండి, ఎక్కువ నీరు త్రాగండి, పారాసెటమాల్ తీసుకోండి, ఉష్ణోగ్రతను పరిశీలించండి",
    },
    doctor: {
      en: "Consult a general physician if fever lasts more than 3 days",
      hi: "यदि बुखार 3 दिनों से अधिक रहे तो डॉक्टर से सलाह लें",
      or: "ଜ୍ବର ୩ ଦିନରୁ ଅଧିକ ରହିଲେ ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ",
      ta: "காய்ச்சல் 3 நாட்களுக்கு மேல் இருந்தால் மருத்துவரை அணுகவும்",
      te: "జ్వరం 3 రోజులకు మించి ఉంటే వైద్యుడిని సంప్రదించండి",
    },
  },
  dengue: {
    severe: true,
    names: { en: "Dengue", hi: "डेंगू", or: "ଡେଙ୍ଗୁ", ta: "டெங்கு", te: "డెంగ్యూ" },
    matchWords: ["dengue", "डेंगू", "ଡେଙ୍ଗୁ", "டெங்கு", "tengu", "డెంగ్యూ"],
    symptoms: {
      en: "High fever, severe headache, joint/muscle pain, rash, low platelet count",
      hi: "तेज बुखार, गंभीर सिरदर्द, जोड़ों/मांसपेशियों में दर्द, चकत्ते, प्लेटलेट कम होना",
      or: "ତୀବ୍ର ଜ୍ବର, ଗମ୍ଭୀର ମୁଣ୍ଡବିନ୍ଧା, ଗଣ୍ଠି/ମାଂସପେଶୀ ଯନ୍ତ୍ରଣା, ଚର୍ମ ଦାଗ, ପ୍ଲେଟଲେଟ ହ୍ରାସ",
      ta: "அதிக காய்ச்சல், கடுமையான தலைவலி, மூட்டு/தசை வலி, தோல் வெடிப்பு, பிளேட்லெட் குறைவு",
      te: "అధిక జ్వరం, తీవ్రమైన తలనొప్పి, కీళ్ళు/కండరాల నొప్పి, దద్దుర్లు, ప్లేట్‌లెట్ తగ్గుదల",
    },
    precautions: {
      en: "Rest, drink fluids, avoid aspirin, use mosquito repellent, monitor platelet count",
      hi: "आराम करें, पानी पिएं, एस्पिरिन से बचें, मच्छर भगाने वाली दवा का उपयोग करें, प्लेटलेट गिनती पर नज़र रखें",
      or: "ଆରାମ କରନ୍ତୁ, ପାଣି ପିଅନ୍ତୁ, ଆସ୍ପିରିନ ଏଡାନ୍ତୁ, ମଶା ନିରୋଧକ ବ୍ୟବହାର କରନ୍ତୁ, ପ୍ଲେଟଲେଟ ଯାଞ୍ଚ କରନ୍ତୁ",
      ta: "ஓய்வு எடுக்கவும், நீர் அருந்தவும், ஆஸ்பிரின் தவிர்க்கவும், கொசு விரட்டி பயன்படுத்தவும், பிளேட்லெட் எண்ணிக்கையை கண்காணிக்கவும்",
      te: "విశ్రాంతి తీసుకోండి, నీరు త్రాగండి, ఆస్పిరిన్ నివారించండి, దోమల నివారిణి ఉపయోగించండి, ప్లేట్‌లెట్ కౌంట్ పరిశీలించండి",
    },
    doctor: {
      en: "Visit a doctor immediately - dengue can be serious",
      hi: "तुरंत डॉक्टर से मिलें - डेंगू गंभीर हो सकता है",
      or: "ତୁରନ୍ତ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ - ଡେଙ୍ଗୁ ଗମ୍ଭୀର ହୋଇପାରେ",
      ta: "உடனடியாக மருத்துவரை சந்திக்கவும் - டெங்கு கடுமையானதாக இருக்கலாம்",
      te: "వెంటనే వైద్యుడిని సందర్శించండి - డెంగ్యూ తీవ్రంగా ఉండవచ్చు",
    },
  },
  malaria: {
    severe: true,
    names: { en: "Malaria", hi: "मलेरिया", or: "ମାଲେରିଆ", ta: "மலேரியா", te: "మలేరియా" },
    matchWords: ["malaria", "मलेरिया", "ମାଲେରିଆ", "மலேரியா", "maleriya", "మలేరియా"],
    symptoms: {
      en: "Fever, chills, sweating, headache, nausea, vomiting",
      hi: "बुखार, ठंड लगना, पसीना, सिरदर्द, मतली, उल्टी",
      or: "ଜ୍ବର, ଥଣ୍ଡା ଲାଗିବା, ଝାଳ, ମୁଣ୍ଡବିନ୍ଧା, ବାନ୍ତି ଭାବ, ବାନ୍ତି",
      ta: "காய்ச்சல், குளிர், வியர்வை, தலைவலி, குமட்டல், வாந்தி",
      te: "జ్వరం, చలి, చెమట, తలనొప్పి, వాంతులు అనిపించడం, వాంతులు",
    },
    precautions: {
      en: "Use mosquito nets, take prescribed antimalarial drugs, stay hydrated",
      hi: "मच्छरदानी का उपयोग करें, निर्धारित मलेरिया रोधी दवा लें, हाइड्रेटेड रहें",
      or: "ମଶା ଜାଲ ବ୍ୟବହାର କରନ୍ତୁ, ନିର୍ଦ୍ଦିଷ୍ଟ ମାଲେରିଆ ବିରୋଧୀ ଔଷଧ ଖାଆନ୍ତୁ, ପାଣି ପିଅନ୍ତୁ",
      ta: "கொசு வலையை பயன்படுத்தவும், மருத்துவர் பரிந்துரைத்த மலேரியா மருந்துகளை எடுக்கவும், நீரிழப்பு இல்லாமல் இருக்கவும்",
      te: "దోమ తెరలు ఉపయోగించండి, సూచించిన మలేరియా మందులు తీసుకోండి, తగినంత నీరు త్రాగండి",
    },
    doctor: {
      en: "Consult a doctor immediately for blood test and treatment",
      hi: "रक्त परीक्षण और उपचार के लिए तुरंत डॉक्टर से सलाह लें",
      or: "ରକ୍ତ ପରୀକ୍ଷା ଏବଂ ଚିକିତ୍ସା ପାଇଁ ତୁରନ୍ତ ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ",
      ta: "இரத்த பரிசோதனை மற்றும் சிகிச்சைக்காக உடனடியாக மருத்துவரை அணுகவும்",
      te: "రక్త పరీక్ష మరియు చికిత్స కోసం వెంటనే వైద్యుడిని సంప్రదించండి",
    },
  },
  diabetes: {
    severe: false,
    names: { en: "Diabetes", hi: "मधुमेह", or: "ମଧୁମେହ", ta: "சர்க்கரை நோய்", te: "మధుమేహం" },
    matchWords: ["diabetes", "मधुमेह", "ମଧୁମେହ", "சர்க்கரை நோய்", "சர்க்கரை", "sarkkarai", "మధుమేహం"],
    symptoms: {
      en: "Frequent urination, excessive thirst, fatigue, blurred vision, slow healing wounds",
      hi: "बार-बार पेशाब आना, अत्यधिक प्यास, थकान, धुंधली दृष्टि, घावों का धीरे भरना",
      or: "ବାରମ୍ବାର ପରିସ୍ରା, ଅଧିକ ତୃଷା, ଥକାପଣ, ଅସ୍ପଷ୍ଟ ଦୃଷ୍ଟି, ଘା ଧୀରେ ଭଲ ହେବା",
      ta: "அடிக்கடி சிறுநீர் கழித்தல், அதிக தாகம், சோர்வு, மங்கலான பார்வை, புண்கள் மெதுவாக குணமாதல்",
      te: "తరచుగా మూత్రవిసర్జన, అధిక దాహం, అలసట, మసక దృష్టి, గాయాలు నెమ్మదిగా నయం కావడం",
    },
    precautions: {
      en: "Control diet, exercise regularly, monitor blood sugar, take prescribed medication",
      hi: "आहार नियंत्रित करें, नियमित व्यायाम करें, ब्लड शुगर पर नज़र रखें, निर्धारित दवा लें",
      or: "ଖାଦ୍ୟ ନିୟନ୍ତ୍ରଣ କରନ୍ତୁ, ନିୟମିତ ବ୍ୟାୟାମ କରନ୍ତୁ, ରକ୍ତ ସୁଗାର ଯାଞ୍ଚ କରନ୍ତୁ, ନିର୍ଦ୍ଦିଷ୍ଟ ଔଷଧ ଖାଆନ୍ତୁ",
      ta: "உணவை கட்டுப்படுத்தவும், தொடர்ந்து உடற்பயிற்சி செய்யவும், சர்க்கரை அளவை கண்காணிக்கவும், மருத்துவர் பரிந்துரைத்த மருந்துகளை எடுக்கவும்",
      te: "ఆహారం నియంత్రించండి, క్రమం తప్పకుండా వ్యాయామం చేయండి, రక్తంలో చక్కెరను పరిశీలించండి, సూచించిన మందులు తీసుకోండి",
    },
    doctor: {
      en: "Regular checkups with an endocrinologist are recommended",
      hi: "एंडोक्राइनोलॉजिस्ट के साथ नियमित जांच की सलाह दी जाती है",
      or: "ଏକ ଏଣ୍ଡୋକ୍ରିନୋଲୋଜିଷ୍ଟ ସହ ନିୟମିତ ଯାଞ୍ଚ ସୁପାରିଶ କରାଯାଏ",
      ta: "எண்டோகிரைனாலஜிஸ்டுடன் தொடர்ந்து பரிசோதனை செய்ய பரிந்துரைக்கப்படுகிறது",
      te: "ఎండోక్రైనాలజిస్ట్‌తో క్రమం తప్పకుండా చెకప్‌లు సిఫార్సు చేయబడ్డాయి",
    },
  },
  cold: {
    severe: false,
    names: { en: "Cold", hi: "सर्दी", or: "ଥଣ୍ଡା", ta: "சளி", te: "జలుబు" },
    matchWords: ["cold", "सर्दी", "ଥଣ୍ଡା", "சளி", "சளிக்காய்ச்சல்", "జలుబు"],
    symptoms: {
      en: "Runny nose, sore throat, cough, sneezing, mild fever",
      hi: "बहती नाक, गले में खराश, खांसी, छींक, हल्का बुखार",
      or: "ନାକରୁ ପାଣି ବହିବା, ବେକ ଯନ୍ତ୍ରଣା, କଫ, ଛିଣ୍ଡାକା, ମାମୁଲି ଜ୍ବର",
      ta: "மூக்கு ஒழுகுதல், தொண்டை வலி, இருமல், தும்மல், லேசான காய்ச்சல்",
      te: "ముక్కు కారడం, గొంతు నొప్పి, దగ్గు, తుమ్ములు, తేలికపాటి జ్వరం",
    },
    precautions: {
      en: "Rest, drink warm fluids, steam inhalation, avoid cold food",
      hi: "आराम करें, गरम पानी पिएं, भाप लें, ठंडी चीजों से बचें",
      or: "ଆରାମ କରନ୍ତୁ, ଗରମ ପାଣୀ ପିଅନ୍ତୁ, ବାଷ୍ପ ନିଅନ୍ତୁ, ଥଣ୍ଡା ଖାଦ୍ୟ ଏଡାନ୍ତୁ",
      ta: "ஓய்வு எடுக்கவும், சூடான நீர் அருந்தவும், நீராவி எடுக்கவும், குளிர்ந்த உணவை தவிர்க்கவும்",
      te: "విశ్రాంతి తీసుకోండి, వేడి నీరు త్రాగండి, ఆవిరి పీల్చండి, చల్లని ఆహారాన్ని నివారించండి",
    },
    doctor: {
      en: "Usually resolves in a week; see a doctor if symptoms worsen",
      hi: "सामान्यतः एक सप्ताह में ठीक हो जाता है; लक्षण बढ़ें तो डॉक्टर से मिलें",
      or: "ସାଧାରଣତଃ ଏକ ସପ୍ତାହରେ ଭଲ ହୋଇଯାଏ; ଲକ୍ଷଣ ବଢିଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ",
      ta: "பொதுவாக ஒரு வாரத்தில் குணமாகும்; அறிகுறிகள் அதிகரித்தால் மருத்துவரை சந்திக்கவும்",
      te: "సాధారణంగా ఒక వారంలో తగ్గుతుంది; లక్షణాలు తీవ్రమైతే వైద్యుడిని సంప్రదించండి",
    },
  },
  typhoid: {
    severe: true,
    names: { en: "Typhoid", hi: "टाइफाइड", or: "ଟାଇଫଏଡ", ta: "டைபாய்டு", te: "టైఫాయిడ్" },
    matchWords: ["typhoid", "टाइफाइड", "ଟାଇଫଏଡ", "டைபாய்டு", "tybhaaytu", "టైఫాయిడ్"],
    symptoms: {
      en: "Prolonged fever, weakness, stomach pain, headache, loss of appetite",
      hi: "लंबे समय तक बुखार, कमजोरी, पेट दर्द, सिरदर्द, भूख न लगना",
      or: "ଲମ୍ବା ଜ୍ବର, ଦୁର୍ବଳତା, ପେଟ ଯନ୍ତ୍ରଣା, ମୁଣ୍ଡବିନ୍ଧା, ଭୋକ ନ ଲାଗିବା",
      ta: "நீடித்த காய்ச்சல், பலவீனம், வயிற்று வலி, தலைவலி, பசியின்மை",
      te: "ఎక్కువ కాలం జ్వరం, బలహీనత, కడుపు నొప్పి, తలనొప్పి, ఆకలి లేకపోవడం",
    },
    precautions: {
      en: "Drink clean/boiled water, maintain hygiene, complete antibiotic course",
      hi: "स्वच्छ/उबला पानी पिएं, स्वच्छता बनाए रखें, एंटीबायोटिक का पूरा कोर्स करें",
      or: "ସ୍ୱଚ୍ଛ/ସିଝା ପାଣି ପିଅନ୍ତୁ, ସ୍ୱଚ୍ଛତା ବଜାୟ ରଖନ୍ତୁ, ଆଣ୍ଟିବାୟୋଟିକ କୋର୍ସ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ",
      ta: "சுத்தமான/கொதிக்க வைத்த நீரை அருந்தவும், சுகாதாரத்தை பராமரிக்கவும், ஆண்டிபயாடிக் கோர்ஸை முழுமையாக எடுக்கவும்",
      te: "శుభ్రమైన/మరిగించిన నీరు త్రాగండి, పరిశుభ్రత పాటించండి, యాంటీబయాటిక్ కోర్సు పూర్తి చేయండి",
    },
    doctor: {
      en: "Consult a doctor immediately for blood test and antibiotics",
      hi: "रक्त परीक्षण और एंटीबायोटिक के लिए तुरंत डॉक्टर से सलाह लें",
      or: "ରକ୍ତ ପରୀକ୍ଷା ଏବଂ ଆଣ୍ଟିବାୟୋଟିକ ପାଇଁ ତୁରନ୍ତ ଡାକ୍ତରଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ",
      ta: "இரத்த பரிசோதனை மற்றும் ஆண்டிபயாடிக்குகளுக்காக உடனடியாக மருத்துவரை அணுகவும்",
      te: "రక్త పరీక్ష మరియు యాంటీబయాటిక్స్ కోసం వెంటనే వైద్యుడిని సంప్రదించండి",
    },
  },
  cholera: {
    severe: true,
    names: { en: "Cholera", hi: "हैजा", or: "ହଏଜା", ta: "கொலரா", te: "కలరా" },
    matchWords: ["cholera", "हैजा", "ହଏଜା", "கொலரா", "kolera", "కలరా"],
    symptoms: {
      en: "Severe watery diarrhea, vomiting, dehydration, muscle cramps",
      hi: "गंभीर पानी जैसा दस्त, उल्टी, निर्जलीकरण, मांसपेशियों में ऐंठन",
      or: "ଗମ୍ଭୀର ପାଣିଆ ବାନ୍ତି, ବାନ୍ତି, ଜଳଅଭାବ, ମାଂସପେଶୀ ଖିଚ",
      ta: "கடுமையான நீர் வயிற்றுப்போக்கு, வாந்தி, நீரிழப்பு, தசை பிடிப்பு",
      te: "తీవ్రమైన నీళ్ళ విరేచనాలు, వాంతులు, నిర్జలీకరణ, కండరాల తిమ్మిరి",
    },
    precautions: {
      en: "Drink ORS solution, maintain hygiene, drink clean water",
      hi: "ओआरएस घोल पिएं, स्वच्छता बनाए रखें, स्वच्छ पानी पिएं",
      or: "ORS ସମାଧାନ ପିଅନ୍ତୁ, ସ୍ୱଚ୍ଛତା ବଜାୟ ରଖନ୍ତୁ, ସ୍ୱଚ୍ଛ ପାଣି ପିଅନ୍ତୁ",
      ta: "ORS கலவையை அருந்தவும், சுகாதாரத்தை பராமரிக்கவும், சுத்தமான நீரை அருந்தவும்",
      te: "ORS ద్రావణం త్రాగండి, పరిశుభ్రత పాటించండి, శుభ్రమైన నీరు త్రాగండి",
    },
    doctor: {
      en: "Seek immediate medical attention - dehydration can be life-threatening",
      hi: "तुरंत चिकित्सा सहायता लें - निर्जलीकरण जीवन के लिए खतरनाक हो सकता है",
      or: "ତୁରନ୍ତ ଡାକ୍ତରୀ ସାହାଯ୍ୟ ନିଅନ୍ତୁ - ଜଳଅଭାବ ଜୀବନ ପାଇଁ ବିପଦଜନକ ହୋଇପାରେ",
      ta: "உடனடியாக மருத்துவ உதவி பெறவும் - நீரிழப்பு உயிருக்கு ஆபத்தானது",
      te: "వెంటనే వైద్య సహాయం పొందండి - నిర్జలీకరణ ప్రాణాంతకం కావచ్చు",
    },
  },
  tuberculosis: {
    severe: true,
    names: { en: "Tuberculosis", hi: "तपेदिक", or: "ଯକ୍ଷ୍ମା", ta: "காசநோய்", te: "క్షయ" },
    matchWords: ["tuberculosis", "tb", "तपेदिक", "ଯକ୍ଷ୍ମା", "காசநோய்", "kaasanoi", "క్షయ"],
    symptoms: {
      en: "Persistent cough (3+ weeks), chest pain, coughing blood, weight loss, night sweats",
      hi: "लगातार खांसी (3+ सप्ताह), सीने में दर्द, खून आना, वजन घटना, रात में पसीना",
      or: "ଲାଗି ରହିଥିବା କଫ (୩+ ସପ୍ତାହ), ଛାତି ଯନ୍ତ୍ରଣା, ରକ୍ତ କଫ, ଓଜନ ହ୍ରାସ, ରାତି ଝାଳ",
      ta: "தொடர்ந்த இருமல் (3+ வாரங்கள்), மார்பு வலி, இருமலில் இரத்தம், எடை இழப்பு, இரவு வியர்வை",
      te: "నిరంతర దగ్గు (3+ వారాలు), ఛాతీ నొప్పి, దగ్గులో రక్తం, బరువు తగ్గడం, రాత్రి చెమటలు",
    },
    precautions: {
      en: "Complete full course of medication, cover mouth while coughing, good ventilation",
      hi: "दवा का पूरा कोर्स करें, खांसते समय मुंह ढकें, अच्छा वेंटिलेशन रखें",
      or: "ଔଷଧର ସମ୍ପୂର୍ଣ୍ଣ କୋର୍ସ କରନ୍ତୁ, କଫ ସମୟରେ ମୁହଁ ଢାଙ୍କନ୍ତୁ, ଭଲ ବାୟୁ ସଞ୍ଚାଳନ ରଖନ୍ତୁ",
      ta: "மருந்தின் முழு கோர்ஸையும் முடிக்கவும், இருமலின் போது வாயை மூடவும், நல்ல காற்றோட்டம் வைக்கவும்",
      te: "మందుల పూర్తి కోర్సు తీసుకోండి, దగ్గు వచ్చినప్పుడు నోరు కప్పుకోండి, మంచి గాలి తిరుగుదల ఉంచండి",
    },
    doctor: {
      en: "Consult a pulmonologist immediately; TB requires long-term treatment",
      hi: "तुरंत पल्मोनोलॉजिस्ट से सलाह लें; टीबी के लिए लंबे समय तक उपचार आवश्यक है",
      or: "ତୁରନ୍ତ ପଲ୍ମୋନୋଲୋଜିଷ୍ଟଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ; TB ପାଇଁ ଲମ୍ବା ସମୟ ଚିକିତ୍ସା ଆବଶ୍ୟକ",
      ta: "உடனடியாக நுரையீரல் மருத்துவரை அணுகவும்; காசநோய்க்கு நீண்ட கால சிகிச்சை தேவை",
      te: "వెంటనే పల్మనాలజిస్ట్‌ను సంప్రదించండి; TBకి దీర్ఘకాలిక చికిత్స అవసరం",
    },
  },
  asthma: {
    severe: false,
    names: { en: "Asthma", hi: "अस्थमा", or: "ଆଜମା", ta: "ஆஸ்துமா", te: "ఆస్తమా" },
    matchWords: ["asthma", "अस्थमा", "ଆଜମା", "ஆஸ்துமா", "aasthumaa", "ఆస్తమా"],
    symptoms: {
      en: "Shortness of breath, wheezing, chest tightness, coughing",
      hi: "सांस लेने में कठिनाई, घरघराहट, सीने में जकड़न, खांसी",
      or: "ଶ୍ୱାସକ୍ରିୟାରେ ସମସ୍ୟା, ଶୁଁ ଶୁଁ ଶବ୍ଦ, ଛାତି ଚାପ, କଫ",
      ta: "மூச்சு திணறல், சீறும் சத்தம், மார்பு இறுக்கம், இருமல்",
      te: "శ్వాస తీసుకోవడంలో కష్టం, గురక శబ్దం, ఛాతీ బిగుసుకోవడం, దగ్గు",
    },
    precautions: {
      en: "Avoid triggers/allergens, use prescribed inhaler, avoid smoking",
      hi: "ट्रिगर/एलर्जी से बचें, निर्धारित इन्हेलर का उपयोग करें, धूम्रपान से बचें",
      or: "ଟ୍ରିଗର/ଆଲର୍ଜି ଏଡାନ୍ତୁ, ନିର୍ଦ୍ଦିଷ୍ଟ ଇନ୍‌ହେଲର ବ୍ୟବହାର କରନ୍ତୁ, ଧୂମପାନ ଏଡାନ୍ତୁ",
      ta: "தூண்டுதல்/அலர்ஜிகளை தவிர்க்கவும், பரிந்துரைக்கப்பட்ட இன்ஹேலரை பயன்படுத்தவும், புகைபிடித்தலை தவிர்க்கவும்",
      te: "ట్రిగ్గర్స్/అలర్జీలను నివారించండి, సూచించిన ఇన్హేలర్ ఉపయోగించండి, ధూమపానం మానుకోండి",
    },
    doctor: {
      en: "Regular checkups with a pulmonologist; seek emergency care if breathing is very difficult",
      hi: "पल्मोनोलॉजिस्ट से नियमित जांच कराएं; सांस लेने में बहुत कठिनाई हो तो आपातकालीन सहायता लें",
      or: "ପଲ୍ମୋନୋଲୋଜିଷ୍ଟ ସହ ନିୟମିତ ଯାଞ୍ଚ କରନ୍ତୁ; ଶ୍ୱାସ ବହୁତ କଷ୍ଟ ହେଲେ ଜରୁରୀ ସାହାଯ୍ୟ ନିଅନ୍ତୁ",
      ta: "நுரையீரல் மருத்துவருடன் தொடர்ந்து பரிசோதனை செய்யவும்; சுவாசிப்பது மிகவும் கடினமாக இருந்தால் அவசர சிகிச்சை பெறவும்",
      te: "పల్మనాలజిస్ట్‌తో క్రమం తప్పకుండా చెకప్‌లు చేయించుకోండి; శ్వాస తీసుకోవడం చాలా కష్టంగా ఉంటే అత్యవసర సంరక్షణ పొందండి",
    },
  },
  hypertension: {
    severe: false,
    names: { en: "Hypertension", hi: "उच्च रक्तचाप", or: "ଉଚ୍ଚ ରକ୍ତଚାପ", ta: "உயர் இரத்த அழுத்தம்", te: "అధిక రక్తపోటు" },
    matchWords: ["hypertension", "bp", "उच्च रक्तचाप", "ଉଚ୍ଚ ରକ୍ତଚାପ", "உயர் இரத்த அழுத்தம்", "அதிக ரத்த அழுத்தம்", "అధిక రక్తపోటు"],
    symptoms: {
      en: "Headache, dizziness, blurred vision, shortness of breath (often no symptoms)",
      hi: "सिरदर्द, चक्कर आना, धुंधली दृष्टि, सांस लेने में कठिनाई (अक्सर लक्षण नहीं होते)",
      or: "ମୁଣ୍ଡବିନ୍ଧା, ମୁଣ୍ଡ ବୁଲାଇବା, ଅସ୍ପଷ୍ଟ ଦୃଷ୍ଟି, ଶ୍ୱାସକ୍ରିୟାରେ ସମସ୍ୟା (ସାଧାରଣତଃ ଲକ୍ଷଣ ନ ଥାଏ)",
      ta: "தலைவலி, தலைச்சுற்றல், மங்கலான பார்வை, மூச்சு திணறல் (பெரும்பாலும் அறிகுறிகள் இல்லை)",
      te: "తలనొప్పి, తల తిరగడం, మసక దృష్టి, శ్వాస తీసుకోవడంలో కష్టం (సాధారణంగా లక్షణాలు ఉండవు)",
    },
    precautions: {
      en: "Reduce salt intake, exercise regularly, manage stress, monitor blood pressure",
      hi: "नमक का सेवन कम करें, नियमित व्यायाम करें, तनाव कम करें, रक्तचाप पर नज़र रखें",
      or: "ଲୁଣ ଖାଇବା କମ କରନ୍ତୁ, ନିୟମିତ ବ୍ୟାୟାମ କରନ୍ତୁ, ଚାପ ପରିଚାଳନା କରନ୍ତୁ, ରକ୍ତଚାପ ଯାଞ୍ଚ କରନ୍ତୁ",
      ta: "உப்பு உட்கொள்ளலை குறைக்கவும், தொடர்ந்து உடற்பயிற்சி செய்யவும், மன அழுத்தத்தை நிர்வகிக்கவும், இரத்த அழுத்தத்தை கண்காணிக்கவும்",
      te: "ఉప్పు తీసుకోవడం తగ్గించండి, క్రమం తప్పకుండా వ్యాయామం చేయండి, ఒత్తిడిని నిర్వహించండి, రక్తపోటును పరిశీలించండి",
    },
    doctor: {
      en: "Regular checkups with a cardiologist or physician",
      hi: "हृदय रोग विशेषज्ञ या चिकित्सक से नियमित जांच कराएं",
      or: "ହୃଦରୋଗ ବିଶେଷଜ୍ଞ ବା ଡାକ୍ତରଙ୍କ ସହ ନିୟମିତ ଯାଞ୍ଚ କରନ୍ତୁ",
      ta: "இதயவியல் நிபுணர் அல்லது மருத்துவருடன் தொடர்ந்து பரிசோதனை செய்யவும்",
      te: "కార్డియాలజిస్ట్ లేదా వైద్యుడితో క్రమం తప్పకుండా చెకప్‌లు చేయించుకోండి",
    },
  },
};

export default function Chatbot({ user, onBack }) {
  const [lang, setLang] = useState("en");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSymptomCheck, setShowSymptomCheck] = useState(false);
  const [showBMI, setShowBMI] = useState(false);
  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const t = UI_TEXT[lang];

  useEffect(() => {
    setMessages([{ sender: "bot", text: `${t.greeting} ${user?.name ? "Hi " + user.name + "!" : ""}` }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    return () => recognition.abort();
  }, []);

  const startListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      alert("Voice input is not supported in this browser. Please use Google Chrome.");
      return;
    }
    const currentLangObj = LANGUAGES.find((l) => l.code === lang);
    recognition.lang = currentLangObj ? currentLangObj.speechCode : "en-IN";
    try {
      setIsListening(true);
      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  };

  const findNearbyHospital = () => {
    if (!navigator.geolocation) {
      window.open("https://www.google.com/maps/search/hospital+near+me", "_blank");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        window.open(
          `https://www.google.com/maps/search/hospital/@${latitude},${longitude},14z`,
          "_blank"
        );
      },
      () => {
        window.open("https://www.google.com/maps/search/hospital+near+me", "_blank");
      }
    );
  };

  const findDiseaseKey = (text) => {
    const lower = text.toLowerCase();
    return Object.keys(DISEASES).find((key) =>
      DISEASES[key].matchWords.some((w) => lower.includes(w.toLowerCase()))
    );
  };

  const handleSend = (rawText) => {
    const text = (rawText !== undefined ? rawText : input).trim();
    if (!text) return;

    const userMsg = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const matchKey = findDiseaseKey(text);

      if (matchKey) {
        const d = DISEASES[matchKey];
        const diseaseName = d.names[lang] || d.names.en;
        const reply = `🦠 ${diseaseName}\n\n${t.symptomsLabel}: ${d.symptoms[lang] || d.symptoms.en}\n\n${t.precautionsLabel}: ${d.precautions[lang] || d.precautions.en}\n\n${t.doctorLabel}: ${d.doctor[lang] || d.doctor.en}`;
        const botMsgs = [{ sender: "bot", text: reply }];

        if (d.severe) {
          botMsgs.push({ sender: "bot", text: t.severeWarning, severe: true });
        }
        setMessages((prev) => [...prev, ...botMsgs]);
      } else {
        setMessages((prev) => [...prev, { sender: "bot", text: t.notFound }]);
      }
      setIsTyping(false);
    }, 700);
  };

  const showDiseaseList = () => {
    const list = Object.keys(DISEASES)
      .map((key) => DISEASES[key].names[lang] || DISEASES[key].names.en)
      .join(", ");
    setMessages((prev) => [...prev, { sender: "bot", text: `📋 ${t.availableDiseases}: ${list}` }]);
  };

  const clearChat = () => {
    setMessages([{ sender: "bot", text: t.greeting }]);
  };

  const calculateBMI = () => {
    const h = parseFloat(bmiHeight) / 100;
    const w = parseFloat(bmiWeight);
    if (!h || !w) return;
    const bmi = (w / (h * h)).toFixed(1);
    let category = "Normal";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else if (bmi >= 30) category = "Obese";
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: `📊 Your BMI is ${bmi} (${category})` },
    ]);
    setShowBMI(false);
    setBmiHeight("");
    setBmiWeight("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={{ fontSize: 24 }}>🤖</span>
          <h2 style={styles.headerTitle}>{t.title}</h2>
          <button 
  onClick={onBack}
  style={{
    background:'none',
    border:'1px solid white',
    color:'white',
    padding:'5px 12px',
    borderRadius:'8px',
    cursor:'pointer',
    marginRight:'10px'
  }}
>
  ← Back
</button>
        </div>
        <div style={styles.langWrapper}>
          <button style={styles.langButton} onClick={() => setShowLangMenu(!showLangMenu)}>
            {LANGUAGES.find((l) => l.code === lang)?.flag} {LANGUAGES.find((l) => l.code === lang)?.label} ▼
          </button>
          {showLangMenu && (
            <div style={styles.langMenu}>
              {LANGUAGES.map((l) => (
                <div
                  key={l.code}
                  style={styles.langOption}
                  onClick={() => {
                    setLang(l.code);
                    setShowLangMenu(false);
                  }}
                >
                  {l.flag} {l.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={styles.toolbar}>
        <button style={{ ...styles.toolButton, background: "#2b2b2b" }} onClick={showDiseaseList}>
          📋 {t.diseaseList}
        </button>
        <button style={{ ...styles.toolButton, background: "#d9362e" }} onClick={clearChat}>
          🗑️ {t.clearChat}
        </button>
        <button
          style={{ ...styles.toolButton, background: "#1f7a3d" }}
          onClick={() => setShowSymptomCheck(true)}
        >
          🩺 {t.symptomCheck}
        </button>
        <button style={{ ...styles.toolButton, background: "#2b3fad" }} onClick={() => setShowBMI(true)}>
          📐 {t.bmiCalc}
        </button>
      </div>

      <div style={styles.chatArea}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.bubble,
              ...(m.sender === "user" ? styles.userBubble : styles.botBubble),
              ...(m.severe ? styles.severeBubble : {}),
            }}
          >
            {m.text}
            {m.severe && (
              <div>
                <button style={styles.hospitalButton} onClick={findNearbyHospital}>
                  🏥 {t.findHospital}
                </button>
              </div>
            )}
          </div>
        ))}
        {isTyping && <div style={{ ...styles.bubble, ...styles.botBubble }}>...</div>}
        <div ref={chatEndRef} />
      </div>

      {showSymptomCheck && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>🩺 {t.symptomCheck}</h3>
            <p style={{ fontSize: 14, color: "#555" }}>
              Type your symptoms in the chat (e.g. "fever and headache") and HealthBot will try to match a condition.
            </p>
            <button style={styles.modalClose} onClick={() => setShowSymptomCheck(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {showBMI && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>📐 {t.bmiCalc}</h3>
            <input
              style={styles.modalInput}
              type="number"
              placeholder="Height (cm)"
              value={bmiHeight}
              onChange={(e) => setBmiHeight(e.target.value)}
            />
            <input
              style={styles.modalInput}
              type="number"
              placeholder="Weight (kg)"
              value={bmiWeight}
              onChange={(e) => setBmiWeight(e.target.value)}
            />
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button style={styles.modalSubmit} onClick={calculateBMI}>
                Calculate
              </button>
              <button style={styles.modalClose} onClick={() => setShowBMI(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.inputBar}>
        <input
          style={styles.textInput}
          placeholder={isListening ? t.listening : t.placeholder}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button style={styles.sendButton} onClick={() => handleSend()}>
          {t.send}
        </button>
        <button
          style={{
            ...styles.micButton,
            background: isListening ? "#d9362e" : "#e23e6b",
          }}
          onClick={startListening}
          title="Voice input"
        >
          🎤
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    fontFamily: "Segoe UI, Arial, sans-serif",
    background: "#f4f6fb",
  },
  header: {
    background: "linear-gradient(90deg, #2196f3, #21cbf3)",
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 10 },
  headerTitle: { color: "#fff", margin: 0, fontSize: 22 },
  langWrapper: { position: "relative" },
  langButton: {
    background: "#fff",
    border: "none",
    borderRadius: 20,
    padding: "8px 16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  langMenu: {
    position: "absolute",
    top: 40,
    right: 0,
    background: "#fff",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    overflow: "hidden",
    zIndex: 10,
    minWidth: 140,
  },
  langOption: {
    padding: "10px 16px",
    cursor: "pointer",
    fontSize: 14,
  },
  toolbar: {
    display: "flex",
    gap: 10,
    padding: "14px 24px",
    flexWrap: "wrap",
  },
  toolButton: {
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 16px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 14,
  },
  chatArea: {
    flex: 1,
    overflowY: "auto",
    padding: "10px 24px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  bubble: {
    maxWidth: "70%",
    padding: "12px 16px",
    borderRadius: 12,
    whiteSpace: "pre-wrap",
    fontSize: 14,
    lineHeight: 1.5,
  },
  botBubble: { background: "#fff", alignSelf: "flex-start", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" },
  userBubble: { background: "#2196f3", color: "#fff", alignSelf: "flex-end" },
  severeBubble: { background: "#fdecea", border: "1px solid #d9362e", color: "#9c1c14" },
  hospitalButton: {
    marginTop: 8,
    background: "#d9362e",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "8px 14px",
    cursor: "pointer",
    fontWeight: 600,
  },
  inputBar: {
    display: "flex",
    gap: 10,
    padding: "16px 24px",
    background: "#fff",
    borderTop: "1px solid #eee",
  },
  textInput: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: 20,
    border: "1px solid #ddd",
    fontSize: 14,
    outline: "none",
  },
  sendButton: {
    background: "#2196f3",
    color: "#fff",
    border: "none",
    borderRadius: 20,
    padding: "0 24px",
    cursor: "pointer",
    fontWeight: 600,
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: "none",
    color: "#fff",
    fontSize: 18,
    cursor: "pointer",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },
  modal: {
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    width: 320,
  },
  modalInput: {
    width: "100%",
    padding: 10,
    margin: "8px 0",
    borderRadius: 6,
    border: "1px solid #ccc",
    boxSizing: "border-box",
  },
  modalSubmit: {
    background: "#2196f3",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "10px 16px",
    cursor: "pointer",
    flex: 1,
  },
  modalClose: {
    background: "#ddd",
    border: "none",
    borderRadius: 6,
    padding: "10px 16px",
    cursor: "pointer",
    flex: 1,
  },
};
