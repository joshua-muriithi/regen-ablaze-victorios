import React, { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Info,
  Plus,
  Edit3,
  Trash2,
} from 'lucide-react';
import { EventItem } from '../../types';
import {
  EVENT_CATEGORY_META,
  getCalendarGridDays,
  parseEventDate,
  toISODateKey,
} from '../../utils/eventCalendar';

interface EventScheduleCalendarProps {
  events: EventItem[];
  mode?: 'public' | 'admin';
  onViewEventDetails?: (event: EventItem) => void;
  onSelectEventForRSVP?: (event: EventItem) => void;
  onCreateEventOnDate?: (isoDate: string) => void;
  onEditEvent?: (event: EventItem) => void;
  onDeleteEvent?: (event: EventItem) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const EventScheduleCalendar: React.FC<EventScheduleCalendarProps> = ({
  events,
  mode = 'public',
  onViewEventDetails,
  onSelectEventForRSVP,
  onCreateEventOnDate,
  onEditEvent,
  onDeleteEvent,
}) => {
  const isDark = mode === 'admin';
  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => toISODateKey(today), [today]);

  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [categoryFilter, setCategoryFilter] = useState<'all' | EventItem['category']>('all');

  const filteredEvents = useMemo(() => {
    if (categoryFilter === 'all') return events;
    return events.filter((ev) => ev.category === categoryFilter);
  }, [events, categoryFilter]);

  // Group events by YYYY-MM-DD key
  const { eventsByDay, unscheduledEvents } = useMemo(() => {
    const map: Record<string, EventItem[]> = {};
    const unscheduled: EventItem[] = [];

    for (const ev of filteredEvents) {
      const parsed = parseEventDate(ev);
      if (parsed) {
        const key = toISODateKey(parsed);
        if (!map[key]) map[key] = [];
        map[key].push(ev);
      } else {
        unscheduled.push(ev);
      }
    }

    return { eventsByDay: map, unscheduledEvents: unscheduled };
  }, [filteredEvents]);

  const gridDays = useMemo(
    () => getCalendarGridDays(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const monthLabel = useMemo(() => {
    return new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewYear, viewMonth]);

  const selectedDateLabel = useMemo(() => {
    const [y, m, d] = selectedDateKey.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    return dt.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [selectedDateKey]);

  const selectedDayEvents = eventsByDay[selectedDateKey] || [];

  // Events occurring in the currently viewed month
  const monthEvents = useMemo(() => {
    const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`;
    const list: { isoKey: string; event: EventItem }[] = [];
    const entries = Object.entries(eventsByDay) as [string, EventItem[]][];
    entries.forEach(([key, items]) => {
      if (key.startsWith(monthPrefix)) {
        items.forEach((event) => list.push({ isoKey: key, event }));
      }
    });
    return list.sort((a, b) => a.isoKey.localeCompare(b.isoKey));
  }, [eventsByDay, viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleGoToToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDateKey(todayKey);
  };

  const handleSelectDay = (isoKey: string, cellDate: Date, inCurrentMonth: boolean) => {
    setSelectedDateKey(isoKey);
    if (!inCurrentMonth) {
      setViewYear(cellDate.getFullYear());
      setViewMonth(cellDate.getMonth());
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Month Controls & Category Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-black/40 border-purple-900/60 text-gray-200 hover:bg-purple-900/40'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'bg-black/40 border-purple-900/60 text-gray-200 hover:bg-purple-900/40'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <h3
            className={`text-lg sm:text-xl font-bold tracking-tight tabular-nums ${
              isDark ? 'text-white' : "font-['Cinzel'] text-[#17151C]"
            }`}
          >
            {monthLabel}
          </h3>

          <button
            type="button"
            onClick={handleGoToToday}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-purple-950/60 border-purple-800/50 text-purple-200 hover:bg-purple-900/60'
                : 'bg-[#F7F5FA] border-gray-200 text-[#4B3B72] hover:bg-purple-50'
            }`}
          >
            Today
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className={`flex items-center gap-1 p-1 rounded-xl border overflow-x-auto ${
            isDark
              ? 'bg-black/40 border-purple-900/50'
              : 'bg-[#F7F5FA] border-gray-200/80'
          }`}
        >
          {[
            { id: 'all', label: 'All' },
            { id: 'worship', label: 'Worship' },
            { id: 'fellowship', label: 'Fellowship' },
            { id: 'crusade', label: 'Missions' },
            { id: 'family', label: 'Family' },
            { id: 'conference', label: 'Conference' },
          ].map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? isDark
                      ? 'bg-[#B5122B] text-white'
                      : 'bg-[#17151C] text-[#FBD560]'
                    : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendar Split: 7-Col Grid + Selected Day Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Month Grid */}
        <div
          className={`lg:col-span-8 rounded-2xl border overflow-hidden ${
            isDark
              ? 'bg-[#14101E] border-purple-900/40'
              : 'bg-white border-gray-200'
          }`}
        >
          {/* Weekday Headers */}
          <div
            className={`grid grid-cols-7 border-b text-center py-2.5 text-[11px] font-bold uppercase tracking-wider ${
              isDark
                ? 'bg-[#1B1528] border-purple-900/40 text-purple-300'
                : 'bg-[#F7F5FA] border-gray-200 text-gray-500'
            }`}
          >
            {WEEKDAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* 42 Day Cells */}
          <div className="grid grid-cols-7">
            {gridDays.map((cell, index) => {
              const dayEvents = eventsByDay[cell.isoKey] || [];
              const isSelected = selectedDateKey === cell.isoKey;
              const borderRight = (index + 1) % 7 !== 0;
              const borderBottom = index < 35;

              return (
                <button
                  key={cell.isoKey}
                  type="button"
                  onClick={() => handleSelectDay(cell.isoKey, cell.date, cell.inCurrentMonth)}
                  className={`min-h-[68px] sm:min-h-[92px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-colors relative focus-visible:outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-[#B5122B] ${
                    borderRight
                      ? isDark
                        ? 'border-r border-purple-900/30'
                        : 'border-r border-gray-100'
                      : ''
                  } ${
                    borderBottom
                      ? isDark
                        ? 'border-b border-purple-900/30'
                        : 'border-b border-gray-100'
                      : ''
                  } ${
                    isSelected
                      ? isDark
                        ? 'bg-purple-900/40 ring-1 ring-inset ring-[#D6A72C]'
                        : 'bg-purple-50/90 ring-1 ring-inset ring-[#4B3B72]'
                      : cell.inCurrentMonth
                      ? isDark
                        ? 'hover:bg-white/5'
                        : 'hover:bg-gray-50/80'
                      : isDark
                      ? 'bg-black/25 opacity-45 hover:opacity-75'
                      : 'bg-gray-50/60 text-gray-400 hover:bg-gray-100/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs font-bold tabular-nums w-6 h-6 rounded-full flex items-center justify-center ${
                        cell.isToday
                          ? 'bg-[#B5122B] text-white'
                          : isSelected
                          ? isDark
                            ? 'text-[#FBD560]'
                            : 'text-[#4B3B72]'
                          : isDark
                          ? 'text-gray-200'
                          : 'text-gray-800'
                      }`}
                    >
                      {cell.dayNumber}
                    </span>

                    {dayEvents.length > 0 && (
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          isDark ? 'text-[#D6A72C]' : 'text-[#B5122B]'
                        }`}
                      >
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  {/* Event Markers inside Cell */}
                  <div className="space-y-1 mt-1 w-full">
                    {dayEvents.slice(0, 2).map((ev) => {
                      const meta = EVENT_CATEGORY_META[ev.category] || EVENT_CATEGORY_META.worship;
                      return (
                        <div
                          key={ev.id}
                          className={`hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold truncate ${
                            isDark
                              ? 'bg-black/50 text-gray-100 border border-purple-800/40'
                              : 'bg-[#F7F5FA] text-gray-800 border border-gray-200/80'
                          }`}
                          title={ev.title}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dotClass}`} />
                          <span className="truncate">{ev.title}</span>
                        </div>
                      );
                    })}

                    {/* Compact dots on small mobile screens */}
                    {dayEvents.length > 0 && (
                      <div className="flex sm:hidden items-center gap-1 pt-1">
                        {dayEvents.slice(0, 3).map((ev) => {
                          const meta = EVENT_CATEGORY_META[ev.category] || EVENT_CATEGORY_META.worship;
                          return (
                            <span
                              key={ev.id}
                              className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`}
                            />
                          );
                        })}
                      </div>
                    )}

                    {dayEvents.length > 2 && (
                      <div
                        className={`hidden sm:block text-[10px] font-semibold pl-1 ${
                          isDark ? 'text-purple-300' : 'text-[#4B3B72]'
                        }`}
                      >
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Schedule Panel */}
        <div
          className={`lg:col-span-4 rounded-2xl border p-5 space-y-5 ${
            isDark
              ? 'bg-[#14101E] border-purple-900/40 text-white'
              : 'bg-[#F7F5FA] border-gray-200 text-[#17151C]'
          }`}
        >
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-200/20">
            <div>
              <span
                className={`text-[11px] font-bold uppercase tracking-wider block ${
                  isDark ? 'text-[#D6A72C]' : 'text-[#B5122B]'
                }`}
              >
                Selected Date
              </span>
              <h4
                className={`text-base font-bold mt-0.5 ${
                  isDark ? 'text-white' : "font-['Cinzel'] text-[#17151C]"
                }`}
              >
                {selectedDateLabel}
              </h4>
            </div>

            {mode === 'admin' && onCreateEventOnDate && (
              <button
                type="button"
                onClick={() => onCreateEventOnDate(selectedDateKey)}
                className="px-3 py-1.5 rounded-lg bg-[#B5122B] hover:bg-[#8e0e22] text-white text-xs font-bold flex items-center gap-1 shrink-0 transition-colors"
              >
                <Plus size={13} />
                <span>Add Event</span>
              </button>
            )}
          </div>

          {selectedDayEvents.length === 0 ? (
            <div className="py-6 text-center space-y-2">
              <CalendarIcon
                size={28}
                className={`mx-auto ${isDark ? 'text-purple-700' : 'text-gray-300'}`}
              />
              <p className={`text-xs font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                No events scheduled on this date
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {mode === 'admin'
                  ? 'Click "Add Event" above to schedule a service or programme for this day.'
                  : 'Select another highlighted date or check this month’s schedule below.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {selectedDayEvents.map((ev) => {
                const meta = EVENT_CATEGORY_META[ev.category] || EVENT_CATEGORY_META.worship;
                return (
                  <div
                    key={ev.id}
                    className={`p-4 rounded-xl border space-y-2.5 ${
                      isDark
                        ? 'bg-[#171322] border-purple-900/50'
                        : 'bg-white border-gray-200/90'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold">
                      <span className={`w-2 h-2 rounded-full ${meta.dotClass}`} />
                      <span className={isDark ? 'text-purple-300' : 'text-[#4B3B72]'}>
                        {meta.label}
                      </span>
                      <span aria-hidden="true" className="text-gray-400">·</span>
                      <span className={ev.isUpcoming ? 'text-emerald-600' : 'text-gray-500'}>
                        {ev.isUpcoming ? 'Upcoming' : 'Completed'}
                      </span>
                    </div>

                    <h5
                      className={`text-sm font-bold leading-snug ${
                        isDark ? 'text-white' : 'text-[#17151C]'
                      }`}
                    >
                      {ev.title}
                    </h5>

                    <div
                      className={`space-y-1 text-xs ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} className="text-[#D6A72C] shrink-0" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-[#B5122B] shrink-0" />
                        <span>{ev.venueName || ev.location}</span>
                      </div>
                      {ev.speaker && (
                        <div className="text-[11px] font-medium pt-0.5">
                          Speaker: <span className={isDark ? 'text-gray-200' : 'text-gray-800'}>{ev.speaker}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center gap-2">
                      {mode === 'public' ? (
                        <>
                          {onViewEventDetails && (
                            <button
                              type="button"
                              onClick={() => onViewEventDetails(ev)}
                              className="flex-1 py-2 px-3 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                            >
                              <Info size={13} />
                              <span>Details</span>
                            </button>
                          )}
                          {ev.isUpcoming && onSelectEventForRSVP && (
                            <button
                              type="button"
                              onClick={() => onSelectEventForRSVP(ev)}
                              className="flex-1 py-2 px-3 rounded-lg bg-[#B5122B] hover:bg-[#930e22] text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                            >
                              <Users size={13} />
                              <span>Register</span>
                            </button>
                          )}
                        </>
                      ) : (
                        <>
                          {onEditEvent && (
                            <button
                              type="button"
                              onClick={() => onEditEvent(ev)}
                              className="flex-1 py-1.5 px-3 rounded-lg bg-purple-950/70 hover:bg-purple-900/70 text-purple-200 text-xs font-semibold flex items-center justify-center gap-1 border border-purple-800/40"
                            >
                              <Edit3 size={12} />
                              <span>Edit</span>
                            </button>
                          )}
                          {onDeleteEvent && (
                            <button
                              type="button"
                              onClick={() => onDeleteEvent(ev)}
                              className="py-1.5 px-3 rounded-lg bg-red-950/50 hover:bg-red-900/60 text-red-300 text-xs font-semibold flex items-center justify-center gap-1 border border-red-900/40"
                            >
                              <Trash2 size={12} />
                              <span>Delete</span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Month Schedule Overview List */}
          <div
            className={`pt-4 border-t ${
              isDark ? 'border-purple-900/40' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-purple-300' : 'text-gray-500'
                }`}
              >
                {monthLabel} Schedule
              </span>
              <span className="text-[11px] font-semibold tabular-nums text-gray-400">
                {monthEvents.length} {monthEvents.length === 1 ? 'event' : 'events'}
              </span>
            </div>

            {monthEvents.length === 0 ? (
              <p className="text-xs text-gray-500">
                No events scheduled in {monthLabel}.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {monthEvents.map(({ isoKey, event }) => {
                  const meta = EVENT_CATEGORY_META[event.category] || EVENT_CATEGORY_META.worship;
                  const dayNum = isoKey.split('-')[2];
                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => setSelectedDateKey(isoKey)}
                      className={`w-full text-left px-3 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors ${
                        selectedDateKey === isoKey
                          ? isDark
                            ? 'bg-purple-900/40 border-[#D6A72C]/60'
                            : 'bg-white border-[#4B3B72]/50'
                          : isDark
                          ? 'bg-black/30 border-purple-900/30 hover:bg-white/5'
                          : 'bg-white/70 border-gray-200/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`text-xs font-bold tabular-nums w-6 text-center shrink-0 ${
                            isDark ? 'text-[#D6A72C]' : 'text-[#B5122B]'
                          }`}
                        >
                          {dayNum}
                        </span>
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dotClass}`} />
                        <span className="text-xs font-semibold truncate">{event.title}</span>
                      </div>
                      <span className="text-[11px] text-gray-400 shrink-0 tabular-nums">
                        {event.time.split('-')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {unscheduledEvents.length > 0 && (
            <div
              className={`pt-3 border-t ${
                isDark ? 'border-purple-900/40' : 'border-gray-200'
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Other Scheduled Events
              </span>
              <div className="space-y-1.5">
                {unscheduledEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 ${
                      isDark
                        ? 'bg-black/30 border-purple-900/30 text-gray-200'
                        : 'bg-white border-gray-200 text-gray-800'
                    }`}
                  >
                    <span className="font-semibold truncate">{ev.title}</span>
                    <span className="text-[11px] text-gray-400 shrink-0">{ev.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
