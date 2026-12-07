import React, { useState, useEffect } from 'react';
import { 
  X, 
  Send, 
  CheckCircle2, 
  Building2, 
  Ship, 
  Anchor, 
  Grid3X3, 
  BarChart3, 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import { PortflowLogo } from './PortflowLogo';
import { ViewTab } from '../types';

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  setCurrentTab?: (tab: ViewTab) => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({
  isOpen,
  onClose,
  setCurrentTab
}) => {
  const [step, setStep] = useState<number>(1);
  const [role, setRole] = useState<string>('port-operator');
  const [volume, setVolume] = useState<string>('1m-3m');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'vessel-jit',
    'berth-scheduling',
    'yard-optimization'
  ]);
  const [formData, setFormData] = useState({
    name: 'Capt. Johannes Visser',
    email: 'j.visser@portofrotterdam.example',
    organization: 'Port of Rotterdam Authority',
    phone: '+31 10 491 8000',
    preferredDate: '2026-08-28',
    notes: 'Interested in evaluating JIT vessel arrival coordination with automated deepwater berth scheduling and TOS integration.'
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(i => i !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#07141F] border border-[#1677A8]/60 rounded-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-6 bg-[#0D202D] border-b border-[#1677A8]/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PortflowLogo variant="monogram" size="sm" />
            <div>
              <div className="flex items-center gap-2">
                <h3 id="demo-modal-title" className="text-lg font-bold font-heading text-white">
                  Request an Enterprise PORTFLOW Demo
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#54D68C]/20 border border-[#54D68C]/40 text-[#54D68C] text-[10px] font-mono font-bold">
                  Live Sandbox
                </span>
              </div>
              <p className="text-xs text-[#A8B3BA]">
                Tailored 1-on-1 operational walkthrough with a maritime solutions architect
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close demo request dialog"
            className="p-2 rounded-lg text-[#A8B3BA] hover:text-white hover:bg-[#07141F] transition-colors focus:ring-2 focus:ring-[#54D68C]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Content */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Step 1: Role & Organization Profile */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-[#54D68C] block uppercase tracking-wider">
                1. Select Your Primary Operational Domain
              </span>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="radiogroup" aria-label="Operational Domain">
                {[
                  { id: 'port-operator', label: 'Port Operator', sub: 'Harbor & Berths', icon: Anchor },
                  { id: 'shipping-line', label: 'Shipping Company', sub: 'Fleet & JIT', icon: Ship },
                  { id: 'logistics', label: 'Logistics Provider', sub: 'Yard & Intermodal', icon: Grid3X3 },
                  { id: 'tech-partner', label: 'Marine Tech', sub: 'IoT & Telemetry', icon: Zap }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setRole(item.id)}
                      className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0D202D] border-[#54D68C] ring-1 ring-[#54D68C]'
                          : 'bg-[#0A1B28]/60 border-[#1677A8]/30 hover:border-[#1677A8]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-2 ${isSelected ? 'text-[#54D68C]' : 'text-[#38BDF8]'}`} aria-hidden="true" />
                      <div>
                        <span className="text-xs font-bold text-white block">{item.label}</span>
                        <span className="text-[10px] text-[#A8B3BA]">{item.sub}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Annual Terminal Throughput Scoping */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-[#38BDF8] block uppercase tracking-wider">
                2. Annual Container / Fleet Scope
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono" role="radiogroup" aria-label="Annual Container Volume">
                {[
                  { id: 'under-500k', label: '< 500K TEU', desc: 'Regional Port' },
                  { id: '500k-1m', label: '500K - 1M TEU', desc: 'Medium Terminal' },
                  { id: '1m-3m', label: '1M - 3M TEU', desc: 'Major Hub' },
                  { id: '3m-plus', label: '3M+ TEU', desc: 'Mega Gateway' }
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={volume === v.id}
                    onClick={() => setVolume(v.id)}
                    className={`p-2.5 rounded-lg border text-center transition-all ${
                      volume === v.id
                        ? 'bg-[#1677A8] border-[#38BDF8] text-white font-bold'
                        : 'bg-[#0A1B28]/40 border-[#1677A8]/20 text-[#A8B3BA] hover:text-white'
                    }`}
                  >
                    <span className="block text-xs">{v.label}</span>
                    <span className="block text-[9px] opacity-75">{v.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Contact & Scheduling Details */}
            <div className="space-y-4 pt-2 border-t border-[#1677A8]/30">
              <span className="text-xs font-mono font-bold text-white block uppercase tracking-wider">
                3. Enterprise Contact & Demo Details
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-demo-name" className="text-[11px] font-mono text-[#A8B3BA] block mb-1">
                    Full Name & Title <span className="text-[#54D68C]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#1677A8] absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="modal-demo-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-white text-xs focus:outline-none focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-demo-email" className="text-[11px] font-mono text-[#A8B3BA] block mb-1">
                    Work Email <span className="text-[#54D68C]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#1677A8] absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="modal-demo-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-white text-xs focus:outline-none focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-demo-org" className="text-[11px] font-mono text-[#A8B3BA] block mb-1">
                    Port Authority / Organization <span className="text-[#54D68C]">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#1677A8] absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="modal-demo-org"
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-white text-xs focus:outline-none focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-demo-date" className="text-[11px] font-mono text-[#A8B3BA] block mb-1">
                    Target Demo Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#1677A8] absolute left-3 top-3" aria-hidden="true" />
                    <input
                      id="modal-demo-date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-white text-xs focus:outline-none focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="modal-demo-notes" className="text-[11px] font-mono text-[#A8B3BA] block mb-1">
                  Operational Requirements / TOS Systems
                </label>
                <textarea
                  id="modal-demo-notes"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-[#0D202D] border border-[#1677A8]/40 text-white text-xs focus:outline-none focus:border-[#54D68C] focus:ring-1 focus:ring-[#54D68C] resize-none"
                />
              </div>
            </div>

            {/* Submit & Trust Banner */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#54D68C] hover:bg-[#48be7c] text-black font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#54D68C]/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Provisioning Custom Terminal Sandbox...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Schedule Enterprise Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-[#A8B3BA]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#54D68C]" />
                  <span>ISO 27001 & SOC 2 Type II</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>No TOS Disruption</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  <span>Global 24/7 SLA</span>
                </span>
              </div>
            </div>

          </form>
        ) : (
          /* Confirmation State */
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#54D68C]/20 border-2 border-[#54D68C] flex items-center justify-center text-[#54D68C] mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading text-white">
                Demo Request Confirmed!
              </h3>
              <p className="text-sm text-[#A8B3BA] max-w-md mx-auto">
                Thank you, <strong className="text-white">{formData.name}</strong>. A dedicated PORTFLOW Maritime Solutions Architect has been assigned to <strong className="text-white">{formData.organization}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0D202D] border border-[#1677A8]/40 max-w-md mx-auto text-left space-y-2 text-xs font-mono">
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Target Date:</span>
                <span className="text-white">{formData.preferredDate} (Calendar invite sent)</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Operational Scope:</span>
                <span className="text-[#54D68C] uppercase">{role} • {volume}</span>
              </div>
              <div className="flex justify-between text-[#A8B3BA]">
                <span>Sandbox Provisioning:</span>
                <span className="text-[#38BDF8]">Live Cloud Environment Ready</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                onClick={() => {
                  onClose();
                  if (setCurrentTab) setCurrentTab('vessels');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#54D68C] hover:bg-[#48be7c] text-black font-semibold text-xs flex items-center gap-1.5 transition-all"
              >
                <span>Launch Interactive Vessel Radar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/40 text-white text-xs font-medium transition-colors"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
