import React, { useState } from 'react';
import { Copy, Check, RefreshCw, Bookmark, BookmarkCheck } from 'lucide-react';
import { clsx } from 'clsx';
import Button from './Button';

interface ReplyCardProps {
  reply: string;
  onRegenerate?: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  isLoading?: boolean;
}

const ReplyCard: React.FC<ReplyCardProps> = ({
  reply,
  onRegenerate,
  onSave,
  isSaved = false,
  isLoading = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = reply;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Generated Reply
          </span>
        </div>
        <span className="text-xs text-gray-400">{reply.length} chars</span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p
          className={clsx(
            'text-gray-800 text-sm leading-relaxed',
            isLoading && 'animate-pulse'
          )}
        >
          {reply}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-5 pb-4 flex-wrap">
        <Button
          variant={copied ? 'primary' : 'outline'}
          size="sm"
          onClick={handleCopy}
          leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
          className={clsx(copied && 'bg-green-600 border-green-600 text-white')}
        >
          {copied ? 'Copied!' : 'Copy'}
        </Button>
        {onRegenerate && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRegenerate}
            leftIcon={<RefreshCw size={14} />}
            disabled={isLoading}
          >
            Regenerate
          </Button>
        )}
        {onSave && (
          <Button
            variant={isSaved ? 'secondary' : 'ghost'}
            size="sm"
            onClick={onSave}
            leftIcon={isSaved ? <BookmarkCheck size={14} className="text-green-600" /> : <Bookmark size={14} />}
          >
            {isSaved ? 'Saved' : 'Save'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReplyCard;
