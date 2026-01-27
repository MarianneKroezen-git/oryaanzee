"use client";

import { useState, useMemo, useEffect } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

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

export function AvailabilityCalendar({
  selectedStartDate,
  selectedEndDate,
  onDateSelect,
  reflexHolidayId,
  unavailableDates = [],
  minStay = 2,
  locale = "nl",
}: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [availabilityPeriods, setAvailabilityPeriods] = useState<AvailabilityPeriod[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const weekdays = WEEKDAYS[locale as keyof typeof WEEKDAYS] || WEEKDAYS.nl;
  const months = MONTHS[locale as keyof typeof MONTHS] || MONTHS.nl;

  // Fetch availability from Reflex Holiday API
  useEffect(() => {
    if (!reflexHolidayId) return;

    const fetchAvailability = async () => {
      setIsLoading(true);
      try {
        // Fetch availability for the next 12 months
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

  // Generate calendar days for current month
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Adjust for Monday start (0 = Monday, 6 = Sunday)
    let startOffset = firstDay.getDay() - 1;
    if (startOffset < 0) startOffset = 6;

    const days: (Date | null)[] = [];

    // Add empty cells for days before the first of the month
    for (let i = 0; i < startOffset; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  }, [currentMonth]);

  // Check if a date is available based on Reflex Holiday periods
  const isDateInAvailablePeriod = (date: Date) => {
    if (availabilityPeriods.length === 0) return true; // No data yet, show as available

    return availabilityPeriods.some((period) => {
      const periodStart = new Date(period.StartDate);
      const periodEnd = new Date(period.EndDate);
      periodStart.setHours(0, 0, 0, 0);
      periodEnd.setHours(0, 0, 0, 0);
      return date >= periodStart && date <= periodEnd;
    });
  };

  // Check if a date is unavailable
  const isUnavailable = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date < today) return true;

    // Check manual unavailable dates
    if (unavailableDates.some((d) => d.toDateString() === date.toDateString())) {
      return true;
    }

    // If we have Reflex Holiday data, check if date is in an available period
    if (reflexHolidayId && availabilityPeriods.length > 0) {
      return !isDateInAvailablePeriod(date);
    }

    return false;
  };

  // Check if date is in selected range
  const isInRange = (date: Date) => {
    if (!selectedStartDate) return false;

    const endDate = selectedEndDate || hoverDate;
    if (!endDate) return false;

    const start = selectedStartDate < endDate ? selectedStartDate : endDate;
    const end = selectedStartDate < endDate ? endDate : selectedStartDate;

    return date > start && date < end;
  };

  // Check if date is start or end of selection
  const isStartDate = (date: Date) =>
    selectedStartDate && date.toDateString() === selectedStartDate.toDateString();

  const isEndDate = (date: Date) =>
    selectedEndDate && date.toDateString() === selectedEndDate.toDateString();

  // Handle date click
  const handleDateClick = (date: Date) => {
    if (isUnavailable(date)) return;

    if (!selectedStartDate || selectedEndDate) {
      // Start new selection
      onDateSelect(date, null);
    } else {
      // Complete selection
      if (date < selectedStartDate) {
        onDateSelect(date, selectedStartDate);
      } else {
        onDateSelect(selectedStartDate, date);
      }
    }
  };

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Can't go to past months
  const canGoPrevious = () => {
    const today = new Date();
    return currentMonth.getFullYear() > today.getFullYear() ||
           (currentMonth.getFullYear() === today.getFullYear() && currentMonth.getMonth() > today.getMonth());
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-2xl z-10">
          <Loader2 className="w-8 h-8 text-[#b8956b] animate-spin" />
        </div>
      )}

      {/* Header with month navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          disabled={!canGoPrevious()}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Vorige maand"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        <h3 className="text-lg font-medium text-gray-800">
          {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>

        <button
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Volgende maand"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const unavailable = isUnavailable(date);
          const inRange = isInRange(date);
          const isStart = isStartDate(date);
          const isEnd = isEndDate(date);
          const isSelected = isStart || isEnd;

          return (
            <button
              key={date.toISOString()}
              onClick={() => handleDateClick(date)}
              onMouseEnter={() => !unavailable && setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
              disabled={unavailable}
              className={`
                aspect-square flex items-center justify-center text-sm rounded-lg
                transition-all duration-150
                ${unavailable
                  ? "text-gray-300 cursor-not-allowed line-through"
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
                ${!unavailable && !isSelected && !inRange
                  ? "text-gray-700"
                  : ""
                }
              `}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#b8956b]" />
          <span>Geselecteerd</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-[#b8956b]/20" />
          <span>Uw verblijf</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100 text-gray-300 flex items-center justify-center text-[10px] line-through">12</div>
          <span>Niet beschikbaar</span>
        </div>
      </div>

      {/* Min stay notice */}
      {minStay > 1 && (
        <p className="mt-4 text-xs text-gray-500 text-center">
          Minimaal {minStay} nachten
        </p>
      )}
    </div>
  );
}
