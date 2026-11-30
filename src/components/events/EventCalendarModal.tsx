import React, { useEffect } from 'react';
import { Calendar, X } from 'lucide-react';
import { EventItem } from '../../types';
import { EventScheduleCalendar } from './EventScheduleCalendar';

interface EventCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: EventItem[];
  onViewEventDetails: (event: EventItem) => void;
  onSelectEventForRSVP: (event: EventItem) => void;
}

export const EventCalendarModal: React.FC<EventCalendarModalProps> = ({
  isOpen,
  onClose,
  events,
  onViewEventDetails,
  onSelectEventForRSVP,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="events-calendar-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#17151C] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B5122B] text-white flex items-center justify-center shrink-0">
              <Calendar size={18} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold font-['Cinzel'] tracking-wide">
                Events Calendar
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close calendar"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          <EventScheduleCalendar
            events={events}
            mode="public"
            onViewEventDetails={(event) => {
              onClose();
              onViewEventDetails(event);
            }}
            onSelectEventForRSVP={(event) => {
              onClose();
              onSelectEventForRSVP(event);
            }}
          />
        </div>
      </div>
    </div>
  );
};
