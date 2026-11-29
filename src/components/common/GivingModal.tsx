import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Heart, Shield, Landmark, Smartphone, Sparkles, CheckCircle2, ChevronDown } from 'lucide-react';
import { GIVING_CHANNELS } from '../../data/mockData';
import { submitGivingRecord } from '../../lib/supabase/database';
import { AblazeEmblem } from '../brand/Logo';

interface GivingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GivingModal: React.FC<GivingModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'mpesa' | 'bank'>('mpesa');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [purpose, setPurpose] = useState<'general' | 'crusades' | 'children' | 'beyond-wedding'>('general');

  // Confirmation record state
  const [showLogForm, setShowLogForm] = useState(false);
  const [giverName, setGiverName] = useState('');
  const [giverPhone, setGiverPhone] = useState('');
  const [giverAmount, setGiverAmount] = useState('');
  const [giverTxRef, setGiverTxRef] = useState('');
  const [loggedSuccess, setLoggedSuccess] = useState(false);
  const [isLogging, setIsLogging] = useState(false);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleRecordTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLogging(true);
    await submitGivingRecord({
      fullName: giverName,
      phone: giverPhone,
      amount: parseFloat(giverAmount) || undefined,
      channel: activeTab === 'mpesa' ? 'mpesa_paybill' : 'bank_transfer',
      purpose: purpose,
      transactionRef: giverTxRef
    });
    setIsLogging(false);
    setLoggedSuccess(true);
    setTimeout(() => {
      setLoggedSuccess(false);
      setShowLogForm(false);
      setGiverTxRef('');
      setGiverAmount('');
    }, 3500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        id="giving-modal-backdrop" 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          id="giving-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl bg-white dark:bg-[#1C1A24] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden my-8"
        >
          {/* Header Banner with Ablaze Glow */}
          <div className="relative px-6 pt-6 pb-5 bg-gradient-to-r from-[#B5122B] via-[#4B3B72] to-[#17151C] text-white">
            <button
              id="giving-modal-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white/90 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="flex items-start justify-between pr-10">
              <div>
                <div className="flex items-center gap-2 text-[#FBD560] text-xs font-bold tracking-widest uppercase mb-1">
                  <Sparkles size={14} />
                  <span>Partner With the Vision</span>
                </div>

                <h3 className="text-2xl font-bold font-['Cinzel'] tracking-wide">
                  Support the Mission
                </h3>
              </div>
              <div className="shrink-0 bg-black/20 p-2 rounded-xl backdrop-blur-sm border border-white/10">
                <AblazeEmblem size={44} theme="dark" />
              </div>
            </div>
            <p className="text-xs text-purple-100/90 mt-1 max-w-md">
              "Your support helps us reach communities, support children, serve those in need, and spread the Gospel across Kenya and beyond."
            </p>

            {/* Purpose Selector */}
            <div className="mt-4 pt-3 border-t border-white/15">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-purple-200 block mb-2">
                Select Giving Initiative:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                {[
                  { id: 'general', label: 'Ministry General' },
                  { id: 'crusades', label: 'Crusades & Missions' },
                  { id: 'children', label: 'Children\'s Charity' },
                  { id: 'beyond-wedding', label: 'Family Seminars' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPurpose(item.id as any)}
                    className={`py-1.5 px-2 rounded-lg text-center transition-all font-medium text-[11px] ${
                      purpose === item.id 
                        ? 'bg-white text-[#B5122B] font-bold shadow-sm' 
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Tabs */}
          <div className="p-6">
            <div className="flex border-b border-gray-100 dark:border-gray-800 mb-6">
              <button
                id="giving-tab-mpesa"
                onClick={() => setActiveTab('mpesa')}
                className={`flex-1 pb-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                  activeTab === 'mpesa'
                    ? 'border-[#B5122B] text-[#B5122B] dark:text-red-400'
                    : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400'
                }`}
              >
                <Smartphone size={18} />
                M-Pesa (Kenya)
              </button>
              <button
                id="giving-tab-bank"
                onClick={() => setActiveTab('bank')}
                className={`flex-1 pb-3 text-sm font-semibold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                  activeTab === 'bank'
                    ? 'border-[#4B3B72] text-[#4B3B72] dark:text-purple-300'
                    : 'border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400'
                }`}
              >
                <Landmark size={18} />
                Bank Transfer
              </button>
            </div>

            {/* M-Pesa Options */}
            {activeTab === 'mpesa' && (
              <div className="space-y-4">
                {/* Paybill Card */}
                <div className="p-4 rounded-xl bg-[#F7F5FA] dark:bg-white/5 border border-purple-100 dark:border-purple-900/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4B3B72] dark:text-purple-300">
                      Option 1: Safaricom M-Pesa Paybill
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full">
                      Instant
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                    <div className="p-3 bg-white dark:bg-[#17151C] rounded-lg border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-500 block uppercase">Business / Paybill No:</span>
                        <span className="font-mono text-base font-extrabold text-[#17151C] dark:text-white">
                          {GIVING_CHANNELS.mpesaPaybill.businessNumber}
                        </span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(GIVING_CHANNELS.mpesaPaybill.businessNumber, 'paybill')}
                        className="p-2 text-gray-400 hover:text-[#B5122B] transition-colors"
                        title="Copy Paybill"
                      >
                        {copiedKey === 'paybill' ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                      </button>
                    </div>

                    <div className="p-3 bg-white dark:bg-[#17151C] rounded-lg border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-500 block uppercase">Account No:</span>
                        <span className="font-mono text-base font-extrabold text-[#17151C] dark:text-white">
                          {GIVING_CHANNELS.mpesaPaybill.accountNumber}
                        </span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(GIVING_CHANNELS.mpesaPaybill.accountNumber, 'accNo')}
                        className="p-2 text-gray-400 hover:text-[#B5122B] transition-colors"
                        title="Copy Account Number"
                      >
                        {copiedKey === 'accNo' ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
                    Account Name: <strong className="text-gray-800 dark:text-gray-200">{GIVING_CHANNELS.mpesaPaybill.accountName}</strong>
                  </p>
                </div>

                {/* Buy Goods / Till Card */}
                <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                      Option 2: M-Pesa Buy Goods (Till Number)
                    </span>
                    <span className="text-[10px] bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-200 font-semibold px-2 py-0.5 rounded-full">
                      Zero Sender Fee
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#17151C] rounded-lg border border-amber-100 dark:border-gray-800 flex items-center justify-between mt-2">
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase">Till Number:</span>
                      <span className="font-mono text-lg font-black text-[#D6A72C]">
                        {GIVING_CHANNELS.mpesaTill.tillNumber}
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(GIVING_CHANNELS.mpesaTill.tillNumber, 'till')}
                      className="p-2 text-gray-400 hover:text-[#D6A72C] transition-colors"
                      title="Copy Till Number"
                    >
                      {copiedKey === 'till' ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                    </button>
                  </div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-2">
                    Store Name: <strong className="text-gray-800 dark:text-gray-200">{GIVING_CHANNELS.mpesaTill.storeName}</strong>
                  </p>
                </div>
              </div>
            )}

            {/* Bank Transfer Options */}
            {activeTab === 'bank' && (
              <div className="space-y-4">
                {GIVING_CHANNELS.bankAccounts.map((bank, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl bg-[#F7F5FA] dark:bg-white/5 border border-gray-100 dark:border-gray-800"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase text-[#4B3B72] dark:text-purple-300">
                        {bank.bankName}
                      </span>
                      <span className="text-[11px] text-gray-500">Branch: {bank.branch}</span>
                    </div>

                    <div className="p-3 bg-white dark:bg-[#17151C] rounded-lg border border-gray-100 dark:border-gray-800 flex items-center justify-between mt-2">
                      <div>
                        <span className="text-[10px] text-gray-500 block uppercase">Account Number:</span>
                        <span className="font-mono text-base font-extrabold text-[#17151C] dark:text-white">
                          {bank.accountNumber}
                        </span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(bank.accountNumber, `bank-${index}`)}
                        className="p-2 text-gray-400 hover:text-[#4B3B72] transition-colors"
                        title="Copy Account"
                      >
                        {copiedKey === `bank-${index}` ? <Check size={18} className="text-emerald-600" /> : <Copy size={18} />}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-500 mt-2">
                      <span>Name: <strong className="text-gray-800 dark:text-gray-200">{bank.accountName}</strong></span>
                      <span>SWIFT: <strong className="font-mono">{bank.swiftCode}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Optional Transaction Record Log (Connected to Supabase DB) */}
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              {!showLogForm ? (
                <button
                  onClick={() => setShowLogForm(true)}
                  className="w-full py-2 px-3 rounded-xl bg-[#F7F5FA] dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 text-xs font-semibold flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <Sparkles size={13} className="text-[#D6A72C]" />
                    <span>Already sent via M-Pesa / Bank? Notify Church Office</span>
                  </span>
                  <ChevronDown size={14} />
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-[#4B3B72] dark:text-purple-300">
                      Record Gift Confirmation
                    </span>
                    <button 
                      onClick={() => setShowLogForm(false)}
                      className="text-gray-400 hover:text-gray-600 text-xs"
                    >
                      Cancel
                    </button>
                  </div>

                  {loggedSuccess ? (
                    <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      <span>Thank you! Your giving confirmation was recorded.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleRecordTransaction} className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Your Name (Optional)"
                          value={giverName}
                          onChange={(e) => setGiverName(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/30"
                        />
                        <input
                          type="text"
                          placeholder="Phone / WhatsApp"
                          value={giverPhone}
                          onChange={(e) => setGiverPhone(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/30"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="number"
                          placeholder="Amount (KES)"
                          value={giverAmount}
                          onChange={(e) => setGiverAmount(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/30"
                        />
                        <input
                          type="text"
                          required
                          placeholder="M-Pesa Reference (e.g. RK982X...)"
                          value={giverTxRef}
                          onChange={(e) => setGiverTxRef(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs bg-white dark:bg-black/30 font-mono uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isLogging}
                        className="w-full py-2 bg-[#4B3B72] hover:bg-[#3d2f5e] text-white font-bold rounded-lg text-xs tracking-wider uppercase transition-colors"
                      >
                        {isLogging ? 'Submitting...' : 'Submit Transaction Confirmation'}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Biblical Encouragement & Trust Badge */}
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center gap-1.5 text-[#B5122B]">
                <Heart size={15} />
                <span className="font-medium">2 Corinthians 9:7</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Shield size={14} />
                <span>Verified Ministry Account</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
