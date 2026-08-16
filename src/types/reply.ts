export type Language = 'English' | 'Hindi' | 'Gujarati' | 'Hinglish';
export type Tone = 'Professional' | 'Friendly' | 'Casual' | 'Polite' | 'Short';
export type ReplyLength = 'Short' | 'Medium' | 'Detailed';

export interface GenerateReplyParams {
  message: string;
  language: Language;
  tone: Tone;
  length: ReplyLength;
}

export interface Reply {
  id: string;
  customerMessage: string;
  generatedReply: string;
  language: Language;
  tone: Tone;
  length: ReplyLength;
  createdAt: string;
  isSaved: boolean;
}

export interface ReplyHistoryFilter {
  search: string;
  period: 'all' | 'today' | 'week' | 'month';
}

export interface DashboardStats {
  totalReplies: number;
  thisWeek: number;
  savedReplies: number;
}
