"use client";

import { Minus, Plus, Users, Baby } from "lucide-react";

interface GuestSelectorProps {
  adults: number;
  children: number;
  babies: number;
  maxGuests: number;
  onAdultsChange: (value: number) => void;
  onChildrenChange: (value: number) => void;
  onBabiesChange: (value: number) => void;
  locale?: string;
}

const LABELS = {
  nl: {
    guests: "Gasten",
    adults: "Volwassenen",
    adultsDesc: "13 jaar en ouder",
    children: "Kinderen",
    childrenDesc: "2-12 jaar",
    babies: "Baby's",
    babiesDesc: "0-2 jaar",
    maxReached: "Maximum aantal gasten bereikt",
  },
  de: {
    guests: "Gäste",
    adults: "Erwachsene",
    adultsDesc: "13 Jahre und älter",
    children: "Kinder",
    childrenDesc: "2-12 Jahre",
    babies: "Babys",
    babiesDesc: "0-2 Jahre",
    maxReached: "Maximale Gästeanzahl erreicht",
  },
  en: {
    guests: "Guests",
    adults: "Adults",
    adultsDesc: "13 years and older",
    children: "Children",
    childrenDesc: "2-12 years",
    babies: "Babies",
    babiesDesc: "0-2 years",
    maxReached: "Maximum guests reached",
  },
};

function CounterButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        w-10 h-10 rounded-full border-2 flex items-center justify-center
        transition-all duration-150
        ${disabled
          ? "border-gray-200 text-gray-300 cursor-not-allowed"
          : "border-[#b8956b] text-[#b8956b] hover:bg-[#b8956b] hover:text-white"
        }
      `}
    >
      {children}
    </button>
  );
}

function GuestRow({
  icon,
  label,
  description,
  value,
  onIncrement,
  onDecrement,
  canIncrement,
  canDecrement,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  canIncrement: boolean;
  canDecrement: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#f9f7f4] rounded-full flex items-center justify-center text-[#b8956b]">
          {icon}
        </div>
        <div>
          <div className="font-medium text-gray-800">{label}</div>
          <div className="text-sm text-gray-500">{description}</div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <CounterButton onClick={onDecrement} disabled={!canDecrement}>
          <Minus className="w-4 h-4" />
        </CounterButton>
        <span className="w-8 text-center font-medium text-gray-800">{value}</span>
        <CounterButton onClick={onIncrement} disabled={!canIncrement}>
          <Plus className="w-4 h-4" />
        </CounterButton>
      </div>
    </div>
  );
}

export function GuestSelector({
  adults,
  children,
  babies,
  maxGuests,
  onAdultsChange,
  onChildrenChange,
  onBabiesChange,
  locale = "nl",
}: GuestSelectorProps) {
  const labels = LABELS[locale as keyof typeof LABELS] || LABELS.nl;
  const totalGuests = adults + children; // Babies don't count towards max

  const canAddGuest = totalGuests < maxGuests;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center gap-2">
        <Users className="w-5 h-5 text-[#b8956b]" />
        {labels.guests}
      </h3>

      <div className="divide-y divide-gray-100">
        <GuestRow
          icon={<Users className="w-5 h-5" />}
          label={labels.adults}
          description={labels.adultsDesc}
          value={adults}
          onIncrement={() => onAdultsChange(adults + 1)}
          onDecrement={() => onAdultsChange(adults - 1)}
          canIncrement={canAddGuest}
          canDecrement={adults > 1}
        />

        <GuestRow
          icon={<Users className="w-4 h-4" />}
          label={labels.children}
          description={labels.childrenDesc}
          value={children}
          onIncrement={() => onChildrenChange(children + 1)}
          onDecrement={() => onChildrenChange(children - 1)}
          canIncrement={canAddGuest}
          canDecrement={children > 0}
        />

        <GuestRow
          icon={<Baby className="w-5 h-5" />}
          label={labels.babies}
          description={labels.babiesDesc}
          value={babies}
          onIncrement={() => onBabiesChange(babies + 1)}
          onDecrement={() => onBabiesChange(babies - 1)}
          canIncrement={babies < 2}
          canDecrement={babies > 0}
        />
      </div>

      {!canAddGuest && (
        <p className="mt-4 text-sm text-amber-600 bg-amber-50 px-4 py-2 rounded-lg">
          {labels.maxReached} ({maxGuests})
        </p>
      )}
    </div>
  );
}
