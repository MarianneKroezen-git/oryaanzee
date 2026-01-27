"use client";

import { useState } from "react";
import { User, Mail, Phone, MapPin, MessageSquare, Loader2 } from "lucide-react";

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
  isLoading?: boolean;
  locale?: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  remarks: string;
}

const LABELS = {
  nl: {
    contactDetails: "Uw gegevens",
    firstName: "Voornaam",
    lastName: "Achternaam",
    email: "E-mailadres",
    phone: "Telefoonnummer",
    address: "Adres",
    city: "Plaats",
    country: "Land",
    remarks: "Opmerkingen",
    remarksPlaceholder: "Bijzondere wensen, aankomsttijd, etc.",
    required: "Verplicht",
    submitBooking: "Boekingsaanvraag versturen",
    processing: "Bezig met versturen...",
    netherlands: "Nederland",
    germany: "Duitsland",
    belgium: "België",
    other: "Anders",
  },
  de: {
    contactDetails: "Ihre Daten",
    firstName: "Vorname",
    lastName: "Nachname",
    email: "E-Mail-Adresse",
    phone: "Telefonnummer",
    address: "Adresse",
    city: "Stadt",
    country: "Land",
    remarks: "Bemerkungen",
    remarksPlaceholder: "Besondere Wünsche, Ankunftszeit, etc.",
    required: "Pflichtfeld",
    submitBooking: "Buchungsanfrage senden",
    processing: "Wird gesendet...",
    netherlands: "Niederlande",
    germany: "Deutschland",
    belgium: "Belgien",
    other: "Andere",
  },
  en: {
    contactDetails: "Your details",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Phone number",
    address: "Address",
    city: "City",
    country: "Country",
    remarks: "Remarks",
    remarksPlaceholder: "Special requests, arrival time, etc.",
    required: "Required",
    submitBooking: "Send booking request",
    processing: "Sending...",
    netherlands: "Netherlands",
    germany: "Germany",
    belgium: "Belgium",
    other: "Other",
  },
};

function FormField({
  label,
  required,
  icon,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        {children}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export function ContactForm({ onSubmit, isLoading = false, locale = "nl" }: ContactFormProps) {
  const labels = LABELS[locale as keyof typeof LABELS] || LABELS.nl;

  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Nederland",
    remarks: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.firstName.trim()) newErrors.firstName = labels.required;
    if (!formData.lastName.trim()) newErrors.lastName = labels.required;
    if (!formData.email.trim()) newErrors.email = labels.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ongeldig e-mailadres";
    }
    if (!formData.phone.trim()) newErrors.phone = labels.required;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  const inputClass = (hasIcon: boolean, hasError: boolean) => `
    w-full px-4 py-3 border rounded-lg transition-colors
    focus:outline-none focus:ring-2 focus:ring-[#b8956b]/20 focus:border-[#b8956b]
    ${hasIcon ? "pl-10" : ""}
    ${hasError ? "border-red-300 bg-red-50" : "border-gray-200"}
  `;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-medium text-gray-800 mb-6 flex items-center gap-2">
        <User className="w-5 h-5 text-[#b8956b]" />
        {labels.contactDetails}
      </h3>

      <div className="space-y-4">
        {/* Name row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label={labels.firstName} required error={errors.firstName}>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className={inputClass(false, !!errors.firstName)}
              disabled={isLoading}
            />
          </FormField>

          <FormField label={labels.lastName} required error={errors.lastName}>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className={inputClass(false, !!errors.lastName)}
              disabled={isLoading}
            />
          </FormField>
        </div>

        {/* Email */}
        <FormField label={labels.email} required icon={<Mail className="w-4 h-4" />} error={errors.email}>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={inputClass(true, !!errors.email)}
            disabled={isLoading}
          />
        </FormField>

        {/* Phone */}
        <FormField label={labels.phone} required icon={<Phone className="w-4 h-4" />} error={errors.phone}>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={inputClass(true, !!errors.phone)}
            disabled={isLoading}
          />
        </FormField>

        {/* Address */}
        <FormField label={labels.address} icon={<MapPin className="w-4 h-4" />}>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
            className={inputClass(true, false)}
            disabled={isLoading}
          />
        </FormField>

        {/* City and Country row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label={labels.city}>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleChange("city", e.target.value)}
              className={inputClass(false, false)}
              disabled={isLoading}
            />
          </FormField>

          <FormField label={labels.country}>
            <select
              value={formData.country}
              onChange={(e) => handleChange("country", e.target.value)}
              className={inputClass(false, false)}
              disabled={isLoading}
            >
              <option value="Nederland">{labels.netherlands}</option>
              <option value="Duitsland">{labels.germany}</option>
              <option value="België">{labels.belgium}</option>
              <option value="Anders">{labels.other}</option>
            </select>
          </FormField>
        </div>

        {/* Remarks */}
        <FormField label={labels.remarks} icon={<MessageSquare className="w-4 h-4" />}>
          <textarea
            value={formData.remarks}
            onChange={(e) => handleChange("remarks", e.target.value)}
            placeholder={labels.remarksPlaceholder}
            rows={3}
            className={`${inputClass(true, false)} resize-none pt-3`}
            disabled={isLoading}
          />
        </FormField>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="
          w-full mt-6 bg-[#b8956b] hover:bg-[#a07d5a] text-white
          px-6 py-4 rounded-full font-medium transition-colors
          disabled:opacity-50 disabled:cursor-not-allowed
          flex items-center justify-center gap-2
        "
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            {labels.processing}
          </>
        ) : (
          labels.submitBooking
        )}
      </button>
    </form>
  );
}
