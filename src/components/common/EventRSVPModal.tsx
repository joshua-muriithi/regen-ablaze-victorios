import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Clock, CheckCircle2, Sparkles, User, Mail, Phone, Users } from 'lucide-react';
import { EventItem, EventRSVPData } from '../../types';
import { submitEventRSVP } from '../../lib/supabase/database';
import { AblazeEmblem } from '../brand/Logo';

interface EventRSVPModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccessRSVP?: (rsvp: EventRSVPData) => void;
}

export const EventRSVPModal: React.FC<EventRSVPModalProps> = ({
  event,
  isOpen,
  onClose,
  onSuccessRSVP
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    attendeesCount: 1,
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const rsvpPayload: EventRSVPData = {
      eventId: event.id,
      eventTitle: event.title,
      ...formData
    };

    await submitEventRSVP(rsvpPayload);

    setIsSubmitting(false);
    setSubmitted(true);
    if (onSuccessRSVP) {
      onSuccessRSVP(rsvpPayload);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      attendeesCount: 1,
      notes: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div 
        id="rsvp-modal-backdrop" 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
        onClick={handleResetAndClose}
      >
        <motion.div
          id="rsvp-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-white dark:bg-[#1C1A24] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden my-8"
        >
          {/* Header */}
          <div className="relative px-6 py-5 bg-gradient-to-r from-[#4B3B72] via-[#B5122B] to-[#17151C] text-white">
            <button
              onClick={handleResetAndClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white/90 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-start justify-between pr-8">
              <div>
                <div className="flex items-center gap-1.5 text-[#FBD560] text-[11px] font-bold tracking-widest uppercase mb-1">
                  <Sparkles size={13} />
                  <span>Event Registration</span>
                </div>

                <h3 className="text-xl font-bold font-['Cinzel'] leading-tight line-clamp-2">
                  {event.title}
                </h3>
              </div>
              <div className="shrink-0 bg-black/20 p-1.5 rounded-lg backdrop-blur-sm border border-white/10 ml-3">
                <AblazeEmblem size={40} theme="dark" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-purple-100/90 mt-3 pt-3 border-t border-white/15">
              <span className="flex items-center gap-1">
                <Calendar size={13} className="text-[#FBD560]" />
                {event.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-[#FBD560]" />
                {event.time}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={13} className="text-[#FBD560]" />
                {event.venueName}
              </span>
            </div>
          </div>

          <div className="p-6">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 size={36} />
                </div>
                <h4 className="text-2xl font-bold font-['Cinzel'] text-[#17151C] dark:text-white">
                  Seat Reserved!
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 max-w-sm mx-auto">
                  Thank you, <strong className="text-[#B5122B]">{formData.fullName}</strong>. We have registered <strong className="text-[#4B3B72] dark:text-purple-300">{formData.attendeesCount} attendee(s)</strong> for this encounter. We look forward to fellowshiping with you!
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleResetAndClose}
                    className="w-full py-3 px-6 bg-[#B5122B] hover:bg-[#D71935] text-white font-bold rounded-xl shadow-md transition-colors font-['Outfit'] tracking-wide uppercase text-xs"
                  >
                    Done & Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Grace Wanjiku"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/40 focus:border-[#B5122B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Phone Number (Kenya/Intl) *
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="tel"
                        required
                        placeholder="07XX XXX XXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/40 focus:border-[#B5122B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/40 focus:border-[#B5122B]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Number of Attendees Coming With You
                  </label>
                  <div className="relative">
                    <Users size={16} className="absolute left-3 top-3 text-gray-400" />
                    <select
                      value={formData.attendeesCount}
                      onChange={(e) => setFormData({ ...formData, attendeesCount: parseInt(e.target.value) || 1 })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/40 focus:border-[#B5122B]"
                    >
                      <option value={1}>1 Person (Just Me)</option>
                      <option value={2}>2 People (Couple / Friend)</option>
                      <option value={3}>3 People (Small Group / Family)</option>
                      <option value={4}>4 People (Family)</option>
                      <option value={5}>5+ People (Group)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Prayer Request or Special Needs (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Let us know if you need specific prayer or have accessibility requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F7F5FA] dark:bg-black/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5122B]/40 focus:border-[#B5122B]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-6 bg-gradient-to-r from-[#B5122B] to-[#D71935] hover:from-[#9c0f24] hover:to-[#B5122B] text-white font-bold rounded-xl shadow-lg shadow-red-900/20 transition-all font-['Outfit'] tracking-wider uppercase text-xs disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Processing Registration...</span>
                    ) : (
                      <>
                        <span>Confirm Free Registration</span>
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-gray-400 mt-2">
                    Entry is 100% Free. RSVP helps our Ushering & Protocol team prepare adequate seating.
                  </p>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
