import React, { useState, useEffect } from 'react';
import {
  Ship,
  Boxes,
  Layers,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Mail,
  User,
  Phone,
  Briefcase,
  Users,
  MessageSquare,
  Sparkles,
  Radio,
  Clock,
  Globe,
  Lock,
  ChevronRight,
  Zap,
  Activity,
  Award,
  Calendar,
  Download,
  Check,
  RefreshCw,
  Cpu,
  Compass
} from 'lucide-react';
import { ViewTab } from '../types';

interface RequestDemoPageProps {
  setCurrentTab: (tab: ViewTab) => void;
  onOpenConsole?: () => void;
}

type AreaOfInterest = 'Vessel Operations' | 'Cargo Tracking' | 'Port Operations' | 'Analytics' | 'Other';

interface FormData {
  fullName: string;
  company: string;
  workEmail: string;
  phoneNumber: string;
  jobTitle: string;
  companySize: string;
  primaryInterest: AreaOfInterest;
  message: string;
}

const INTEREST_OPTIONS: { id: AreaOfInterest; label: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
  { id: 'Vessel Operations', label: 'Vessel Operations', icon: Ship, desc: 'AIS Class-A tracking, ETA forecasting & pilotage' },
  { id: 'Cargo Tracking', label: 'Cargo Tracking', icon: Boxes, desc: 'IoT reefer sensors, OCR gate scans & container flow' },
  { id: 'Port Operations', label: 'Port Operations', icon: Layers, desc: 'Dynamic berth allocation & crane gang scheduling' },
  { id: 'Analytics', label: 'Analytics', icon: BarChart3, desc: 'Operational intelligence, dwell times & emissions' },
  { id: 'Other', label: 'Other', icon: Sparkles, desc: 'Custom enterprise integration & digital twin' },
];

const COMPANY_SIZES = [
  '1 - 50 Employees (Regional Terminal / Feeder Hub)',
  '51 - 250 Employees (Mid-size Port Authority)',
  '251 - 1,000 Employees (Major Marine Gateway)',
  '1,000 - 5,000 Employees (Multi-Terminal Operator)',
  '5,000+ Employees (Global Maritime Conglomerate)',
];

export const RequestDemoPage: React.FC<RequestDemoPageProps> = ({ setCurrentTab, onOpenConsole }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    company: '',
    workEmail: '',
    phoneNumber: '',
    jobTitle: '',
    companySize: '251 - 1,000 Employees (Major Marine Gateway)',
    primaryInterest: 'Vessel Operations',
    message: '',
  });

  const [activePreviewTab, setActivePreviewTab] = useState<AreaOfInterest>('Vessel Operations');
  const [selectedPortCode, setSelectedPortCode] = useState<'RTM' | 'SIN' | 'LAX' | 'ANR'>('RTM');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Sync active preview tab with form selection
  const handleInterestSelect = (interest: AreaOfInterest) => {
    setFormData((prev) => ({ ...prev, primaryInterest: interest }));
    setActivePreviewTab(interest);
  };

  // Real-time simulated ticker for live telemetry in dashboard visual
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
      newErrors.workEmail = 'Please enter a valid work email address';
    }
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (!formData.jobTitle.trim()) newErrors.jobTitle = 'Job title is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStep(1);

    setTimeout(() => {
      setSubmitStep(2);
      setTimeout(() => {
        setSubmitStep(3);
        setTimeout(() => {
          setIsSubmitting(false);
          setIsSubmitted(true);
        }, 600);
      }, 700);
    }, 700);
  };

  // Quick autofill sample persona for B2B reviewers
  const handleQuickPrefill = (role: 'director' | 'harbor') => {
    if (role === 'director') {
      setFormData({
        fullName: 'Capt. Marcus Vance',
        company: 'Trans-Oceanic Terminal Holdings',
        workEmail: 'm.vance@transoceanic-terminals.com',
        phoneNumber: '+31 10 498 7200',
        jobTitle: 'VP of Marine Operations & Logistics',
        companySize: '1,000 - 5,000 Employees (Multi-Terminal Operator)',
        primaryInterest: 'Port Operations',
        message: 'We are seeking to upgrade our 4 deepwater berths in Rotterdam and Antwerp to an integrated, AI-assisted berth allocation and crane scheduling system.',
      });
      setActivePreviewTab('Port Operations');
    } else {
      setFormData({
        fullName: 'Elena Rostova',
        company: 'Global Container Services LLC',
        workEmail: 'elena.rostova@gcs-maritime.com',
        phoneNumber: '+1 (310) 844-9120',
        jobTitle: 'Chief Logistics & Cold Chain Director',
        companySize: '251 - 1,000 Employees (Major Marine Gateway)',
        primaryInterest: 'Cargo Tracking',
        message: 'Looking to implement real-time IoT monitoring across 8,500 active reefer units and eliminate quayside dwell bottlenecks.',
      });
      setActivePreviewTab('Cargo Tracking');
    }
    setErrors({});
  };

  return (
    <div className="space-y-16 text-[#F4F6F3] font-sans antialiased" id="request-demo-page">
      
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER & VALUE PROPOSITION HERO
          Headline: SEE PORTFLOW IN ACTION
          Supporting text: Discover how PORTFLOW can improve visibility, efficiency and control across maritime operations.
      ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#07141F] via-[#050E16] to-[#07141F] border border-[#1677A8]/40 p-8 sm:p-12 lg:p-14 shadow-2xl">
        
        {/* Background Radar & Subtle Grid Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(#1677A8_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#1677A8]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#54D68C]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1677A8]/20 border border-[#1677A8]/40 text-[#38BDF8] text-xs font-mono font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#54D68C] animate-pulse" />
            ENTERPRISE MARITIME DEMONSTRATION • SCHEDULE YOUR LIVE SESSION
          </div>

          {/* Headline (Exact User Prompt) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase leading-[1.1]">
            SEE PORTFLOW IN ACTION
          </h1>

          {/* Supporting Text (Exact User Prompt) */}
          <p className="text-base sm:text-xl text-[#A8B3BA] leading-relaxed max-w-3xl mx-auto font-normal">
            Discover how PORTFLOW can improve visibility, efficiency and control across maritime operations.
          </p>

          {/* Quick Stats Trust Ribbons */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-[#A8B3BA] border-t border-[#1677A8]/20 max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Personalized 1-on-1 Pilot</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Real Port AIS & TOS Data</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#54D68C]" />
              <span>Zero-Commitment Sandbox</span>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN TWO-COLUMN SECTION:
             LEFT: CONVERSION FORM
             RIGHT: LARGE DASHBOARD VISUAL BESIDE THE FORM
      ───────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* =========================================================
            LEFT COLUMN (col-span-12 lg:col-span-5):
            THE REQUEST A DEMO FORM
           ========================================================= */}
        <div className="lg:col-span-5 rounded-3xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl p-6 sm:p-8 relative">
          
          {/* Form Header */}
          <div className="flex items-center justify-between border-b border-[#1677A8]/30 pb-4 mb-6">
            <div>
              <h2 className="text-lg font-bold font-heading text-white uppercase tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#54D68C]" />
                <span>Reserve Your Live Demo</span>
              </h2>
              <p className="text-xs text-[#A8B3BA] font-mono mt-0.5">
                Join 25+ major port complexes operating on PORTFLOW.
              </p>
            </div>

            {/* Quick Demo Fill Buttons (Helpful for fast evaluation) */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickPrefill('director')}
                className="px-2 py-1 rounded bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-[10px] font-mono text-[#38BDF8] transition-colors cursor-pointer"
                title="Autofill sample Port Director credentials"
              >
                Prefill Director
              </button>
            </div>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
              
              {/* Field 1: Full Name */}
              <div className="space-y-1">
                <label htmlFor="demo-full-name" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                  <User className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Full Name</span>
                  <span className="text-[#54D68C]" aria-hidden="true">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="demo-full-name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "demo-full-name-error" : undefined}
                  placeholder="e.g. Capt. Sarah Jenkins"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border ${
                    errors.fullName ? 'border-rose-500' : 'border-[#1677A8]/40 focus:border-[#38BDF8]'
                  } text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40`}
                />
                {errors.fullName && (
                  <p id="demo-full-name-error" role="alert" className="text-[10px] text-rose-400 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Field 2 & 3: Company & Job Title (2-Column Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Company */}
                <div className="space-y-1">
                  <label htmlFor="demo-company" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                    <Building2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>Company</span>
                    <span className="text-[#54D68C]" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="demo-company"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.company}
                    aria-describedby={errors.company ? "demo-company-error" : undefined}
                    placeholder="e.g. APM Terminals"
                    value={formData.company}
                    onChange={(e) => {
                      setFormData({ ...formData, company: e.target.value });
                      if (errors.company) setErrors(prev => ({ ...prev, company: '' }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border ${
                      errors.company ? 'border-rose-500' : 'border-[#1677A8]/40 focus:border-[#38BDF8]'
                    } text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40`}
                  />
                  {errors.company && (
                    <p id="demo-company-error" role="alert" className="text-[10px] text-rose-400 font-medium">
                      {errors.company}
                    </p>
                  )}
                </div>

                {/* Job Title */}
                <div className="space-y-1">
                  <label htmlFor="demo-job-title" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                    <Briefcase className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>Job Title</span>
                    <span className="text-[#54D68C]" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="demo-job-title"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.jobTitle}
                    aria-describedby={errors.jobTitle ? "demo-job-title-error" : undefined}
                    placeholder="e.g. Port Operations Director"
                    value={formData.jobTitle}
                    onChange={(e) => {
                      setFormData({ ...formData, jobTitle: e.target.value });
                      if (errors.jobTitle) setErrors(prev => ({ ...prev, jobTitle: '' }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border ${
                      errors.jobTitle ? 'border-rose-500' : 'border-[#1677A8]/40 focus:border-[#38BDF8]'
                    } text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40`}
                  />
                  {errors.jobTitle && (
                    <p id="demo-job-title-error" role="alert" className="text-[10px] text-rose-400 font-medium">
                      {errors.jobTitle}
                    </p>
                  )}
                </div>

              </div>

              {/* Field 4 & 5: Work Email & Phone Number (2-Column Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Work Email */}
                <div className="space-y-1">
                  <label htmlFor="demo-work-email" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                    <Mail className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>Work Email</span>
                    <span className="text-[#54D68C]" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="demo-work-email"
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.workEmail}
                    aria-describedby={errors.workEmail ? "demo-work-email-error" : undefined}
                    placeholder="s.jenkins@terminal.com"
                    value={formData.workEmail}
                    onChange={(e) => {
                      setFormData({ ...formData, workEmail: e.target.value });
                      if (errors.workEmail) setErrors(prev => ({ ...prev, workEmail: '' }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border ${
                      errors.workEmail ? 'border-rose-500' : 'border-[#1677A8]/40 focus:border-[#38BDF8]'
                    } text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40`}
                  />
                  {errors.workEmail && (
                    <p id="demo-work-email-error" role="alert" className="text-[10px] text-rose-400 font-medium">
                      {errors.workEmail}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1">
                  <label htmlFor="demo-phone-number" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                    <Phone className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>Phone Number</span>
                    <span className="text-[#54D68C]" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <input
                    id="demo-phone-number"
                    type="tel"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.phoneNumber}
                    aria-describedby={errors.phoneNumber ? "demo-phone-error" : undefined}
                    placeholder="+31 10 498 7200"
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      setFormData({ ...formData, phoneNumber: e.target.value });
                      if (errors.phoneNumber) setErrors(prev => ({ ...prev, phoneNumber: '' }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border ${
                      errors.phoneNumber ? 'border-rose-500' : 'border-[#1677A8]/40 focus:border-[#38BDF8]'
                    } text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40`}
                  />
                  {errors.phoneNumber && (
                    <p id="demo-phone-error" role="alert" className="text-[10px] text-rose-400 font-medium">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

              </div>

              {/* Field 6: Company Size */}
              <div className="space-y-1">
                <label htmlFor="demo-company-size" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                  <Users className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Company Size</span>
                </label>
                <select
                  id="demo-company-size"
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/40 focus:border-[#38BDF8] text-white text-xs outline-none transition-colors cursor-pointer focus:ring-2 focus:ring-[#38BDF8]/40"
                >
                  {COMPANY_SIZES.map((size) => (
                    <option key={size} value={size} className="bg-[#07141F] text-white">
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field 7: Primary Area of Interest (Options: Vessel Operations, Cargo Tracking, Port Operations, Analytics, Other) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#54D68C]" aria-hidden="true" />
                    <span>Primary Area of Interest</span>
                    <span className="text-[#54D68C]" aria-hidden="true">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <span className="text-[10px] text-[#38BDF8]">Updates preview →</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Primary Area of Interest">
                  {INTEREST_OPTIONS.map((item) => {
                    const Icon = item.icon;
                    const isSelected = formData.primaryInterest === item.id;
                    return (
                      <button
                        type="button"
                        key={item.id}
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleInterestSelect(item.id)}
                        className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-start gap-2.5 ${
                          isSelected
                            ? 'bg-[#1677A8]/30 border-[#54D68C] text-white shadow-md ring-1 ring-[#54D68C]'
                            : 'bg-[#050E16] border-[#1677A8]/30 text-[#A8B3BA] hover:text-white hover:border-[#1677A8]'
                        } ${item.id === 'Other' ? 'sm:col-span-2' : ''}`}
                      >
                        <div className={`p-1.5 rounded-lg shrink-0 ${isSelected ? 'bg-[#54D68C] text-black' : 'bg-[#07141F] text-[#38BDF8]'}`}>
                          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className={`font-bold text-xs ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                            {item.label}
                          </div>
                          <div className="text-[10px] text-[#A8B3BA] line-clamp-1">
                            {item.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 8: Message */}
              <div className="space-y-1 pt-1">
                <label htmlFor="demo-message" className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 cursor-pointer">
                  <MessageSquare className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Message</span>
                  <span className="text-slate-500 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="demo-message"
                  rows={3}
                  placeholder="Tell us about your port facilities, current challenges, or specific TOS integration requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#050E16] border border-[#1677A8]/40 focus:border-[#38BDF8] text-white text-xs outline-none transition-colors placeholder:text-slate-500 focus:ring-2 focus:ring-[#38BDF8]/40 resize-none"
                />
              </div>

              {/* Submit CTA Button (Exact CTA text: REQUEST A DEMO) */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl font-bold font-heading text-sm tracking-wider uppercase transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer ${
                    isSubmitting
                      ? 'bg-[#1677A8] text-white cursor-wait'
                      : 'bg-[#54D68C] hover:bg-[#43c479] text-[#07141F] shadow-[#54D68C]/20 active:scale-[0.99]'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>
                        {submitStep === 1 && 'Verifying Terminal Profile...'}
                        {submitStep === 2 && 'Provisioning Solutions Architect...'}
                        {submitStep === 3 && 'Finalizing Sandbox Access...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>REQUEST A DEMO</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Privacy & Enterprise Guarantees */}
              <div className="pt-2 flex items-center justify-between text-[10px] text-[#A8B3BA] border-t border-[#1677A8]/20">
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#54D68C]" />
                  256-Bit Encrypted Data Privacy
                </span>
                <span>SOC 2 Type II Certified</span>
              </div>

            </form>
          ) : (
            /* =========================================================
               POST-SUBMISSION VIP SUCCESS CONFIRMATION STATE
               ========================================================= */
            <div className="space-y-6 py-4 animate-in fade-in zoom-in-95 duration-500 font-mono text-xs">
              
              <div className="w-14 h-14 rounded-2xl bg-[#54D68C]/20 border border-[#54D68C]/40 text-[#54D68C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="text-center space-y-2">
                <div className="inline-block px-3 py-1 rounded-full bg-[#54D68C]/15 border border-[#54D68C]/30 text-[#54D68C] text-xs font-bold">
                  DEMO ACCESS RESERVED
                </div>
                <h3 className="text-xl font-bold font-heading text-white uppercase">
                  Thank You, {formData.fullName.split(' ')[0] || 'Captain'}!
                </h3>
                <p className="text-xs text-[#A8B3BA] leading-relaxed">
                  Your personalized demonstration request for <strong className="text-white">{formData.company || 'your terminal'}</strong> has been registered.
                </p>
              </div>

              {/* Confirmation Details Card */}
              <div className="p-4 rounded-2xl bg-[#050E16] border border-[#1677A8]/40 space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-2">
                  <span className="text-[#A8B3BA]">Primary Focus:</span>
                  <span className="font-bold text-[#54D68C]">{formData.primaryInterest}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-2">
                  <span className="text-[#A8B3BA]">Confirmation Sent To:</span>
                  <span className="text-white truncate max-w-[180px]">{formData.workEmail}</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#1677A8]/20 pb-2">
                  <span className="text-[#A8B3BA]">Assigned Architect:</span>
                  <span className="text-sky-300">Capt. H. Lindqvist (Rotterdam Hub)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A8B3BA]">Estimated Response:</span>
                  <span className="text-[#54D68C] font-bold">&lt; 2 Business Hours</span>
                </div>
              </div>

              {/* Instant Action CTAs */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => setCurrentTab('operations')}
                  className="w-full py-3 rounded-xl bg-[#1677A8] hover:bg-[#136189] text-white font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Activity className="w-4 h-4 text-[#54D68C]" />
                  <span>Launch Interactive Live Terminal OS Now</span>
                </button>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      company: '',
                      workEmail: '',
                      phoneNumber: '',
                      jobTitle: '',
                      companySize: '251 - 1,000 Employees (Major Marine Gateway)',
                      primaryInterest: 'Vessel Operations',
                      message: '',
                    });
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#050E16] hover:bg-[#0D202D] border border-[#1677A8]/30 text-[#A8B3BA] hover:text-white transition-colors cursor-pointer text-center text-[11px]"
                >
                  Submit Another Demo Request
                </button>
              </div>

            </div>
          )}

        </div>

        {/* =========================================================
            RIGHT COLUMN (col-span-12 lg:col-span-7):
            LARGE DASHBOARD VISUAL BESIDE THE FORM
           ========================================================= */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Visual Window Container */}
          <div className="rounded-3xl bg-[#07141F] border border-[#1677A8]/40 shadow-2xl overflow-hidden">
            
            {/* Visual Header / Mock SaaS Chrome Bar */}
            <div className="bg-[#050E16] px-5 py-3.5 border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3">
              
              {/* Window Controls & Live System Badge */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-slate-600">|</span>
                <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <Activity className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span className="font-bold text-white uppercase tracking-wider">PORTFLOW MARITIME OS • LIVE SUITE</span>
                </div>
              </div>

              {/* Port Selector in Preview Dashboard */}
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <span className="text-[#A8B3BA] hidden sm:inline">Active Terminal:</span>
                <div className="flex items-center bg-[#07141F] rounded-lg p-0.5 border border-[#1677A8]/30">
                  {(['RTM', 'SIN', 'LAX', 'ANR'] as const).map((code) => (
                    <button
                      key={code}
                      onClick={() => setSelectedPortCode(code)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                        selectedPortCode === code
                          ? 'bg-[#1677A8] text-white shadow'
                          : 'text-[#A8B3BA] hover:text-white'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Dashboard Visual Switcher Tabs (Reacts to Form Selection!) */}
            <div className="bg-[#0D202D]/60 px-5 py-2.5 border-b border-[#1677A8]/20 flex items-center justify-between overflow-x-auto scrollbar-none font-mono text-xs">
              <div className="flex items-center gap-2">
                {INTEREST_OPTIONS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activePreviewTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActivePreviewTab(tab.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap text-xs ${
                        isActive
                          ? 'bg-[#1677A8] text-white font-bold shadow-md'
                          : 'text-[#A8B3BA] hover:text-white hover:bg-[#07141F]'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-2 text-[11px] text-[#54D68C] shrink-0 font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#54D68C] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#54D68C]" />
                </span>
                <span>LIVE RADAR SYNCED</span>
              </div>
            </div>

            {/* Dashboard Main Visual Canvas Area */}
            <div className="p-6 space-y-6 bg-gradient-to-b from-[#07141F] to-[#050E16]">
              
              {/* Dynamic Feature Banner based on active selection */}
              <div className="p-4 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-[10px] font-mono text-[#38BDF8] uppercase font-bold tracking-wider">
                    MODULE PREVIEW: {activePreviewTab.toUpperCase()}
                  </div>
                  <h3 className="text-base font-bold font-heading text-white">
                    {activePreviewTab === 'Vessel Operations' && 'Real-Time AIS Class-A Radar & ETA Trajectory Engine'}
                    {activePreviewTab === 'Cargo Tracking' && 'IoT Reefer Cold-Chain & OCR Gate Ingestion Telemetry'}
                    {activePreviewTab === 'Port Operations' && 'Synchronous Deepwater Berth Matrix & Crane Dispatch'}
                    {activePreviewTab === 'Analytics' && 'Predictive Turnaround Velocity & Dwell Cost Optimizer'}
                    {activePreviewTab === 'Other' && 'Unified Multi-Role Maritime Command & Control Hub'}
                  </h3>
                </div>
                <div className="shrink-0 font-mono text-right hidden sm:block">
                  <div className="text-[10px] text-[#A8B3BA]">PORT CALLS TODAY</div>
                  <div className="text-lg font-black text-[#54D68C]">
                    {selectedPortCode === 'RTM' ? '48 Vessels' : selectedPortCode === 'SIN' ? '82 Vessels' : selectedPortCode === 'LAX' ? '36 Vessels' : '42 Vessels'}
                  </div>
                </div>
              </div>

              {/* ──────────────────────────────────────────────────
                  VISUAL SUB-PANEL 1: VESSEL OPERATIONS VIEW
                 ────────────────────────────────────────────────── */}
              {activePreviewTab === 'Vessel Operations' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  
                  {/* AIS Vessel Cards in Active Radar */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    
                    <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3 relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Ship className="w-4 h-4 text-[#38BDF8]" />
                          <span className="font-bold text-white text-xs">CMA CGM ANTOINE (FR)</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#54D68C]/20 text-[#54D68C] font-mono font-bold">
                          Approaching • 14.8 kts
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
                        <div>
                          <div>ETA</div>
                          <strong className="text-white">16:45 UTC</strong>
                        </div>
                        <div>
                          <div>Draft</div>
                          <strong className="text-white">15.4m</strong>
                        </div>
                        <div>
                          <div>Capacity</div>
                          <strong className="text-[#38BDF8]">20,600 TEU</strong>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
                          <span>Berth Approach Confidence</span>
                          <span className="text-[#54D68C] font-bold">99.2%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#050E16] rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] w-[92%]" />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3 relative overflow-hidden">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Ship className="w-4 h-4 text-[#F59E0B]" />
                          <span className="font-bold text-white text-xs">MAERSK MC-KINNEY (DK)</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#1677A8]/30 text-[#38BDF8] font-mono font-bold">
                          Moored • Berth B-02
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-[#A8B3BA] pt-2 border-t border-[#1677A8]/20">
                        <div>
                          <div>GMPH</div>
                          <strong className="text-white">34.2 Moves/h</strong>
                        </div>
                        <div>
                          <div>Progress</div>
                          <strong className="text-[#54D68C]">1,840 / 2,400</strong>
                        </div>
                        <div>
                          <div>ETD</div>
                          <strong className="text-white">22:00 UTC</strong>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-[#A8B3BA]">
                          <span>Quayside Crane Loading</span>
                          <span className="text-[#54D68C] font-bold">76% Completed</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#050E16] rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#1677A8] to-[#54D68C] w-[76%]" />
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Simulated Radar Visual Strip */}
                  <div className="p-3.5 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 text-[#54D68C] animate-pulse" />
                      <span className="text-slate-300">VTS Channel 12 Active: Tug "Smit Rotterdam" synced</span>
                    </div>
                    <div className="text-[11px] text-[#38BDF8]">
                      Sea State: 0.8m Swell • Tide: +1.4m Flood
                    </div>
                  </div>

                </div>
              )}

              {/* ──────────────────────────────────────────────────
                  VISUAL SUB-PANEL 2: CARGO TRACKING VIEW
                 ────────────────────────────────────────────────── */}
              {activePreviewTab === 'Cargo Tracking' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-1">
                      <div className="text-[10px] font-mono text-[#A8B3BA]">SMART REEFER SENSORS</div>
                      <div className="text-xl font-bold text-[#54D68C] font-heading">2,480 Units</div>
                      <div className="text-[10px] text-slate-400">100% Temp In-Spec (-18.2°C)</div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-1">
                      <div className="text-[10px] font-mono text-[#A8B3BA]">GATE OCR VELOCITY</div>
                      <div className="text-xl font-bold text-[#38BDF8] font-heading">18.4s / Truck</div>
                      <div className="text-[10px] text-slate-400">420 Inbound Gate Passes/Hr</div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-1">
                      <div className="text-[10px] font-mono text-[#A8B3BA]">CUSTOMS PRE-CLEARED</div>
                      <div className="text-xl font-bold text-white font-heading">96.8%</div>
                      <div className="text-[10px] text-emerald-400">Green Lane Expedited</div>
                    </div>
                  </div>

                  {/* Container Item Telemetry Row */}
                  <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 font-mono text-xs space-y-2">
                    <div className="flex items-center justify-between text-[#38BDF8]">
                      <span className="font-bold">CONTAINER: MSKU-982410-7 (40ft High-Cube Reefer)</span>
                      <span className="text-[#54D68C] text-[10px] bg-[#54D68C]/15 px-2 py-0.5 rounded border border-[#54D68C]/30">
                        GPS &amp; Temp Active
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-[#A8B3BA] pt-1">
                      <div>Bay: <strong className="text-white">Block C-04-12</strong></div>
                      <div>Temp: <strong className="text-[#54D68C]">-18.4°C (Target -18)</strong></div>
                      <div>Dwell: <strong className="text-white">14.2 Hours</strong></div>
                      <div>Drayage: <strong className="text-sky-300">Carrier Assigned</strong></div>
                    </div>
                  </div>

                </div>
              )}

              {/* ──────────────────────────────────────────────────
                  VISUAL SUB-PANEL 3: PORT OPERATIONS VIEW
                 ────────────────────────────────────────────────── */}
              {activePreviewTab === 'Port Operations' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  
                  {/* Quayside Berth Allocation Matrix */}
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-[11px] text-[#A8B3BA]">
                      <span className="font-bold text-white uppercase">Quayside Deepwater Berth Matrix</span>
                      <span>Total Quay Length: 2,400m</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { berth: 'Berth 01', vessel: 'MSC Gülsün', len: '400m', status: 'Occupied', color: 'border-emerald-500/50 bg-emerald-950/20' },
                        { berth: 'Berth 02', vessel: 'Maersk Mc-Kinney', len: '399m', status: 'Occupied', color: 'border-emerald-500/50 bg-emerald-950/20' },
                        { berth: 'Berth 03', vessel: 'Reserved (16:45)', len: '400m', status: 'Reserved', color: 'border-sky-500/50 bg-sky-950/20' },
                        { berth: 'Berth 04', vessel: 'Open Window', len: '350m', status: 'Available', color: 'border-[#1677A8]/30 bg-[#050E16]' },
                      ].map((b) => (
                        <div key={b.berth} className={`p-3 rounded-xl border ${b.color} space-y-1`}>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-white">{b.berth}</span>
                            <span className="text-[#A8B3BA]">{b.len}</span>
                          </div>
                          <div className="text-xs font-bold text-slate-200 truncate">{b.vessel}</div>
                          <div className="text-[10px] text-[#54D68C]">{b.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Crane Productivity KPIs */}
                  <div className="p-4 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                    <div>
                      <div className="text-[10px] text-[#A8B3BA]">ACTIVE STS CRANES</div>
                      <div className="text-lg font-bold text-white">12 Gantry Cranes (32.4 Avg GMPH)</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#A8B3BA]">SHORE POWER (COLD IRONING)</div>
                      <div className="text-lg font-bold text-[#54D68C]">94% Vessels Plugged-In</div>
                    </div>
                  </div>

                </div>
              )}

              {/* ──────────────────────────────────────────────────
                  VISUAL SUB-PANEL 4: ANALYTICS VIEW
                 ────────────────────────────────────────────────── */}
              {activePreviewTab === 'Analytics' && (
                <div className="space-y-4 animate-in fade-in duration-300 font-mono text-xs">
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-0.5">
                      <div className="text-[10px] text-[#A8B3BA]">DWELL TIME REDUCTION</div>
                      <div className="text-xl font-bold text-[#54D68C] font-heading">-28.4%</div>
                      <div className="text-[10px] text-slate-400">vs. Legacy TOS</div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-0.5">
                      <div className="text-[10px] text-[#A8B3BA]">ANNUAL OPEX SAVED</div>
                      <div className="text-xl font-bold text-[#38BDF8] font-heading">$3.84M</div>
                      <div className="text-[10px] text-slate-400">Demurrage &amp; Fuel</div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-0.5">
                      <div className="text-[10px] text-[#A8B3BA]">YARD RESHUFFLE RATIO</div>
                      <div className="text-xl font-bold text-white font-heading">0.14</div>
                      <div className="text-[10px] text-emerald-400">Optimized Stacking</div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/30 space-y-0.5">
                      <div className="text-[10px] text-[#A8B3BA]">CO2 EMISSIONS AVOIDED</div>
                      <div className="text-xl font-bold text-[#A855F7] font-heading">-14,200t</div>
                      <div className="text-[10px] text-purple-300">IMO 2030 Aligned</div>
                    </div>
                  </div>

                  {/* Sparkline Graph Simulation */}
                  <div className="p-4 rounded-2xl bg-[#050E16] border border-[#1677A8]/30 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#A8B3BA]">
                      <span className="font-bold text-white">Turnaround Velocity Trend (Last 30 Days)</span>
                      <span className="text-[#54D68C]">↑ +18.2% Velocity</span>
                    </div>
                    <div className="h-16 flex items-end gap-1.5 pt-2">
                      {[40, 45, 48, 52, 58, 62, 65, 70, 74, 82, 85, 92, 88, 95, 98].map((val, idx) => (
                        <div key={idx} className="flex-1 bg-[#1677A8]/40 hover:bg-[#54D68C] transition-all rounded-t-sm" style={{ height: `${val}%` }} />
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* ──────────────────────────────────────────────────
                  VISUAL SUB-PANEL 5: OTHER / FULL SUITE
                 ────────────────────────────────────────────────── */}
              {activePreviewTab === 'Other' && (
                <div className="space-y-4 animate-in fade-in duration-300 font-mono text-xs">
                  <div className="p-5 rounded-2xl bg-[#0D202D] border border-[#1677A8]/40 space-y-3">
                    <div className="flex items-center gap-2 text-[#54D68C] font-bold">
                      <Cpu className="w-4 h-4" />
                      <span>Custom API &amp; Digital Twin Integration</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      PORTFLOW integrates seamlessly with legacy TOS systems (Navis N4, Tideworks, Cosmos), automated OCR gate kiosks, AIS coastal repeaters, and ERP databases through high-concurrency GraphQL and REST webhooks.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 text-[10px]">
                      {['UN/EDIFACT EDI 310', 'EDI 301', 'EDI 214', 'OpenTelemetry', 'PostGIS Digital Twin', 'Kafka Message Bus'].map((tag) => (
                        <span key={tag} className="px-2 py-1 rounded bg-[#050E16] border border-[#1677A8]/30 text-[#38BDF8]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Real-time Telemetry Status Footer inside visual */}
              <div className="pt-4 border-t border-[#1677A8]/20 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#A8B3BA]">
                <div className="flex items-center gap-3">
                  <span className="text-white font-bold">TELEMETRY INGESTION:</span>
                  <span className="text-[#54D68C]">250ms (Dual AIS Gateway)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#54D68C]" />
                  <span>SLA AVAILABILITY: 99.98%</span>
                </div>
              </div>

            </div>

          </div>

          {/* ─────────────────────────────────────────────────────────────
              3. B2B CONVERSION ENHANCERS: WHAT YOU GET IN THE DEMO
          ───────────────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#1677A8]/20 border border-[#1677A8]/40 flex items-center justify-center text-[#38BDF8]">
                <Calendar className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white font-heading">1-on-1 Tailored Walkthrough</h4>
              <p className="text-xs text-[#A8B3BA] leading-relaxed">
                Review your terminal layout, crane assets, and gate throughput with a Principal Maritime Solutions Architect.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#54D68C]/20 border border-[#54D68C]/40 flex items-center justify-center text-[#54D68C]">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white font-heading">Custom ROI Benchmark</h4>
              <p className="text-xs text-[#A8B3BA] leading-relaxed">
                Receive an immediate forecast on demurrage savings, dwell time compression, and quay capacity unlock.
              </p>
            </div>

          </div>

          {/* Customer Quote / Social Proof Testimonial Card */}
          <div className="p-6 rounded-2xl bg-[#07141F] border border-[#1677A8]/40 space-y-4">
            <div className="flex items-center gap-1 text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Sparkles key={i} className="w-3.5 h-3.5 fill-[#F59E0B]" />
              ))}
            </div>

            <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
              "PORTFLOW gave our operations room a single source of truth across all 6 deepwater berths. We compressed our average vessel anchorage wait time by 28% and eliminated quayside communication breakdowns entirely."
            </p>

            <div className="flex items-center justify-between border-t border-[#1677A8]/20 pt-3 text-xs font-mono">
              <div>
                <div className="font-bold text-white">Capt. J. Van Der Meer</div>
                <div className="text-[10px] text-[#A8B3BA]">Director of Marine Terminal Operations • North Sea Hub</div>
              </div>
              <div className="px-2.5 py-1 rounded bg-[#54D68C]/15 border border-[#54D68C]/30 text-[#54D68C] text-[10px] font-bold">
                +28% Berth Velocity
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. ENTERPRISE SECURITY & COMPLIANCE BADGES
      ───────────────────────────────────────────────────────────── */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#07141F] border border-[#1677A8]/40 text-center space-y-6">
        <div className="space-y-1 max-w-xl mx-auto">
          <div className="text-xs font-mono text-[#38BDF8] uppercase font-bold tracking-wider">
            ENTERPRISE MARITIME ASSURANCE
          </div>
          <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
            Engineered for Mission-Critical 24/7/365 Port Infrastructure
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-[#A8B3BA]">
          <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1">
            <ShieldCheck className="w-5 h-5 text-[#54D68C] mx-auto" />
            <div className="font-bold text-white">SOC 2 Type II</div>
            <div className="text-[10px]">Audited &amp; Compliant</div>
          </div>

          <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1">
            <Lock className="w-5 h-5 text-[#38BDF8] mx-auto" />
            <div className="font-bold text-white">ISO 27001</div>
            <div className="text-[10px]">Information Security</div>
          </div>

          <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1">
            <Cpu className="w-5 h-5 text-[#F59E0B] mx-auto" />
            <div className="font-bold text-white">Navis N4 &amp; TOS</div>
            <div className="text-[10px]">Bi-Directional Sync</div>
          </div>

          <div className="p-4 rounded-xl bg-[#050E16] border border-[#1677A8]/20 space-y-1">
            <Globe className="w-5 h-5 text-[#A855F7] mx-auto" />
            <div className="font-bold text-white">IMO &amp; UN/EDIFACT</div>
            <div className="text-[10px]">Standardized Messaging</div>
          </div>
        </div>
      </section>

    </div>
  );
};
