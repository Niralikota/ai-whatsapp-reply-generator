import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquareMore,
  Sparkles,
  History,
  TrendingUp,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { mockStats, mockReplies } from '../data/mockData';
import { getRelativeTime } from '../utils/formatDate';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const recentReplies = mockReplies.slice(0, 4);

  return (
    <DashboardLayout>
      <div className="p-5 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {getGreeting()} {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="mt-1 text-gray-500 text-sm sm:text-base">
            Generate professional customer replies quickly.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Replies Generated"
            value={mockStats.totalReplies}
            icon={<MessageSquareMore size={20} className="text-green-600" />}
            iconBg="bg-green-50"
            trend={{ value: '12% this month', positive: true }}
          />
          <StatCard
            title="This Week"
            value={mockStats.thisWeek}
            icon={<TrendingUp size={20} className="text-blue-600" />}
            iconBg="bg-blue-50"
            trend={{ value: '8% vs last week', positive: true }}
          />
          <StatCard
            title="Saved Replies"
            value={mockStats.savedReplies}
            icon={<History size={20} className="text-purple-600" />}
            iconBg="bg-purple-50"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Generate Card */}
          <Card padding="lg" className="lg:col-span-1 bg-gradient-to-br from-green-600 to-green-700 border-green-600 text-white">
            <div className="flex flex-col h-full">
              <div className="p-2.5 bg-white/20 rounded-xl w-fit mb-4">
                <Sparkles size={22} className="text-white" />
              </div>
              <h2 className="text-lg font-bold text-white mb-2">Quick Generate</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-6 flex-1">
                Paste a customer message and generate a professional reply in seconds.
              </p>
              <Link to="/generator">
                <Button
                  variant="secondary"
                  fullWidth
                  rightIcon={<ArrowRight size={16} />}
                  className="bg-white text-green-700 hover:bg-green-50 border-white"
                >
                  Generate Reply
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent History */}
          <div className="lg:col-span-2">
            <Card padding="none">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-gray-400" />
                  <h2 className="text-base font-semibold text-gray-900">Recent Replies</h2>
                </div>
                <Link
                  to="/history"
                  className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1 transition-colors"
                >
                  View all <ArrowRight size={14} />
                </Link>
              </div>
              <div className="divide-y divide-gray-50">
                {recentReplies.map((reply) => (
                  <div
                    key={reply.id}
                    className="px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          <span className="text-gray-400 mr-1">Q:</span>
                          {reply.customerMessage}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500 truncate">
                          <span className="mr-1">A:</span>
                          {reply.generatedReply}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                          {reply.language}
                        </span>
                        <span className="text-xs text-gray-400">
                          {getRelativeTime(reply.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Quick links */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: <Sparkles size={18} className="text-green-600" />,
              bg: 'bg-green-50',
              title: 'Generate Reply',
              desc: 'Create a new AI reply',
              path: '/generator',
            },
            {
              icon: <History size={18} className="text-blue-600" />,
              bg: 'bg-blue-50',
              title: 'View History',
              desc: 'Browse all past replies',
              path: '/history',
            },
            {
              icon: <MessageSquareMore size={18} className="text-purple-600" />,
              bg: 'bg-purple-50',
              title: 'Settings',
              desc: 'Manage your preferences',
              path: '/settings',
            },
          ].map((link) => (
            <Link key={link.path} to={link.path}>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 group">
                <div className={`p-2.5 rounded-lg ${link.bg} shrink-0`}>{link.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                    {link.title}
                  </p>
                  <p className="text-xs text-gray-500">{link.desc}</p>
                </div>
                <ArrowRight size={16} className="ml-auto text-gray-300 group-hover:text-green-500 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
