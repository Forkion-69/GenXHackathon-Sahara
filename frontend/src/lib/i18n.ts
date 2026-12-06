export const LOCALES = ["en", "hi", "mr"] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  hi: "हिंदी",
  mr: "मराठी",
};

const en = {
  "skip": "Skip to content",
  "nav.home": "Home",
  "nav.hospitals": "Hospitals",
  "nav.journey": "First day",
  "nav.plan": "Plan",
  "nav.language": "Language",
  "nav.main": "Main navigation",
  "theme.toDark": "Switch to dark mode",
  "theme.toLight": "Switch to light mode",
  "theme.switch": "Switch colour theme",
  "brand.tagline": "A little support goes a long way.",

  "home.eyebrow": "Pune · for treatment",
  "home.title": "A little support goes a long way.",
  "home.lede":
    "Coming to Pune for treatment? Find a place to rest, a warm meal and a way to the hospital — without working everything out alone.",
  "home.chooseCta": "Find support near you",
  "home.journeyCta": "See your first day",
  "home.trustShort": "Information only. Please call ahead to confirm.",
  "home.rhythm": "Rest · Eat · Reach · Plan",
  "home.hospitalQuestion": "Which hospital are you going to?",
  "home.hospitalHelp": "Choose one. We will show what is nearby.",
  "home.selected": "Selected",
  "home.demo": "Demo",
  "home.needsTitle": "What do you need first?",
  "home.needsHelp": "Pick one thing. We will take you straight there.",
  "home.needStay": "A place to stay",
  "home.needStaySub": "Dharamshalas, rooms and hostels",
  "home.needFood": "A warm meal",
  "home.needFoodSub": "Canteens, annadan and small eateries",
  "home.needTransport": "Getting around",
  "home.needTransportSub": "Autos, buses and ambulances",
  "home.needCosts": "Help with costs",
  "home.needCostsSub": "Add up stay, food and travel",
  "home.cta": "Find support near {hospital}",
  "home.journeyTeaser": "First time here?",
  "home.journeyTeaserBody":
    "Take the first day in small steps. Rest, eat, reach the hospital, then note the costs. We will walk with you.",
  "home.journeyTeaserCta": "Open the first-day guide",

  "journey.eyebrow": "Your first day",
  "journey.title": "The first day, one step at a time.",
  "journey.lede":
    "You do not have to do everything at once. Rest first, then eat, then find the hospital. The costs can wait for a quiet minute.",
  "journey.hospitalLabel": "Support near",
  "journey.progress": "{done} of {total} steps done",
  "journey.reset": "Start again",
  "journey.step1Title": "Rest first",
  "journey.step1Body":
    "Put the bags down, drink some water and sit for a while. Look at places to stay near {hospital}.",
  "journey.step1Action": "See places to stay",
  "journey.step2Title": "Eat something warm",
  "journey.step2Body":
    "An empty stomach makes a hard day harder. Find a nearby canteen or annadan centre.",
  "journey.step2Action": "See places to eat",
  "journey.step3Title": "Reach the hospital",
  "journey.step3Body":
    "Leave a little early on the first day. Check the route and your ride before you set out.",
  "journey.step3Action": "See ways to travel",
  "journey.step4Title": "Note today's costs",
  "journey.step4Body":
    "Add up the small amounts. It makes the next few days easier to plan.",
  "journey.step4Action": "Open the cost planner",
  "journey.allDone": "That is enough for today.",
  "journey.allDoneBody":
    "What you have done is not small. The rest can wait for tomorrow.",
  "journey.noteTitle": "A gentle reminder",
  "journey.note":
    "This list is here to help your hands, not to press you. It is fine if some steps wait.",

  "footer.note":
    "Sahaara only shares information. We do not run these services, so please call or visit each place to confirm before you go.",
  "footer.made": "Made with care for families who travel for treatment.",
  "footer.source":
    "Every listing shows its source and the date it was last checked.",

  "common.demo": "Demo",
  "common.sample": "Sample",
  "common.approx": "approx.",
  "common.back": "Back",
  "common.loading": "Loading…",
  "common.tryAgain": "Try again",
  "common.errorTitle": "We could not load this",
  "common.errorBody":
    "The service may be offline. Please try again in a moment.",
  "common.allHospitals": "All hospitals",
  "common.viewDetails": "View details",
  "common.openMaps": "Open in Maps",
  "common.call": "Call",
  "common.directions": "Directions",
  "common.share": "Share",
} as const;

export type MessageKey = keyof typeof en;

const hi: Record<MessageKey, string> = {
  skip: "मुख्य जानकारी पर जाएँ",
  "nav.home": "होम",
  "nav.hospitals": "अस्पताल",
  "nav.journey": "पहला दिन",
  "nav.plan": "खर्च",
  "nav.language": "भाषा",
  "nav.main": "मुख्य नेविगेशन",
  "theme.toDark": "डार्क मोड पर जाएँ",
  "theme.toLight": "लाइट मोड पर जाएँ",
  "theme.switch": "रंग बदलें",
  "brand.tagline": "थोड़ा सहारा, बहुत बड़ी राहत।",

  "home.eyebrow": "पुणे · इलाज के लिए",
  "home.title": "थोड़ा सहारा, बहुत बड़ी राहत।",
  "home.lede":
    "इलाज के लिए पुणे आ रहे हैं? ठहरने की जगह, गरम खाना और अस्पताल तक पहुँचने का रास्ता — सब कुछ अकेले नहीं सुलझाना पड़े।",
  "home.chooseCta": "अपने पास की मदद देखें",
  "home.journeyCta": "पहला दिन देखें",
  "home.trustShort": "सिर्फ़ जानकारी। जाने से पहले फ़ोन करके पुष्टि करें।",
  "home.rhythm": "आराम · खाना · अस्पताल · हिसाब",
  "home.hospitalQuestion": "आप किस अस्पताल जा रहे हैं?",
  "home.hospitalHelp": "एक चुनें। हम आस-पास की मदद दिखाएँगे।",
  "home.selected": "चुना गया",
  "home.demo": "डेमो",
  "home.needsTitle": "सबसे पहले क्या चाहिए?",
  "home.needsHelp": "एक चीज़ चुनें। हम आपको सीधे वहीं ले चलेंगे।",
  "home.needStay": "ठहरने की जगह",
  "home.needStaySub": "धर्मशाला, कमरा या हॉस्टल",
  "home.needFood": "गरम खाना",
  "home.needFoodSub": "कैंटीन, अन्नदान या छोटे भोजनालय",
  "home.needTransport": "आना-जाना",
  "home.needTransportSub": "ऑटो, बस या एम्बुलेंस",
  "home.needCosts": "खर्च में मदद",
  "home.needCostsSub": "रहना, खाना और सफ़र जोड़ें",
  "home.cta": "{hospital} के पास मदद देखें",
  "home.journeyTeaser": "पहली बार आए हैं?",
  "home.journeyTeaserBody":
    "पहले दिन को छोटे-छोटे कदमों में करें। आराम, खाना, अस्पताल, फिर खर्च। हम साथ चलेंगे।",
  "home.journeyTeaserCta": "पहले दिन की मार्गदर्शिका खोलें",

  "journey.eyebrow": "आपका पहला दिन",
  "journey.title": "पहला दिन, एक-एक कदम।",
  "journey.lede":
    "सब कुछ एक साथ नहीं करना है। पहले आराम, फिर खाना, फिर अस्पताल। खर्च का हिसाब बाद में।",
  "journey.hospitalLabel": "इनके पास मदद",
  "journey.progress": "{total} में से {done} कदम पूरे",
  "journey.reset": "फिर से शुरू करें",
  "journey.step1Title": "पहले आराम करें",
  "journey.step1Body":
    "बैग रखें, पानी पिएँ और थोड़ी देर बैठें। {hospital} के पास ठहरने की जगहें देखें।",
  "journey.step1Action": "ठहरने की जगह देखें",
  "journey.step2Title": "कुछ गरम खाएँ",
  "journey.step2Body":
    "खाली पेट इलाज मुश्किल होता है। पास का कैंटीन या अन्नदान केंद्र देखें।",
  "journey.step2Action": "खाने की जगह देखें",
  "journey.step3Title": "अस्पताल पहुँचें",
  "journey.step3Body":
    "पहले दिन थोड़ा समय पहले निकलें। रास्ता और सवारी पहले से देख लें।",
  "journey.step3Action": "आने-जाने के विकल्प देखें",
  "journey.step4Title": "आज का खर्च लिखें",
  "journey.step4Body":
    "छोटी-छोटी रकमें जोड़ें। इससे अगले दिनों का अंदाज़ा आसान होगा।",
  "journey.step4Action": "खर्च का हिसाब खोलें",
  "journey.allDone": "आज के लिए इतना काफ़ी है।",
  "journey.allDoneBody":
    "आपने जो किया, वह कम नहीं है। बाकी कल देखेंगे।",
  "journey.noteTitle": "एक छोटी याद",
  "journey.note":
    "यह सूची आपकी मदद के लिए है, दबाव के लिए नहीं। कुछ कदम छूट जाएँ तो कोई बात नहीं।",

  "footer.note":
    "Sahaara सिर्फ़ जानकारी साझा करता है। हम ये सेवाएँ नहीं चलाते, इसलिए जाने से पहले हर जगह फ़ोन करके या मिलकर पुष्टि करें।",
  "footer.made": "इलाज के लिए दूर से आने वाले परिवारों के लिए, प्यार से।",
  "footer.source":
    "हर जानकारी के साथ उसका स्रोत और अंतिम जाँच की तारीख़ दी गई है।",

  "common.demo": "डेमो",
  "common.sample": "नमूना",
  "common.approx": "लगभग",
  "common.back": "वापस",
  "common.loading": "लोड हो रहा है…",
  "common.tryAgain": "फिर कोशिश करें",
  "common.errorTitle": "जानकारी लोड नहीं हो सकी",
  "common.errorBody": "सेवा अभी उपलब्ध नहीं है। थोड़ी देर बाद कोशिश करें।",
  "common.allHospitals": "सभी अस्पताल",
  "common.viewDetails": "विवरण देखें",
  "common.openMaps": "Maps में खोलें",
  "common.call": "फ़ोन करें",
  "common.directions": "रास्ता",
  "common.share": "साझा करें",
};

const mr: Record<MessageKey, string> = {
  skip: "मुख्य माहितीकडे जा",
  "nav.home": "होम",
  "nav.hospitals": "रुग्णालये",
  "nav.journey": "पहिला दिवस",
  "nav.plan": "खर्च",
  "nav.language": "भाषा",
  "nav.main": "मुख्य नेव्हिगेशन",
  "theme.toDark": "डार्क मोडवर जा",
  "theme.toLight": "लाइट मोडवर जा",
  "theme.switch": "रंग बदला",
  "brand.tagline": "थोडा आधार, खूप मोठा दिलासा.",

  "home.eyebrow": "पुणे · उपचारासाठी",
  "home.title": "थोडा आधार, खूप मोठा दिलासा.",
  "home.lede":
    "उपचारासाठी पुण्यात येत आहात? राहण्याची जागा, गरम जेवण आणि रुग्णालयापर्यंत पोहोचण्याचा रस्ता — सगळं एकट्याने सोडवायची गरज नाही.",
  "home.chooseCta": "तुमच्या जवळची मदत पाहा",
  "home.journeyCta": "पहिला दिवस पाहा",
  "home.trustShort": "फक्त माहिती. जाण्यापूर्वी फोन करून खात्री करा.",
  "home.rhythm": "विश्रांती · जेवण · रुग्णालय · हिशोब",
  "home.hospitalQuestion": "तुम्ही कोणत्या रुग्णालयात जात आहात?",
  "home.hospitalHelp": "एक निवडा. आम्ही जवळपासची मदत दाखवू.",
  "home.selected": "निवडले",
  "home.demo": "डेमो",
  "home.needsTitle": "सर्वात आधी काय हवं?",
  "home.needsHelp": "एक गोष्ट निवडा. आम्ही तुम्हाला थेट तिथे घेऊन जाऊ.",
  "home.needStay": "राहण्याची जागा",
  "home.needStaySub": "धर्मशाळा, खोली किंवा वसतिगृह",
  "home.needFood": "गरम जेवण",
  "home.needFoodSub": "कँटीन, अन्नदान किंवा छोटी भोजनालये",
  "home.needTransport": "येणे-जाणे",
  "home.needTransportSub": "ऑटो, बस किंवा रुग्णवाहिका",
  "home.needCosts": "खर्चात मदत",
  "home.needCostsSub": "राहणे, जेवण आणि प्रवास जोडा",
  "home.cta": "{hospital} जवळ मदत पाहा",
  "home.journeyTeaser": "पहिल्यांदा आले आहात?",
  "home.journeyTeaserBody":
    "पहिला दिवस छोट्या-छोट्या पावलांनी करू. विश्रांती, जेवण, रुग्णालय, मग खर्च. आम्ही सोबत चालू.",
  "home.journeyTeaserCta": "पहिल्या दिवसाची मार्गदर्शिका उघडा",

  "journey.eyebrow": "तुमचा पहिला दिवस",
  "journey.title": "पहिला दिवस, एक-एक पाऊल.",
  "journey.lede":
    "सगळं एकाच वेळी करायचं नाही. आधी विश्रांती, मग जेवण, मग रुग्णालय. खर्चाचा हिशोब नंतर.",
  "journey.hospitalLabel": "यांच्या जवळ मदत",
  "journey.progress": "{total} पैकी {done} पावले पूर्ण",
  "journey.reset": "पुन्हा सुरू करा",
  "journey.step1Title": "आधी विश्रांती घ्या",
  "journey.step1Body":
    "पिशव्या ठेवा, पाणी प्या आणि थोडा वेळ बसा. {hospital} जवळ राहण्याची जागा पाहा.",
  "journey.step1Action": "राहण्याची जागा पाहा",
  "journey.step2Title": "काही गरम खा",
  "journey.step2Body":
    "उपाशीपोटी उपचार कठीण होतो. जवळचं कँटीन किंवा अन्नदान केंद्र पाहा.",
  "journey.step2Action": "जेवणाची जागा पाहा",
  "journey.step3Title": "रुग्णालयात पोहोचा",
  "journey.step3Body":
    "पहिल्या दिवशी थोडं लवकर निघा. रस्ता आणि वाहन आधीच पाहून ठेवा.",
  "journey.step3Action": "येण्या-जाण्याचे पर्याय पाहा",
  "journey.step4Title": "आजचा खर्च लिहा",
  "journey.step4Body":
    "छोट्या-छोट्या रकमा जोडा. पुढच्या दिवसांचा अंदाज सोपा होईल.",
  "journey.step4Action": "खर्चाचा हिशोब उघडा",
  "journey.allDone": "आजसाठी एवढं पुरेसं आहे.",
  "journey.allDoneBody":
    "तुम्ही केलेलं कमी नाही. बाकी उद्या पाहू.",
  "journey.noteTitle": "एक छोटी आठवण",
  "journey.note":
    "ही यादी तुमच्या मदतीसाठी आहे, दबावासाठी नाही. काही पावले राहिली तरी चालेल.",

  "footer.note":
    "सहारा फक्त माहिती सामायिक करतो. ही सेवा आम्ही चालवत नाही, म्हणून जाण्यापूर्वी प्रत्येक ठिकाणी फोन करून किंवा भेटून खात्री करा.",
  "footer.made": "उपचारासाठी दूरून येणाऱ्या कुटुंबांसाठी, प्रेमाने.",
  "footer.source":
    "प्रत्येक माहितीसोबत तिचा स्रोत आणि शेवटच्या तपासणीची तारीख दिली आहे.",

  "common.demo": "डेमो",
  "common.sample": "नमुना",
  "common.approx": "अंदाजे",
  "common.back": "मागे",
  "common.loading": "लोड होत आहे…",
  "common.tryAgain": "पुन्हा प्रयत्न करा",
  "common.errorTitle": "माहिती लोड होऊ शकली नाही",
  "common.errorBody": "सेवा सध्या उपलब्ध नाही. थोड्या वेळाने प्रयत्न करा.",
  "common.allHospitals": "सर्व रुग्णालये",
  "common.viewDetails": "तपशील पाहा",
  "common.openMaps": "Maps मध्ये उघडा",
  "common.call": "फोन करा",
  "common.directions": "रस्ता",
  "common.share": "शेअर करा",
};

export const messages: Record<Locale, Record<MessageKey, string>> = {
  en,
  hi,
  mr,
};

export function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as readonly string[]).includes(value);
}

export function translate(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  let text = messages[locale][key] ?? messages.en[key] ?? key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
