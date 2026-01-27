// Reflex Holiday API Types

export interface ReflexAccommodation {
  accommodationId: number;
  name: string;
  description?: string;
  photos?: ReflexPhoto[];
  properties?: Record<string, unknown>;
}

export interface ReflexPhoto {
  url: string;
  description?: string;
}

export interface ReflexAvailability {
  available: boolean;
}

export interface ReflexCostOverview {
  accommodationId: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  pricePerNight: number;
  nights: number;
  currency: string;
  breakdown?: ReflexCostItem[];
}

export interface ReflexCostItem {
  description: string;
  amount: number;
  type: "accommodation" | "surcharge" | "discount" | "cleaning" | "other";
}

export interface ReflexBookingRequest {
  accommodationId: number;
  startDate: string;
  endDate: string;
  adults: number;
  childBig?: number;
  childSmall?: number;
  babies?: number;
  guest: ReflexGuestDetails;
  remarks?: string;
}

export interface ReflexGuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  postalCode?: string;
  city?: string;
  country?: string;
}

export interface ReflexBookingResponse {
  relationID: number;
  reservationNumber: number;
  hasError: boolean;
  errorMessage: string;
}

export interface ReflexBookingPeriod {
  bookingPeriodId: number;
  name: string;
  startDate: string;
  endDate: string;
}

export interface ReflexSurcharge {
  id: number;
  name: string;
  amount: number;
  type: "per_booking" | "per_night" | "per_person" | "per_person_per_night";
  mandatory: boolean;
}

export interface ReflexDiscount {
  id: number;
  name: string;
  percentage?: number;
  amount?: number;
  validFrom: string;
  validUntil: string;
}

// API Parameters
export interface CostOverviewParams {
  accommodationId: number;
  bookingPeriodId: number;
  startDate: string;
  endDate: string;
  locale?: string;
  adults?: number;
  childBig?: number;
  childSmall?: number;
  babies?: number;
}
