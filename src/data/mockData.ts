import type { Reply, DashboardStats } from '../types/reply';
import type { AuthUser } from '../types/auth';

export const mockUser: AuthUser = {
  id: 'user-001',
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  createdAt: '2024-01-15T10:00:00Z',
};

export const mockStats: DashboardStats = {
  totalReplies: 128,
  thisWeek: 42,
  savedReplies: 18,
};

export const mockReplies: Reply[] = [
  {
    id: 'r-001',
    customerMessage: 'Product kab milega?',
    generatedReply:
      'Hello sir, aapka order successfully process ho gaya hai. Expected delivery 2-3 working days mein ho jayegi. Agar koi aur sawal ho toh zaroor batayein.',
    language: 'Hinglish',
    tone: 'Professional',
    length: 'Medium',
    createdAt: new Date().toISOString(),
    isSaved: true,
  },
  {
    id: 'r-002',
    customerMessage: 'My order has been delayed. What is the status?',
    generatedReply:
      'Dear customer, we sincerely apologize for the delay. Your order is currently in transit and will be delivered within the next 24 hours. We appreciate your patience.',
    language: 'English',
    tone: 'Professional',
    length: 'Medium',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    isSaved: false,
  },
  {
    id: 'r-003',
    customerMessage: 'Mujhe refund chahiye.',
    generatedReply:
      'Namaskar, aapka refund request prapt ho gaya hai. Hum is par kaam kar rahe hain aur 5-7 working days mein aapke account mein amount credit ho jayega.',
    language: 'Hinglish',
    tone: 'Polite',
    length: 'Medium',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    isSaved: true,
  },
  {
    id: 'r-004',
    customerMessage: 'When will my order arrive?',
    generatedReply: 'Hi! Your order is on its way and should arrive in 2-3 days. Stay tuned!',
    language: 'English',
    tone: 'Friendly',
    length: 'Short',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    isSaved: false,
  },
  {
    id: 'r-005',
    customerMessage: 'ઓર્ડર ક્યારે મળશે?',
    generatedReply:
      'નમસ્તે! આપનો ઓર્ડર 2-3 દિવસમાં ડિલિવર થઈ જશે. કોઈ પ્રશ્ન હોય તો જણાવો.',
    language: 'Gujarati',
    tone: 'Friendly',
    length: 'Short',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    isSaved: false,
  },
  {
    id: 'r-006',
    customerMessage: 'Product quality bahut kharab hai.',
    generatedReply:
      'Hello sir, aapki feedback ke liye dhanyawad. Hum aapki problem ko seriously lete hain. Kripya ek baar humse contact karein taaki hum iska uchit samadhan de sakein.',
    language: 'Hinglish',
    tone: 'Professional',
    length: 'Medium',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    isSaved: true,
  },
  {
    id: 'r-007',
    customerMessage: 'Can I change my delivery address?',
    generatedReply:
      'Hey! Of course you can change your delivery address. Please share your new address and order ID with us and we will update it right away!',
    language: 'English',
    tone: 'Friendly',
    length: 'Medium',
    createdAt: new Date(Date.now() - 432000000).toISOString(),
    isSaved: false,
  },
  {
    id: 'r-008',
    customerMessage: 'मेरा पैसा वापस करो।',
    generatedReply:
      'नमस्ते, हम आपकी समस्या समझते हैं। आपका रिफंड 5-7 कार्य दिवसों में प्रोसेस हो जाएगा। असुविधा के लिए क्षमा चाहते हैं।',
    language: 'Hindi',
    tone: 'Polite',
    length: 'Medium',
    createdAt: new Date(Date.now() - 518400000).toISOString(),
    isSaved: true,
  },
];
