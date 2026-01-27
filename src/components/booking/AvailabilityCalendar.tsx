"use client";

import { useState, useMemo, useEffect } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export type StayType = "weekend" | "midweek" | "week";

interface AvailabilityPeriod {
  StartDate: string;
  EndDate: string;
  Price: number;
  PeriodID: number;
  ObjectID: number;
}

interface AvailabilityCalendarProps {
  selectedStartDate: Date | null;
  selectedEndDate: Date | null;
  onDateSelect: (start: Date | null, end: Date | null) => void;
  reflexHolidayId?: number;
  unavailableDates?: Date[];
  minStay?: number;
  locale?: string;
  stayType?: StayType | null;
}

const WEEKDAYS = {
  nl: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
  de: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

const MONTHS = {
  nl: ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"],
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

const LEGEND_LABELS = {
  nl: { selected: "Geselecteerd", stay: "Uw verblijf", unavailable: "Niet beschikbaar", changeover: "Wisseldag" },
  de: { selected: "Ausgewählt", stay: "Ihr Aufenthalt", unavailable: "Nicht verfügbar", changeover: "Wechseltag" },
  en: { selected: "Selected", stay: "Your stay", unavailable: "Not available", changeover: "Changeover day" },
};

const MIN_STAY_LABELS = {
  nl: "nachten",
  de: "Nächte",
  en: "nights",
};

function isChangeoverDay(date: Date): boolean {
  const day = date.getDay();
  return day === 1 || day === 5;
}

function isValidStartDate(date: Date, stayType: StayType): boolean {
  const day = date.getDay();
  switch (stayType) {
    case "weekend":
      return day === 5;
    case "midweek":
      return day === 1;
    case "week":
      return day === 1 || day === 5;
  }
}

function calculateEndDate(startDate: Date, stayType: StayType): Date {
  const end = new Date(startDate);
  switch (stayType) {
    case "weekend":
      end.setDate(end.getDate() + 3);
      break;
    case "midweek":
      end.setDate(end.getDate() + 4);
      break;
    case "week":
      end.setDate(end.getDate() + 7);
      break;
  }
  return end;
}

function generateCalendarDays(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  let startOffset = firstDay.getDay() - 1;
  if (startOffset < 0) startOffset = 6;

  const days: (Date | null)[] = [];

  for (let i = 0; i < startOffset; i++) {
    days.push(null);
  }

  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }

  return days;
}

export function AvailabilityCalendar({
  selectedStartDate,
  selectedEndDate,
  onDateSelect,
  reflexHolidayId,
  unavailableDates = [],
  minStay = 2,
  locale = "nl",
  stayType = null,
}: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [availabilityPeriods, setAvailabilityPeriods] = useState<AvailabilityPeriod[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const weekdays = WEEKDAYS[locale as keyof typeof WEEKDAYS] || WEEKDAYS.nl;
  const months = MONTHS[locale as keyof typeof MONTHS] || MONTHS.nl;
  const legendLabels = LEGEND_LABELS[locale as keyof typeof LEGEND_LABELS] || LEGEND_LABELS.nl;
  const nightsLabel = MIN_STAY_LABELS[locale as keyof typeof MIN_STAY_LABELS] || MIN_STAY_LABELS.nl;

  // The second month shown
  const nextMonth = useMemo(() => {
    return new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
  }, [currentMonth]);

  useEffect(() => {
    if (!reflexHolidayId) return;

    const fetchAvailability = async () => {
      setIsLoading(true);
      try {
        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 12);

        const response = await fetch(
          `/api/reflex/availability?objectId=${reflexHolidayId}&startDate=${startDate.toISOString().split("T")[0]}&endDate=${endDate.toISOString().split("T")[0]}`
        );

        if (response.ok) {
          const data = await response.json();
          setAvailabilityPeriods(data);
        }
      } catch (error) {
        console.error("Failed to fetch availability:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAvailability();
  }, [reflexHolidayId]);

  const calendarDaysMonth1 = useMemo(
    () => generateCalendarDays(currentMonth.getFullYear(), currentMonth.getMonth()),
    [currentMonth]
  );

  const calendarDaysMonth2 = useMemo(
    () => generateCalendarDays(nextMonth.getFullYear(), nextMonth.getMonth()),
    [nextMonth]
  );

  const isDateInAvailablePeriod = (date: Date) => {
    if (availabilityPeriods.length === 0) return true;

    return availabilityPeriods.some((period) => {
      const periodStart = new Date(period.StartDate);
      const periodEnd = new Date(period.EndDate);
      periodStart.setHours(0, 0, 0, 0);
      periodEnd.setHours(0, 0, 0, 0);
      return date >= periodStart && date <= periodEnd;
    });
  };

  const isUnavailable = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date < today) return true;

    if (unavailableDates.some((d) => d.toDateString() === date.toDateString())) {
      return true;
    }

    if (reflexHolidayId && availabilityPeriods.length > 0) {
      return !isDateInAvailablePeriod(date);
    }

    return false;
  };

  const isClickable = (date: Date) => {
    if (isUnavailable(date)) return false;
    if (stayType) {
      return isValidStartDate(date, stayType);
    }
    return true;
  };

  const isInRange = (date: Date) => {
    if (!selectedStartDate) return false;

    const end = selectedEndDate || (stayType && hoverDate ? calculateEndDate(hoverDate, stayType) : hoverDate);
    if (!end) return false;

    const start = selectedStartDate < end ? selectedStartDate : end;
    const rangeEnd = selectedStartDate < end ? end : selectedStartDate;

    return date > start && date < rangeEnd;
  };

  const isStartDate = (date: Date) =>
    selectedStartDate && date.toDateString() === selectedStartDate.toDateString();

  const isEndDate = (date: Date) =>
    selectedEndDate && date.toDateString() === selectedEndDate.toDateString();

  const handleDateClick = (date: Date) => {
    if (!isClickable(date)) return;

    if (stayType) {
      const end = calculateEndDate(date, stayType);
      onDateSelect(date, end);
    } else {
      if (!selectedStartDate || selectedEndDate) {
        onDateSelect(date, null);
      } else {
        if (date < selectedStartDate) {
          onDateSelect(date, selectedStartDate);
        } else {
          onDateSelect(selectedStartDate, date);
        }
      }
    }
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const canGoPrevious = () => {
    const today = new Date();
    return currentMonth.getFullYear() > today.getFullYear() ||
           (currentMonth.getFullYear() === today.getFullYear() && currentMonth.getMonth() > today.getMonth());
  };

  // Render a single month grid
  const renderMonthGrid = (monthDate: Date, days: (Date | null)[], monthKey: string) => (
    <div>
      {/* Month title */}
      <h3 className="text-base font-medium text-gray-800 text-center mb-4">
        {months[monthDate.getMonth()]} {monthDate.getFullYear()}
      </h3>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdays.map((day, i) => (
          <div
            key={`${monthKey}-${day}-${i}`}
            className="text-center text-sm font-medium text-gray-500 py-1"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => {
          if (!date) {
            return <div key={`${monthKey}-empty-${index}`} className="aspect-square" />;
          }

          const unavailable = isUnavailable(date);
          const clickable = isClickable(date);
          const changeover = isChangeoverDay(date);
          const inRange = isInRange(date);
          const isStart = isStartDate(date);
          const isEnd = isEndDate(date);
          const isSelected = isStart || isEnd;
          const dimmed = stayType && !unavailable && !clickable && !isSelected && !inRange;

          return (
            <button
              key={date.toISOString()}
              onClick={() => handleDateClick(date)}
              onMouseEnter={() => clickable && setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
              disabled={unavailable || !!dimmed}
              className={`
                aspect-square flex flex-col items-center justify-center text-base rounded-lg
                transition-all duration-150 relative
                ${unavailable
                  ? "text-gray-300 cursor-not-allowed line-through"
                  : dimmed
                    ? "text-gray-300 cursor-default"
                    : "hover:bg-[#b8956b]/10 cursor-pointer"
                }
                ${isSelected
                  ? "bg-[#b8956b] text-white font-medium hover:bg-[#a07d5a]"
                  : ""
                }
                ${inRange && !isSelected
                  ? "bg-[#b8956b]/20 text-gray-800"
                  : ""
                }
                ${!unavailable && !dimmed && !isSelected && !inRange
                  ? "text-gray-700"
                  : ""
                }
              `}
            >
              {date.getDate()}
              {changeover && !unavailable && !isSelected && stayType && (
                <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-[#b8956b]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-2xl z-10">
          <Loader2 className="w-8 h-8 text-[#b8956b] animate-spin" />
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          disabled={!canGoPrevious()}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Vorige maand"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        {/* Show combined title on mobile only */}
        <h3 className="text-lg font-medium text-gray-800 md:hidden">
          {months[currentMonth.getMonth()].substring(0, 3)} – {months[nextMonth.getMonth()].substring(0, 3)} {nextMonth.getFullYear()}
        </h3>
        <div className="hidden md:block" />

        <button
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Volgende maand"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Two-month grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {renderMonthGrid(currentMonth, calendarDaysMonth1, "m1")}
        {renderMonthGrid(nextMonth, calendarDaysMonth2, "m2")}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#b8956b]" />
          <span>{legendLabels.selected}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#b8956b]/20" />
          <span>{legendLabels.stay}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100 text-gray-300 flex items-center justify-center text-[10px] line-through">12</div>
          <span>{legendLabels.unavailable}</span>
        </div>
        {stayType && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-white border border-gray-200 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b8956b]" />
            </div>
            <span>{legendLabels.changeover}</span>
          </div>
        )}
      </div>

      {/* Min stay notice */}
      {minStay > 1 && (
        <p className="mt-4 text-xs text-gray-500 text-center">
          Minimaal {minStay} {nightsLabel}
        </p>
      )}
    </div>
  );
}
