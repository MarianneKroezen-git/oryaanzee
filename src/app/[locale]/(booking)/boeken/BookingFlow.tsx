"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, ArrowLeft, Home, Calendar, Users, FileText } from "lucide-react";
import {
  AvailabilityCalendar,
  GuestSelector,
  BookingSummary,
  ContactForm,
  type ContactFormData,
  type StayType,
} from "@/components/booking";
import type { LocalProperty } from "@/data/properties";

interface BookingFlowProps {
  locale: string;
  properties: LocalProperty[];
  initialPropertySlug?: string;
}

type Step = "property" | "dates" | "guests" | "contact" | "confirmation";

const STEPS: Step[] = ["property", "dates", "guests", "contact"];

const LABELS = {
  nl: {
    title: "Boek uw verblijf",
    subtitle: "Plan uw perfecte vakantie aan zee",
    selectProperty: "Kies uw accommodatie",
    selectDates: "Kies uw data",
    selectGuests: "Aantal gasten",
    yourDetails: "Uw gegevens",
    confirmation: "Bevestiging",
    next: "Volgende",
    previous: "Vorige",
    guests: "gasten",
    bedrooms: "slaapkamers",
    from: "Vanaf",
    perNight: "per nacht",
    selected: "Geselecteerd",
    step: "Stap",
    of: "van",
    thankYou: "Bedankt voor uw aanvraag!",
    confirmationMessage: "Wij hebben uw boekingsaanvraag ontvangen en nemen zo snel mogelijk contact met u op om de beschikbaarheid te bevestigen.",
    bookingDetails: "Boekingsgegevens",
    backToHome: "Terug naar home",
    selectDatesFirst: "Selecteer uw verblijfstype en aankomstdatum",
    minimumStay: "Minimaal 2 nachten",
    stayTypeLabel: "Verblijfstype",
    weekend: "Weekend",
    midweek: "Midweek",
    week: "Week",
    weekendDesc: "vr → ma (3 nachten)",
    midweekDesc: "ma → vr (4 nachten)",
    weekDesc: "7 nachten",
  },
  de: {
    title: "Buchen Sie Ihren Aufenthalt",
    subtitle: "Planen Sie Ihren perfekten Urlaub am Meer",
    selectProperty: "Wählen Sie Ihre Unterkunft",
    selectDates: "Wählen Sie Ihre Daten",
    selectGuests: "Anzahl der Gäste",
    yourDetails: "Ihre Daten",
    confirmation: "Bestätigung",
    next: "Weiter",
    previous: "Zurück",
    guests: "Gäste",
    bedrooms: "Schlafzimmer",
    from: "Ab",
    perNight: "pro Nacht",
    selected: "Ausgewählt",
    step: "Schritt",
    of: "von",
    thankYou: "Vielen Dank für Ihre Anfrage!",
    confirmationMessage: "Wir haben Ihre Buchungsanfrage erhalten und werden uns so schnell wie möglich mit Ihnen in Verbindung setzen.",
    bookingDetails: "Buchungsdetails",
    backToHome: "Zurück zur Startseite",
    selectDatesFirst: "Wählen Sie Ihren Aufenthaltstyp und Anreisedatum",
    minimumStay: "Mindestens 2 Nächte",
    stayTypeLabel: "Aufenthaltstyp",
    weekend: "Wochenende",
    midweek: "Kurzwoche",
    week: "Woche",
    weekendDesc: "Fr → Mo (3 Nächte)",
    midweekDesc: "Mo → Fr (4 Nächte)",
    weekDesc: "7 Nächte",
  },
  en: {
    title: "Book your stay",
    subtitle: "Plan your perfect seaside vacation",
    selectProperty: "Choose your accommodation",
    selectDates: "Choose your dates",
    selectGuests: "Number of guests",
    yourDetails: "Your details",
    confirmation: "Confirmation",
    next: "Next",
    previous: "Previous",
    guests: "guests",
    bedrooms: "bedrooms",
    from: "From",
    perNight: "per night",
    selected: "Selected",
    step: "Step",
    of: "of",
    thankYou: "Thank you for your request!",
    confirmationMessage: "We have received your booking request and will contact you as soon as possible to confirm availability.",
    bookingDetails: "Booking details",
    backToHome: "Back to home",
    selectDatesFirst: "Select your stay type and arrival date",
    minimumStay: "Minimum 2 nights",
    stayTypeLabel: "Stay type",
    weekend: "Weekend",
    midweek: "Midweek",
    week: "Week",
    weekendDesc: "Fri → Mon (3 nights)",
    midweekDesc: "Mon → Fri (4 nights)",
    weekDesc: "7 nights",
  },
};

const STEP_ICONS = {
  property: Home,
  dates: Calendar,
  guests: Users,
  contact: FileText,
};

export function BookingFlow({ locale, properties, initialPropertySlug }: BookingFlowProps) {
  const labels = LABELS[locale as keyof typeof LABELS] || LABELS.nl;

  // State
  const [currentStep, setCurrentStep] = useState<Step>(
    initialPropertySlug ? "dates" : "property"
  );
  const [selectedPropertySlug, setSelectedPropertySlug] = useState<string | null>(
    initialPropertySlug || null
  );
  const [stayType, setStayType] = useState<StayType | null>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [babies, setBabies] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Get selected property
  const selectedProperty = useMemo(
    () => properties.find((p) => p.slug === selectedPropertySlug),
    [properties, selectedPropertySlug]
  );

  // Localized property name
  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  // Navigation
  const currentStepIndex = STEPS.indexOf(currentStep);

  const canGoNext = () => {
    switch (currentStep) {
      case "property":
        return !!selectedPropertySlug;
      case "dates":
        return !!startDate && !!endDate;
      case "guests":
        return adults >= 1;
      case "contact":
        return true;
      default:
        return false;
    }
  };

  const goNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentStepIndex + 1]);
    }
  };

  const goPrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(STEPS[currentStepIndex - 1]);
    }
  };

  const goToStep = (step: Step) => {
    const stepIndex = STEPS.indexOf(step);
    // Only allow going to previous steps or current step
    if (stepIndex <= currentStepIndex) {
      setCurrentStep(step);
    }
  };

  // Handle booking submission
  const handleSubmit = async (contactData: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // TODO: Send to API when Reflex Holiday is connected
      // For now, we'll simulate a successful booking
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Booking data:", {
        property: selectedProperty,
        stayType,
        startDate,
        endDate,
        adults,
        children,
        babies,
        contact: contactData,
      });

      setBookingComplete(true);
      setCurrentStep("confirmation");
    } catch (error) {
      console.error("Booking error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render confirmation screen
  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-[#f9f7f4] py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-light text-gray-800 mb-4">
              {labels.thankYou}
            </h1>
            <p className="text-gray-600 mb-8">
              {labels.confirmationMessage}
            </p>

            {selectedProperty && (
              <div className="bg-[#f9f7f4] rounded-xl p-6 mb-8 text-left">
                <h3 className="font-medium text-gray-800 mb-4">{labels.bookingDetails}</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Accommodatie:</strong> {getLocalized(selectedProperty.name)}</p>
                  <p><strong>Aankomst:</strong> {startDate?.toLocaleDateString()}</p>
                  <p><strong>Vertrek:</strong> {endDate?.toLocaleDateString()}</p>
                  <p><strong>Gasten:</strong> {adults + children + babies}</p>
                </div>
              </div>
            )}

            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 bg-[#b8956b] hover:bg-[#a07d5a] text-white px-8 py-4 rounded-full font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              {labels.backToHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f7f4]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-light text-gray-800 text-center">
            {labels.title}
          </h1>
          <p className="text-gray-500 text-center mt-2">{labels.subtitle}</p>
        </div>

        {/* Progress steps */}
        <div className="max-w-3xl mx-auto px-4 pb-6">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => {
              const Icon = STEP_ICONS[step];
              const isCompleted = index < currentStepIndex;
              const isCurrent = step === currentStep;
              const stepLabels = {
                property: labels.selectProperty,
                dates: labels.selectDates,
                guests: labels.selectGuests,
                contact: labels.yourDetails,
              };

              return (
                <button
                  key={step}
                  onClick={() => goToStep(step)}
                  disabled={index > currentStepIndex}
                  className={`
                    flex flex-col items-center gap-2 flex-1
                    ${index > currentStepIndex ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                  `}
                >
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center transition-colors
                      ${isCompleted ? "bg-green-500 text-white" : ""}
                      ${isCurrent ? "bg-[#b8956b] text-white" : ""}
                      ${!isCompleted && !isCurrent ? "bg-gray-200 text-gray-500" : ""}
                    `}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`
                      text-xs font-medium hidden sm:block
                      ${isCurrent ? "text-[#b8956b]" : "text-gray-500"}
                    `}
                  >
                    {stepLabels[step]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#b8956b] transition-all duration-300"
              style={{ width: `${((currentStepIndex + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Step 1: Property selection */}
            {currentStep === "property" && (
              <div>
                <h2 className="text-xl font-medium text-gray-800 mb-6">
                  {labels.selectProperty}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {properties.map((property) => {
                    const isSelected = property.slug === selectedPropertySlug;
                    return (
                      <button
                        key={property.id}
                        onClick={() => setSelectedPropertySlug(property.slug)}
                        className={`
                          text-left rounded-2xl overflow-hidden border-2 transition-all
                          ${isSelected
                            ? "border-[#b8956b] shadow-lg"
                            : "border-transparent bg-white shadow-sm hover:shadow-md"
                          }
                        `}
                      >
                        <div className="relative h-40">
                          <Image
                            src={property.mainImage}
                            alt={getLocalized(property.name)}
                            fill
                            className="object-cover"
                          />
                          {isSelected && (
                            <div className="absolute top-3 right-3 w-8 h-8 bg-[#b8956b] rounded-full flex items-center justify-center">
                              <Check className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="p-4 bg-white">
                          <h3 className="font-medium text-gray-800">
                            {getLocalized(property.name)}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {property.guests} {labels.guests} • {property.bedrooms} {labels.bedrooms}
                          </p>
                          <p className="text-sm text-[#b8956b] mt-2">
                            {labels.from} €{property.pricePerNight} {labels.perNight}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Date selection */}
            {currentStep === "dates" && (
              <div>
                <h2 className="text-xl font-medium text-gray-800 mb-2">
                  {labels.selectDates}
                </h2>
                <p className="text-gray-500 text-sm mb-6">{labels.selectDatesFirst}</p>

                {/* Stay type selector */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-gray-700 mb-3">{labels.stayTypeLabel}</p>
                  <div className="flex gap-2">
                    {([
                      { type: "weekend" as StayType, label: labels.weekend, desc: labels.weekendDesc },
                      { type: "midweek" as StayType, label: labels.midweek, desc: labels.midweekDesc },
                      { type: "week" as StayType, label: labels.week, desc: labels.weekDesc },
                    ]).map(({ type, label, desc }) => (
                      <button
                        key={type}
                        onClick={() => {
                          setStayType(type);
                          setStartDate(null);
                          setEndDate(null);
                        }}
                        className={`
                          flex-1 px-4 py-3 rounded-xl text-center transition-all border
                          ${stayType === type
                            ? "bg-[#b8956b] text-white border-[#b8956b]"
                            : "bg-white text-gray-700 border-gray-200 hover:border-[#b8956b]/50"
                          }
                        `}
                      >
                        <span className="block text-sm font-medium">{label}</span>
                        <span className={`block text-xs mt-0.5 ${stayType === type ? "text-white/80" : "text-gray-400"}`}>
                          {desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <AvailabilityCalendar
                  selectedStartDate={startDate}
                  selectedEndDate={endDate}
                  onDateSelect={(start, end) => {
                    setStartDate(start);
                    setEndDate(end);
                  }}
                  reflexHolidayId={selectedProperty?.reflexHolidayId}
                  minStay={stayType === "weekend" ? 3 : stayType === "midweek" ? 4 : stayType === "week" ? 7 : 2}
                  locale={locale}
                  stayType={stayType}
                />
              </div>
            )}

            {/* Step 3: Guest selection */}
            {currentStep === "guests" && selectedProperty && (
              <div>
                <h2 className="text-xl font-medium text-gray-800 mb-6">
                  {labels.selectGuests}
                </h2>
                <GuestSelector
                  adults={adults}
                  children={children}
                  babies={babies}
                  maxGuests={selectedProperty.guests}
                  onAdultsChange={setAdults}
                  onChildrenChange={setChildren}
                  onBabiesChange={setBabies}
                  locale={locale}
                />
              </div>
            )}

            {/* Step 4: Contact form */}
            {currentStep === "contact" && (
              <div>
                <h2 className="text-xl font-medium text-gray-800 mb-6">
                  {labels.yourDetails}
                </h2>
                <ContactForm
                  onSubmit={handleSubmit}
                  isLoading={isSubmitting}
                  locale={locale}
                />
              </div>
            )}

            {/* Navigation buttons */}
            {currentStep !== "contact" && (
              <div className="flex justify-between mt-8">
                <button
                  onClick={goPrevious}
                  disabled={currentStepIndex === 0}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors
                    ${currentStepIndex === 0
                      ? "opacity-0 pointer-events-none"
                      : "text-gray-600 hover:bg-gray-100"
                    }
                  `}
                >
                  <ArrowLeft className="w-5 h-5" />
                  {labels.previous}
                </button>

                <button
                  onClick={goNext}
                  disabled={!canGoNext()}
                  className={`
                    flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-colors
                    ${canGoNext()
                      ? "bg-[#b8956b] hover:bg-[#a07d5a] text-white"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }
                  `}
                >
                  {labels.next}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar with booking summary */}
          <div className="lg:col-span-1">
            {selectedProperty ? (
              <BookingSummary
                property={selectedProperty}
                startDate={startDate}
                endDate={endDate}
                adults={adults}
                children={children}
                babies={babies}
                locale={locale}
                stayType={stayType}
              />
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                <Home className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">{labels.selectProperty}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
