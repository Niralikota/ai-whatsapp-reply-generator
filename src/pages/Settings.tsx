import React, { useState } from 'react';
import {
  User,
  Mail,
  Settings as SettingsIcon,
  Lock,
  LogOut,
  Sun,
  Moon,
  Monitor,
  CheckCircle,
  Save,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';
import Card from '../components/Card';
import { ToastContainer } from '../components/Toast';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';
import type { AppearanceMode } from '../types/user';
import { useNavigate } from 'react-router-dom';

const languageOptions = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Gujarati', label: 'Gujarati' },
  { value: 'Hinglish', label: 'Hinglish' },
];

const toneOptions = [
  { value: 'Professional', label: 'Professional' },
  { value: 'Friendly', label: 'Friendly' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Polite', label: 'Polite' },
  { value: 'Short', label: 'Short' },
];

const SectionHeader: React.FC<{ icon: React.ReactNode; title: string; desc?: string }> = ({
  icon,
  title,
  desc,
}) => (
  <div className="flex items-start gap-3 mb-5">
    <div className="p-2 bg-gray-100 rounded-lg shrink-0">{icon}</div>
    <div>
      <h2 className="text-base font-semibold text-gray-900">{title}</h2>
      {desc && <p className="text-sm text-gray-500 mt-0.5">{desc}</p>}
    </div>
  </div>
);

const Settings: React.FC = () => {
  const { user, logout } = useAuth();
  const { toasts, removeToast, success, error } = useToast();
  const navigate = useNavigate();

  // Profile
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Preferences
  const [defaultLanguage, setDefaultLanguage] = useState('Hinglish');
  const [defaultTone, setDefaultTone] = useState('Professional');
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);

  // Appearance
  const [appearance, setAppearance] = useState<AppearanceMode>('light');

  // Password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleSaveProfile = async () => {
    if (!name.trim()) {
      error('Name cannot be empty.');
      return;
    }
    setIsSavingProfile(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSavingProfile(false);
    success('Profile updated successfully!');
  };

  const handleSavePreferences = async () => {
    setIsSavingPrefs(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSavingPrefs(false);
    success('Preferences saved!');
  };

  const handleChangePassword = async () => {
    setPasswordError('');
    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setIsSavingPassword(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSavingPassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    success('Password changed successfully!');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const appearanceOptions: { value: AppearanceMode; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'Light', icon: <Sun size={16} className="text-amber-500" /> },
    { value: 'dark', label: 'Dark', icon: <Moon size={16} className="text-indigo-500" /> },
    { value: 'system', label: 'System', icon: <Monitor size={16} className="text-gray-500" /> },
  ];

  return (
    <DashboardLayout>
      <div className="p-5 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-gray-100 rounded-lg">
              <SettingsIcon size={20} className="text-gray-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Settings</h1>
          </div>
          <p className="text-gray-500 text-sm sm:text-base ml-12">
            Manage your profile, preferences and account.
          </p>
        </div>

        <div className="space-y-6">
          {/* ── Profile ── */}
          <Card padding="lg">
            <SectionHeader
              icon={<User size={18} className="text-gray-600" />}
              title="Profile"
              desc="Update your personal information."
            />
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                leftIcon={<User size={16} />}
                placeholder="Your full name"
              />
              <Input
                label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail size={16} />}
                placeholder="you@example.com"
                type="email"
              />
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                onClick={handleSaveProfile}
                loading={isSavingProfile}
                leftIcon={<Save size={15} />}
              >
                Save Profile
              </Button>
            </div>
          </Card>

          {/* ── Preferences ── */}
          <Card padding="lg">
            <SectionHeader
              icon={<SettingsIcon size={18} className="text-gray-600" />}
              title="Preferences"
              desc="Set your default language and tone for reply generation."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Default Language"
                options={languageOptions}
                value={defaultLanguage}
                onChange={(e) => setDefaultLanguage(e.target.value)}
              />
              <Select
                label="Default Tone"
                options={toneOptions}
                value={defaultTone}
                onChange={(e) => setDefaultTone(e.target.value)}
              />
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                onClick={handleSavePreferences}
                loading={isSavingPrefs}
                leftIcon={<Save size={15} />}
              >
                Save Preferences
              </Button>
            </div>
          </Card>

          {/* ── Appearance ── */}
          <Card padding="lg">
            <SectionHeader
              icon={<Sun size={18} className="text-gray-600" />}
              title="Appearance"
              desc="Choose your preferred theme."
            />
            <div className="grid grid-cols-3 gap-3">
              {appearanceOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setAppearance(opt.value)}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-150 ${
                    appearance === opt.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {appearance === opt.value && (
                    <CheckCircle
                      size={14}
                      className="absolute top-2 right-2 text-green-500"
                    />
                  )}
                  {opt.icon}
                  <span
                    className={`text-xs font-semibold ${
                      appearance === opt.value ? 'text-green-700' : 'text-gray-600'
                    }`}
                  >
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Dark mode is coming soon. Currently only Light theme is active.
            </p>
          </Card>

          {/* ── Change Password ── */}
          <Card padding="lg">
            <SectionHeader
              icon={<Lock size={18} className="text-gray-600" />}
              title="Change Password"
              desc="Keep your account secure with a strong password."
            />
            {passwordError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                {passwordError}
              </div>
            )}
            <div className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                leftIcon={<Lock size={16} />}
                placeholder="Enter current password"
              />
              <Input
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                leftIcon={<Lock size={16} />}
                placeholder="Min. 8 characters"
                hint="Must be at least 8 characters"
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                leftIcon={<Lock size={16} />}
                placeholder="Repeat new password"
              />
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                onClick={handleChangePassword}
                loading={isSavingPassword}
                leftIcon={<Lock size={15} />}
              >
                Change Password
              </Button>
            </div>
          </Card>

          {/* ── Account / Danger Zone ── */}
          <Card padding="lg" className="border-red-100">
            <SectionHeader
              icon={<LogOut size={18} className="text-red-500" />}
              title="Account"
              desc="Manage your account session."
            />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-800">Sign out</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  You'll be redirected to the home page.
                </p>
              </div>
              <Button
                variant="danger"
                onClick={handleLogout}
                leftIcon={<LogOut size={15} />}
              >
                Logout
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </DashboardLayout>
  );
};

export default Settings;
