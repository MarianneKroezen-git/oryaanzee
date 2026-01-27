"use client";

import Image from "next/image";
import { Calendar, Users, Moon, Check, Tag } from "lucide-react";
import type { LocalProperty } from "@/data/properties";
import type { StayType } from "./AvailabilityCalendar";

interface BookingSummaryProps {
  property: LocalProperty;
  startDate: Date | null;
  endDate: Date | null;
  adults: number;
  children: number;
  babies: number;
  locale?: string;
  stayType?: StayType | null;
}

const LABELS = {
  nl: {
    yourBooking: "Uw boeking",
    checkIn: "Aankomst",
    checkOut: "Vertrek",
    guests: "gasten",
    nights: "nachten",
    night: "nacht",
    priceOverview: "Prijsoverzicht",
    accommodation: "Accommodatie",
    cleaningFee: "Eindschoonmaak",
    linenService: "Bedlinnen & handdoeken",
    touristTax: "Toeristenbelasting",
    perPerson: "p.p.",
    total: "Totaal",
    selectDates: "Selecteer uw data",
    perNight: "per nacht",
    stayType: "Verblijf",
    weekend: "Weekend (vr - ma)",
    midweek: "Midweek (ma - vr)",
    week: "Week (7 nachten)",
  },
  de: {
    yourBooking: "Ihre Buchung",
    checkIn: "Anreise",
    checkOut: "Abreise",
    guests: "Gäste",
    nights: "Nächte",
    night: "Nacht",
    priceOverview: "Preisübersicht",
    accommodation: "Unterkunft",
    cleaningFee: "Endreinigung",
    linenService: "Bettwäsche & Handtücher",
    touristTax: "Kurtaxe",
    perPerson: "p.P.",
    total: "Gesamt",
    selectDates: "Wählen Sie Ihre Daten",
    perNight: "pro Nacht",
    stayType: "Aufenthalt",
    weekend: "Wochenende (Fr - Mo)",
    midweek: "Kurzwoche (Mo - Fr)",
    week: "Woche (7 Nächte)",
  },
  en: {
    yourBooking: "Your booking",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "guests",
    nights: "nights",
    night: "night",
    priceOverview: "Price overview",
    accommodation: "Accommodation",
    cleaningFee: "Cleaning fee",
    linenService: "Linen & towels",
    touristTax: "Tourist tax",
    perPerson: "p.p.",
    total: "Total",
    selectDates: "Select your dates",
    perNight: "per night",
    stayType: "Stay",
    weekend: "Weekend (Fri - Mon)",
    midweek: "Midweek (Mon - Fri)",
    week: "Week (7 nights)",
  },
};

function formatDate(date: Date, locale: string): string {
  return date.toLocaleDateString(locale === "nl" ? "nl-NL" : locale === "de" ? "de-DE" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function calculateNights(start: Date, end: Date): number {
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function BookingSummary({
  property,
  startDate,
  endDate,
  adults,
  children,
  babies,
  locale = "nl",
  stayType = null,
}: BookingSummaryProps) {
  const labels = LABELS[locale as keyof typeof LABELS] || LABELS.nl;
  const totalGuests = adults + children + babies;

  const nights = startDate && endDate ? calculateNights(startDate, endDate) : 0;

  // Calculate prices
  const accommodationPrice = nights * (property.pricePerNight || 0);
  const cleaningFee = property.pricing.cleaningFee;
  const linenPrice = (adults + children) * property.pricing.linenPerPerson;
  const touristTax = (adults + children) * nights * property.pricing.touristTaxPerPersonPerNight;
  const totalPrice = accommodationPrice + cleaningFee + linenPrice + touristTax;

  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden sticky top-8">
      {/* Property preview */}
      <div className="relative h-40">
        <Image
          src={property.mainImage}
          alt={getLocalized(property.name)}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="font-medium text-lg">{getLocalized(property.name)}</h3>
          <p className="text-sm text-white/80">{getLocalized(property.location)}</p>
        </div>
      </div>

      <div className="p-6">
        <h4 className="font-medium text-gray-800 mb-4">{labels.yourBooking}</h4>

        {/* Dates */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-[#b8956b]" />
            <span className="text-gray-500">{labels.checkIn}:</span>
            <span className="font-medium text-gray-800">
              {startDate ? formatDate(startDate, locale) : "—"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="w-4 h-4 text-[#b8956b]" />
            <span className="text-gray-500">{labels.checkOut}:</span>
            <span className="font-medium text-gray-800">
              {endDate ? formatDate(endDate, locale) : "—"}
            </span>
          </div>
          {stayType && (
            <div className="flex items-center gap-3 text-sm">
              <Tag className="w-4 h-4 text-[#b8956b]" />
              <span className="text-gray-500">{labels.stayType}:</span>
              <span className="font-medium text-gray-800">
                {labels[stayType]}
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-[#b8956b]" />
            <span className="text-gray-500">{labels.guests}:</span>
            <span className="font-medium text-gray-800">{totalGuests}</span>
          </div>
          {nights > 0 && (
            <div className="flex items-center gap-3 text-sm">
              <Moon className="w-4 h-4 text-[#b8956b]" />
              <span className="font-medium text-gray-800">
                {nights} {nights === 1 ? labels.night : labels.nights}
              </span>
            </div>
          )}
        </div>

        {/* Price breakdown */}
        {nights > 0 ? (
          <>
            <div className="border-t border-gray-100 pt-4">
              <h4 className="font-medium text-gray-800 mb-3">{labels.priceOverview}</h4>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {labels.accommodation} ({nights} {nights === 1 ? labels.night : labels.nights})
                  </span>
                  <span className="font-medium">€{accommodationPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{labels.cleaningFee}</span>
                  <span className="font-medium">€{cleaningFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {labels.linenService} ({adults + children}x)
                  </span>
                  <span className="font-medium">€{linenPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{labels.touristTax}</span>
                  <span className="font-medium">€{touristTax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="font-medium text-gray-800">{labels.total}</span>
                <span className="text-xl font-semibold text-[#b8956b]">
                  €{totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="border-t border-gray-100 pt-4 text-center">
            <p className="text-gray-500 text-sm">{labels.selectDates}</p>
            <p className="mt-2">
              <span className="text-2xl font-semibold text-gray-800">
                €{property.pricePerNight}
              </span>
              <span className="text-gray-500 text-sm"> {labels.perNight}</span>
            </p>
          </div>
        )}

        {/* Included amenities */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-2">Inclusief:</p>
          <div className="flex flex-wrap gap-2">
            {["WiFi", "Parkeren", "Babybed"].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 text-xs bg-[#f9f7f4] text-gray-600 px-2 py-1 rounded"
              >
                <Check className="w-3 h-3 text-[#b8956b]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
