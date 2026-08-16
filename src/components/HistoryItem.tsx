import React, { useState } from 'react';
import { Copy, Check, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';
import type { Reply } from '../types/reply';
import { getRelativeTime } from '../utils/formatDate';
import Button from './Button';

interface HistoryItemProps {
  reply: Reply;
  onDelete: (id: string) => void;
}

const toneBadgeColors: Record<string, string> = {
  Professional: 'bg-blue-50 text-blue-700',
  Friendly: 'bg-purple-50 text-purple-700',
  Casual: 'bg-orange-50 text-orange-700',
  Polite: 'bg-teal-50 text-teal-700',
  Short: 'bg-gray-100 text-gray-600',
};

const langBadgeColors: Record<string, string> = {
  English: 'bg-indigo-50 text-indigo-700',
  Hindi: 'bg-amber-50 text-amber-700',
  Gujarati: 'bg-rose-50 text-rose-700',
  Hinglish: 'bg-green-50 text-green-700',
};

const HistoryItem: React.FC<HistoryItemProps> = ({ reply, onDelete }) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply.generatedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement('textarea');
      el.value = reply.generatedReply;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="p-4 sm:p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-1.5 mb-2">
              <span
                className={clsx(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                  langBadgeColors[reply.language] ?? 'bg-gray-100 text-gray-600'
                )}
              >
                {reply.language}
              </span>
              <span
                className={clsx(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                  toneBadgeColors[reply.tone] ?? 'bg-gray-100 text-gray-600'
                )}
              >
                {reply.tone}
              </span>
              {reply.isSaved && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                  Saved
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-gray-800 line-clamp-1">
              <span className="text-gray-400 mr-1">Customer:</span>
              {reply.customerMessage}
            </p>
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
            {getRelativeTime(reply.createdAt)}
          </span>
        </div>

        {/* Reply preview */}
        <div className="mt-3 pl-3 border-l-2 border-green-200">
          <p
            className={clsx(
              'text-sm text-gray-600 leading-relaxed',
              !expanded && 'line-clamp-2'
            )}
          >
            {reply.generatedReply}
          </p>
        </div>

        {/* Expand toggle */}
        {reply.generatedReply.length > 120 && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-1.5 flex items-center gap-1 text-xs text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp size={12} /> Show less
              </>
            ) : (
              <>
                <ChevronDown size={12} /> Show more
              </>
            )}
          </button>
        )}

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <Button
            variant={copied ? 'primary' : 'outline'}
            size="sm"
            onClick={handleCopy}
            leftIcon={copied ? <Check size={13} /> : <Copy size={13} />}
            className={clsx(copied && 'bg-green-600 border-green-600 text-white')}
          >
            {copied ? 'Copied!' : 'Copy Reply'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(reply.id)}
            leftIcon={<Trash2 size={13} className="text-red-400" />}
            className="text-red-400 hover:text-red-600 hover:bg-red-50"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HistoryItem;
