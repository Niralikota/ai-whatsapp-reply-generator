import React, { useState, useMemo } from 'react';
import { Search, History as HistoryIcon, SlidersHorizontal } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import HistoryItem from '../components/HistoryItem';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import Button from '../components/Button';
import { ToastContainer } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { mockReplies } from '../data/mockData';
import { isToday, isThisWeek, isThisMonth } from '../utils/formatDate';
import type { Reply, ReplyHistoryFilter } from '../types/reply';

type FilterPeriod = ReplyHistoryFilter['period'];

const ITEMS_PER_PAGE = 5;

const filterOptions: { value: FilterPeriod; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
];

const History: React.FC = () => {
  const { toasts, removeToast, success } = useToast();

  const [replies, setReplies] = useState<Reply[]>(mockReplies);
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState<FilterPeriod>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return replies.filter((r) => {
      const matchesSearch =
        !search ||
        r.customerMessage.toLowerCase().includes(search.toLowerCase()) ||
        r.generatedReply.toLowerCase().includes(search.toLowerCase());

      const matchesPeriod =
        period === 'all' ||
        (period === 'today' && isToday(r.createdAt)) ||
        (period === 'week' && isThisWeek(r.createdAt)) ||
        (period === 'month' && isThisMonth(r.createdAt));

      return matchesSearch && matchesPeriod;
    });
  }, [replies, search, period]);

  const paginated = useMemo(
    () => filtered.slice(0, page * ITEMS_PER_PAGE),
    [filtered, page]
  );

  const hasMore = paginated.length < filtered.length;

  const handleDelete = (id: string) => {
    setReplies((prev) => prev.filter((r) => r.id !== id));
    success('Reply deleted successfully.');
  };

  const handleFilterChange = (newPeriod: FilterPeriod) => {
    setPeriod(newPeriod);
    setPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <DashboardLayout>
      <div className="p-5 sm:p-6 lg:p-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-blue-50 rounded-lg">
              <HistoryIcon size={20} className="text-blue-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reply History</h1>
          </div>
          <p className="text-gray-500 text-sm sm:text-base ml-12">
            Browse, search and manage all your generated replies.
          </p>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search messages or replies..."
              value={search}
              onChange={handleSearchChange}
              leftIcon={<Search size={16} />}
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal size={16} className="text-gray-400 shrink-0" />
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleFilterChange(opt.value)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                    period === opt.value
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Count */}
        {filtered.length > 0 && (
          <p className="text-sm text-gray-500 mb-4">
            Showing{' '}
            <span className="font-medium text-gray-700">{Math.min(paginated.length, filtered.length)}</span>{' '}
            of{' '}
            <span className="font-medium text-gray-700">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'reply' : 'replies'}
          </p>
        )}

        {/* Reply list */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-dashed border-gray-300">
            <EmptyState
              icon={
                <div className="p-6 bg-gray-50 rounded-full">
                  <HistoryIcon size={40} className="text-gray-200" />
                </div>
              }
              title={search ? 'No replies match your search' : 'No replies found'}
              description={
                search
                  ? 'Try a different keyword or clear the search.'
                  : 'You haven\'t generated any replies yet. Start by generating a reply!'
              }
              action={
                search ? (
                  <Button variant="outline" size="sm" onClick={() => setSearch('')}>
                    Clear Search
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div className="space-y-3">
            {paginated.map((reply) => (
              <HistoryItem key={reply.id} reply={reply} onDelete={handleDelete} />
            ))}
          </div>
        )}

        {/* Load more */}
        {hasMore && (
          <div className="mt-6 text-center">
            <Button
              variant="outline"
              onClick={() => setPage((p) => p + 1)}
            >
              Load More
            </Button>
          </div>
        )}

        {/* End of list indicator */}
        {!hasMore && filtered.length > 0 && paginated.length > ITEMS_PER_PAGE && (
          <p className="mt-6 text-center text-xs text-gray-400">
            You've reached the end of your history.
          </p>
        )}
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </DashboardLayout>
  );
};

export default History;
