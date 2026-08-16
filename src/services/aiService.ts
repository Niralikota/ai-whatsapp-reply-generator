import type { GenerateReplyParams } from '../types/reply';

// Mock reply templates for different languages and tones
const replyTemplates: Record<string, Record<string, string[]>> = {
  English: {
    Professional: [
      'Hello, thank you for reaching out to us. Your order is currently being processed and will be delivered within 2-3 working days. We appreciate your patience.',
      'Dear customer, we have received your message and our team is working on it. You will receive an update shortly. Thank you for your trust.',
      'Thank you for contacting us. We understand your concern and are doing our best to resolve this at the earliest. Please allow us 24-48 hours.',
    ],
    Friendly: [
      'Hey there! Thanks for reaching out 😊 Your order is on its way and should arrive in 2-3 days. Let us know if you need anything else!',
      'Hi! So glad you got in touch 🙌 We are working on this right now and will keep you updated. You are in good hands!',
      'Hey! Got your message. Do not worry, everything is sorted. You will hear from us very soon. Thanks for being patient!',
    ],
    Casual: [
      'Hey, got your message! Your stuff is on the way, should reach you in 2-3 days. Ping us if anything comes up!',
      'Yo! We are on it. Give us a bit and we will sort this out for you. Stay cool!',
      'Hey! No worries, we have got you covered. Will update you soon!',
    ],
    Polite: [
      'Good day! We sincerely appreciate your message. Your inquiry is being handled with the utmost care and you will receive a response shortly. Thank you for your patience.',
      'Dear valued customer, we are most grateful for your message. Please be assured that your matter is being attended to with great attention. Kindly allow us some time.',
      'Thank you so much for reaching out. We hold your feedback in high regard and will make sure this is addressed promptly.',
    ],
    Short: [
      'Hi! Your order is being processed. Delivery in 2-3 days.',
      'Thanks for reaching out! We are on it. Will update you soon.',
      'Got it! Working on this now. Stay tuned.',
    ],
  },
  Hindi: {
    Professional: [
      'नमस्ते, आपका संदेश प्राप्त हो गया है। आपका ऑर्डर प्रोसेस हो रहा है और 2-3 कार्य दिवसों में डिलीवर हो जाएगा। आपके धैर्य के लिए धन्यवाद।',
      'प्रिय ग्राहक, आपकी समस्या हमारी टीम देख रही है। जल्द ही आपको अपडेट मिलेगा। हमारी सेवाओं पर विश्वास करने के लिए धन्यवाद।',
      'आपसे संपर्क करने के लिए धन्यवाद। हम आपकी परेशानी समझते हैं और जल्द से जल्द समाधान करने की कोशिश करेंगे।',
    ],
    Friendly: [
      'नमस्ते! आपका मैसेज मिल गया 😊 आपका ऑर्डर 2-3 दिनों में आ जाएगा। कुछ और चाहिए तो बताइए!',
      'हाय! हम आपकी बात पर काम कर रहे हैं 🙌 जल्द ही अपडेट देंगे। चिंता मत करिए!',
      'हेलो! सब ठीक हो जाएगा, जल्दी ही खबर देते हैं। धन्यवाद!',
    ],
    Casual: [
      'हाय! मैसेज मिल गया, सामान रास्ते में है। 2-3 दिन में पहुंच जाएगा!',
      'बिल्कुल सही जगह आए! हम देख लेते हैं, थोड़ा रुकिए।',
      'हाय! टेंशन मत लो, हम हैं ना। अपडेट देते हैं।',
    ],
    Polite: [
      'आदरणीय ग्राहक, आपका संदेश बड़े सम्मान से प्राप्त हुआ है। आपकी समस्या पर तुरंत ध्यान दिया जा रहा है। कृपया थोड़ी प्रतीक्षा करें।',
      'नमस्कार, आपकी बात हमारे लिए बहुत महत्वपूर्ण है। हम इस विषय पर काम कर रहे हैं और शीघ्र जवाब देंगे।',
      'बहुत धन्यवाद आपके संदेश के लिए। आपकी सुविधा हमारी प्राथमिकता है और हम जल्द ही समाधान प्रस्तुत करेंगे।',
    ],
    Short: [
      'नमस्ते! ऑर्डर प्रोसेस हो रहा है। 2-3 दिन में डिलीवरी।',
      'मैसेज मिला! काम हो रहा है, जल्द अपडेट मिलेगा।',
      'ठीक है! हम देख रहे हैं।',
    ],
  },
  Gujarati: {
    Professional: [
      'નમસ્તે, આપનો સંદેશ પ્રાપ્ત થઈ ગયો છે. આપનો ઓર્ડર પ્રોસેસ થઈ રહ્યો છે અને 2-3 કાર્ય દિવસોમાં ડિલિવર થઈ જશે. આભાર.',
      'પ્રિય ગ્રાહક, આપની સમસ્યા અમારી ટીમ સંભાળી રહી છે. ટૂંક સમયમાં અપડેટ મળશે. વિશ્વાસ કરવા બદલ ધન્યવાદ.',
      'આભાર. અમે આપની ચિંતા સમજીએ છીએ અને શક્ય તેટલી ઝડપથી ઉકેલ આપીશું.',
    ],
    Friendly: [
      'હેલ્લો! આપનો સંદેશ મળ્યો 😊 ઓર્ડર 2-3 દિવસમાં આવી જશે. બીજું કઈ જોઈએ?',
      'હાય! અમે કામ કરી રહ્યા છીએ 🙌 ટૂંક સમયમાં અપડેટ આવશે!',
      'હેલ્લો! ચિંતા ન કરો, બધું ઠીક થઈ જશે!',
    ],
    Casual: [
      'હાય! સંદેશ મળ્યો, સામાન રસ્તામાં છે. 2-3 દિવસમાં પહોંચી જશે!',
      'ઓ ભાઈ! અમે જોઈ લઈએ, થોડો સમય આપો।',
      'હાય! ટેન્શન ન લો, અમે છીએ ને!',
    ],
    Polite: [
      'આદરણીય ગ્રાહક, આપનો સંદેશ ખૂબ સન્માન સાથે પ્રાપ્ત થઈ ગયો. આપની સમસ્યા પર તાત્કાલિક ધ્યાન આપવામાં આવી રહ્યું છે.',
      'નમસ્કાર, આપની વાત અમારા માટે ઘણી અગત્યની છે. ટૂંક સમયમાં ઉકેલ આવશે.',
      'ખૂબ ધન્યવાદ. આપની સુવિધા અમારી પ્રાથમિકતા છે.',
    ],
    Short: [
      'નમસ્તે! ઓર્ડર પ્રોસેસ થઈ રહ્યો છે. 2-3 દિવસ.',
      'સંદેશ મળ્યો! ટૂંક સમયમાં અપડેટ.',
      'ઠીક છે! અમે જોઈ રહ્યા છીએ.',
    ],
  },
  Hinglish: {
    Professional: [
      'Hello sir, aapka message mil gaya hai. Aapka order successfully process ho gaya hai aur 2-3 working days mein delivery ho jayegi. Aapke patience ke liye shukriya.',
      'Namaskar, aapki problem hamare team ko assign kar di gayi hai. Jald hi aapko update milega. Humpe trust karne ke liye dhanyawad.',
      'Thank you aapke message ke liye. Hum aapki problem samajhte hain aur jald se jald solution dene ki koshish karenge.',
    ],
    Friendly: [
      'Hey! Aapka message mil gaya 😊 Aapka order 2-3 din mein aa jayega. Kuch aur chahiye toh batao!',
      'Hi! Hum aapki baat pe kaam kar rahe hain 🙌 Jaldi update denge. Chinta mat karo!',
      'Hello! Sab theek ho jayega, jaldi khabar dete hain. Thanks!',
    ],
    Casual: [
      'Hey bhai! Message mil gaya, saman raaste mein hai. 2-3 din mein pahunch jayega!',
      'Arre bhai! Hum dekh lete hain, thoda ruko.',
      'Hey! Tension mat lo, hum hain na. Update dete hain.',
    ],
    Polite: [
      'Aadaraniya customer, aapka sandesh bahut sammaan ke saath prapt hua hai. Aapki samasya par turant dhyan diya ja raha hai. Thodi der wait karein.',
      'Namaskar, aapki baat hamare liye bahut zaroori hai. Hum is vishay par kaam kar rahe hain.',
      'Bahut shukriya aapke message ke liye. Aapki suvidha hamari priority hai.',
    ],
    Short: [
      'Hello sir! Order process ho raha hai. 2-3 din mein delivery.',
      'Message mila! Kaam ho raha hai, jald update milega.',
      'Theek hai! Hum dekh rahe hain.',
    ],
  },
};

function getRandomTemplate(templates: string[]): string {
  const index = Math.floor(Math.random() * templates.length);
  return templates[index];
}

function adjustLength(reply: string, length: 'Short' | 'Medium' | 'Detailed'): string {
  if (length === 'Short') {
    // Return first sentence
    const firstSentence = reply.split(/[.!?।]/)[0];
    return firstSentence.trim() + '.';
  }
  if (length === 'Detailed') {
    // Add extra context
    const extras = [
      ' If you have any further questions or concerns, please do not hesitate to reach out to us. We are always happy to help!',
      ' Our customer support team is available from 9 AM to 6 PM, Monday to Saturday. Feel free to contact us anytime.',
      ' We value your business and strive to provide the best service possible. Thank you for choosing us!',
    ];
    return reply + extras[Math.floor(Math.random() * extras.length)];
  }
  return reply;
}

// Main mock function — replace this with a real API call to POST /api/generate-reply
export async function generateReply(params: GenerateReplyParams): Promise<string> {
  const { message, language, tone, length } = params;

  // Simulate network latency
  const delay = 1500 + Math.random() * 1000;
  await new Promise((resolve) => setTimeout(resolve, delay));

  const langTemplates = replyTemplates[language] ?? replyTemplates['English'];
  const toneTemplates = langTemplates[tone] ?? langTemplates['Professional'];
  const baseReply = getRandomTemplate(toneTemplates);
  const finalReply = adjustLength(baseReply, length);

  // Acknowledge the original message context (basic simulation)
  const _ = message; // Available for future real API integration
  void _;

  return finalReply;
}
