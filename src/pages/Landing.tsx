import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Globe,
  Palette,
  Copy,
  History,
  Zap,
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Star,
  ChevronRight,
  MessageSquareMore,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Button from '../components/Button';

// --- Feature data ---
const features = [
  {
    icon: <Sparkles size={20} className="text-green-600" />,
    title: 'AI-Powered Replies',
    description: 'Generate professional, context-aware replies instantly using advanced AI models.',
    bg: 'bg-green-50',
  },
  {
    icon: <Globe size={20} className="text-blue-600" />,
    title: 'Multiple Languages',
    description: 'Reply in English, Hindi, Gujarati, or Hinglish — whichever your customer prefers.',
    bg: 'bg-blue-50',
  },
  {
    icon: <Palette size={20} className="text-purple-600" />,
    title: 'Multiple Tones',
    description: 'Professional, friendly, polite, casual — set the exact tone for every message.',
    bg: 'bg-purple-50',
  },
  {
    icon: <Copy size={20} className="text-orange-600" />,
    title: 'Copy with One Click',
    description: 'Instantly copy the generated reply and send it directly on WhatsApp.',
    bg: 'bg-orange-50',
  },
  {
    icon: <History size={20} className="text-rose-600" />,
    title: 'Reply History',
    description: 'All your generated replies are saved so you can revisit and reuse them anytime.',
    bg: 'bg-rose-50',
  },
  {
    icon: <Zap size={20} className="text-amber-600" />,
    title: 'Fast & Simple',
    description: 'No complicated setup. Paste message, select options, and generate in seconds.',
    bg: 'bg-amber-50',
  },
];

const steps = [
  {
    number: '01',
    title: 'Paste Customer Message',
    description: 'Copy the customer\'s WhatsApp message and paste it into the input field.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  {
    number: '02',
    title: 'Choose Language & Tone',
    description: 'Select the language and tone that fits your brand and the conversation.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    number: '03',
    title: 'Generate Professional Reply',
    description: 'Click Generate and let AI craft a perfect reply in under 3 seconds.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
  },
  {
    number: '04',
    title: 'Copy & Send',
    description: 'Hit Copy and paste the reply directly into WhatsApp. Done!',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
  },
];

// --- Mock UI Preview ---
const MockUIPreview: React.FC = () => (
  <div className="w-full max-w-lg mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden text-left">
    {/* Window bar */}
    <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
      <div className="h-3 w-3 rounded-full bg-red-400" />
      <div className="h-3 w-3 rounded-full bg-yellow-400" />
      <div className="h-3 w-3 rounded-full bg-green-400" />
      <span className="ml-3 text-xs text-gray-400 font-medium">ReplyAI – Generator</span>
    </div>
    <div className="p-5 space-y-4">
      {/* Input section */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
          Customer Message
        </label>
        <div className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
          Product kab milega? Maine 3 din pehle order kiya tha.
        </div>
      </div>
      {/* Controls */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Language', value: 'Hinglish' },
          { label: 'Tone', value: 'Professional' },
          { label: 'Length', value: 'Medium' },
        ].map((c) => (
          <div key={c.label}>
            <label className="block text-xs text-gray-400 mb-1">{c.label}</label>
            <div className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 font-medium">
              {c.value}
            </div>
          </div>
        ))}
      </div>
      {/* Generate button */}
      <button className="w-full bg-green-600 text-white text-sm font-semibold rounded-lg py-2.5 flex items-center justify-center gap-2 hover:bg-green-700 transition-colors">
        <Sparkles size={16} />
        Generate Reply
      </button>
      {/* Output section */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Generated Reply
          </label>
          <span className="text-xs text-green-600 font-medium flex items-center gap-1">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Ready
          </span>
        </div>
        <div className="w-full rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-gray-700 leading-relaxed">
          Hello sir, aapka order successfully process ho gaya hai. Expected delivery 2-3 working days mein ho jayegi. Agar koi sawal ho toh zaroor poochein! 😊
        </div>
        <div className="mt-2 flex gap-2">
          <button className="flex-1 border border-gray-200 rounded-lg py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1.5 transition-colors">
            <Copy size={12} /> Copy
          </button>
          <button className="flex-1 border border-gray-200 rounded-lg py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Regenerate
          </button>
          <button className="flex-1 border border-gray-200 rounded-lg py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
);

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-green-50">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-green-100 opacity-40 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-100 opacity-30 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <Star size={12} className="fill-green-500 text-green-500" />
                AI-powered WhatsApp reply tool
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Generate Better{' '}
                <span className="text-green-600">WhatsApp Replies</span>{' '}
                in Seconds
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Turn customer messages into professional, friendly and ready-to-send replies using AI. Save time, boost satisfaction, and never struggle with customer replies again.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link to="/register">
                  <Button size="lg" rightIcon={<ArrowRight size={18} />}>
                    Start Generating
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline">
                    See How It Works
                  </Button>
                </a>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6">
                {[
                  { value: '10,000+', label: 'Replies Generated' },
                  { value: '4.9★', label: 'User Rating' },
                  { value: 'Free', label: 'to Get Started' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Product UI Preview */}
            <div className="flex-1 w-full max-w-lg lg:max-w-none">
              <MockUIPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to reply faster
            </h2>
            <p className="text-gray-600 text-lg">
              Powerful features built for businesses and customer service teams of all sizes.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-lg hover:border-gray-300 transition-all duration-200"
              >
                <div className={`inline-flex p-3 rounded-xl ${f.bg} mb-4`}>{f.icon}</div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How it works
            </h2>
            <p className="text-gray-600 text-lg">
              Start replying professionally in under 30 seconds — no training required.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={step.number} className="relative">
                <div
                  className={`p-6 rounded-2xl border ${step.border} ${step.bg} h-full`}
                >
                  <span className={`text-3xl font-extrabold ${step.color} opacity-30`}>
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING (placeholder) ===== */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-600 text-lg">Start free and scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '₹0',
                period: '/month',
                desc: 'Perfect for trying out ReplyAI.',
                features: ['50 replies/month', 'English & Hinglish', '3 tones', 'Basic history'],
                cta: 'Get Started Free',
                highlight: false,
              },
              {
                name: 'Pro',
                price: '₹499',
                period: '/month',
                desc: 'For growing businesses.',
                features: ['Unlimited replies', 'All 4 languages', 'All 5 tones', 'Full history', 'Priority support'],
                cta: 'Start Pro',
                highlight: true,
              },
              {
                name: 'Business',
                price: '₹1,499',
                period: '/month',
                desc: 'For teams and enterprises.',
                features: ['Everything in Pro', 'Team access', 'API access', 'Custom tones', 'Dedicated support'],
                cta: 'Contact Sales',
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-6 flex flex-col ${
                  plan.highlight
                    ? 'border-green-500 bg-green-600 text-white shadow-xl shadow-green-200 scale-105'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="mb-5">
                  <h3 className={`text-lg font-bold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h3>
                  <div className="mt-2 flex items-end gap-1">
                    <span className={`text-4xl font-extrabold ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm mb-1 ${plan.highlight ? 'text-green-200' : 'text-gray-500'}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`mt-1 text-sm ${plan.highlight ? 'text-green-100' : 'text-gray-500'}`}>
                    {plan.desc}
                  </p>
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={15} className={plan.highlight ? 'text-green-200' : 'text-green-500'} />
                      <span className={plan.highlight ? 'text-green-50' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/register">
                  <button
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                      plan.highlight
                        ? 'bg-white text-green-700 hover:bg-green-50'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageSquare size={40} className="text-green-200 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Stop wasting time writing repetitive replies.
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of businesses using ReplyAI to respond faster, better, and more professionally.
          </p>
          <Link to="/register">
            <Button
              size="lg"
              variant="secondary"
              rightIcon={<ArrowRight size={18} />}
              className="bg-white text-green-700 hover:bg-green-50"
            >
              Try ReplyAI — It's Free
            </Button>
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-green-600 rounded-lg">
                  <MessageSquareMore size={16} className="text-white" />
                </div>
                <span className="font-bold text-white">
                  Reply<span className="text-green-400">AI</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-gray-500">
                AI-powered WhatsApp reply generator for modern businesses.
              </p>
            </div>

            {[
              {
                title: 'Product',
                links: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
              },
              {
                title: 'Company',
                links: ['About', 'Blog', 'Careers', 'Contact'],
              },
              {
                title: 'Legal',
                links: ['Privacy', 'Terms', 'Cookie Policy', 'Security'],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} ReplyAI. All rights reserved.
            </p>
            <p className="text-xs text-gray-600">
              Built with ❤️ for Indian businesses
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
