import React, { useState, useCallback } from 'react';
import { Sparkles, MessageSquare, Wand2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import Textarea from '../components/Textarea';
import Select from '../components/Select';
import Button from '../components/Button';
import ReplyCard from '../components/ReplyCard';
import EmptyState from '../components/EmptyState';
import { ToastContainer } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { generateReply } from '../services/aiService';
import type { Language, Tone, ReplyLength } from '../types/reply';

const languageOptions = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'Hindi (हिंदी)' },
  { value: 'Gujarati', label: 'Gujarati (ગુજરાતી)' },
  { value: 'Hinglish', label: 'Hinglish' },
];

const toneOptions = [
  { value: 'Professional', label: 'Professional' },
  { value: 'Friendly', label: 'Friendly' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Polite', label: 'Polite' },
  { value: 'Short', label: 'Short' },
];

const lengthOptions = [
  { value: 'Short', label: 'Short' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Detailed', label: 'Detailed' },
];

const MAX_CHARS = 500;

const Generator: React.FC = () => {
  const { toasts, removeToast, success, error } = useToast();

  const [customerMessage, setCustomerMessage] = useState('');
  const [language, setLanguage] = useState<Language>('Hinglish');
  const [tone, setTone] = useState<Tone>('Professional');
  const [replyLength, setReplyLength] = useState<ReplyLength>('Medium');
  const [generatedReply, setGeneratedReply] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [messageError, setMessageError] = useState('');

  const handleGenerate = useCallback(async () => {
    if (!customerMessage.trim()) {
      setMessageError('Please paste the customer\'s message first.');
      return;
    }
    if (customerMessage.trim().length < 3) {
      setMessageError('Message is too short.');
      return;
    }
    setMessageError('');
    setIsLoading(true);
    setIsSaved(false);
    try {
      const reply = await generateReply({
        message: customerMessage,
        language,
        tone,
        length: replyLength,
      });
      setGeneratedReply(reply);
    } catch {
      error('Failed to generate reply. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [customerMessage, language, tone, replyLength, error]);

  const handleRegenerate = useCallback(async () => {
    if (!customerMessage.trim()) return;
    setIsLoading(true);
    setIsSaved(false);
    try {
      const reply = await generateReply({
        message: customerMessage,
        language,
        tone,
        length: replyLength,
      });
      setGeneratedReply(reply);
      success('Reply regenerated!');
    } catch {
      error('Failed to regenerate. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [customerMessage, language, tone, replyLength, success, error]);

  const handleSave = useCallback(() => {
    if (!generatedReply) return;
    setIsSaved(true);
    success('Reply saved to history!');
  }, [generatedReply, success]);

  const handleClear = useCallback(() => {
    setCustomerMessage('');
    setGeneratedReply('');
    setIsSaved(false);
    setMessageError('');
  }, []);

  return (
    <DashboardLayout>
      <div className="p-5 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-green-50 rounded-lg">
              <Wand2 size={20} className="text-green-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Generate Reply</h1>
          </div>
          <p className="text-gray-500 text-sm sm:text-base ml-12">
            Paste the customer's message and get an AI-generated professional reply.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT — Input Panel */}
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-gray-400" />
                  <h2 className="text-base font-semibold text-gray-900">Customer Message</h2>
                </div>
                {customerMessage && (
                  <button
                    onClick={handleClear}
                    className="text-xs text-gray-400 hover:text-red-500 transition-colors font-medium"
                  >
                    Clear
                  </button>
                )}
              </div>

              <Textarea
                placeholder="Paste customer's WhatsApp message here...

e.g. Product kab milega? Maine 3 din pehle order kiya tha."
                value={customerMessage}
                onChange={(e) => {
                  setCustomerMessage(e.target.value);
                  if (e.target.value.trim()) setMessageError('');
                }}
                error={messageError}
                showCount
                maxLength={MAX_CHARS}
                rows={6}
                className="resize-none"
              />

              {/* Controls */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Select
                  label="Language"
                  options={languageOptions}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                />
                <Select
                  label="Tone"
                  options={toneOptions}
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                />
                <Select
                  label="Reply Length"
                  options={lengthOptions}
                  value={replyLength}
                  onChange={(e) => setReplyLength(e.target.value as ReplyLength)}
                />
              </div>

              {/* Generate button */}
              <div className="mt-5">
                <Button
                  fullWidth
                  size="lg"
                  onClick={handleGenerate}
                  loading={isLoading}
                  disabled={!customerMessage.trim()}
                  leftIcon={<Sparkles size={17} />}
                >
                  {isLoading ? 'Generating...' : 'Generate Reply'}
                </Button>
              </div>
            </div>

            {/* Tips card */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-green-800 mb-2">💡 Pro Tips</h3>
              <ul className="space-y-1.5 text-xs text-green-700">
                <li>• Paste the exact customer message for better context</li>
                <li>• Choose "Hinglish" for Indian customers who mix Hindi & English</li>
                <li>• Use "Polite" tone for complaint messages</li>
                <li>• Use "Short" length for quick acknowledgment replies</li>
              </ul>
            </div>
          </div>

          {/* RIGHT — Output Panel */}
          <div className="flex flex-col gap-5">
            {/* Loading skeleton */}
            {isLoading && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Generating Reply...
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-100 rounded animate-pulse" />
                  <div className="h-4 bg-gray-100 rounded animate-pulse w-4/5" />
                  <div className="h-4 bg-gray-100 rounded animate-pulse w-3/5" />
                  <div className="h-4 bg-gray-100 rounded animate-pulse w-4/5" />
                </div>
                <div className="flex gap-2 px-5 pb-4">
                  <div className="h-8 w-20 bg-gray-100 rounded-lg animate-pulse" />
                  <div className="h-8 w-24 bg-gray-100 rounded-lg animate-pulse" />
                  <div className="h-8 w-16 bg-gray-100 rounded-lg animate-pulse" />
                </div>
              </div>
            )}

            {/* Generated reply */}
            {!isLoading && generatedReply && (
              <ReplyCard
                reply={generatedReply}
                onRegenerate={handleRegenerate}
                onSave={handleSave}
                isSaved={isSaved}
                isLoading={isLoading}
              />
            )}

            {/* Empty state */}
            {!isLoading && !generatedReply && (
              <div className="bg-white rounded-xl border border-dashed border-gray-300 shadow-sm">
                <EmptyState
                  icon={
                    <div className="p-6 bg-gray-50 rounded-full">
                      <Sparkles size={40} className="text-gray-200" />
                    </div>
                  }
                  title="Your AI-generated reply will appear here"
                  description="Paste a customer message on the left, configure your preferences, and click Generate Reply."
                />
              </div>
            )}

            {/* Context info when reply exists */}
            {!isLoading && generatedReply && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Generation Settings
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Language', value: language },
                    { label: 'Tone', value: tone },
                    { label: 'Length', value: replyLength },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5"
                    >
                      <span className="text-xs text-gray-400">{s.label}:</span>
                      <span className="text-xs font-semibold text-gray-700">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </DashboardLayout>
  );
};

export default Generator;
