/**
 * Reflex Holiday SOAP API Client
 * Documentatie: https://www.reflexholiday.nl/OnlineHelp/UI2/publicinterface2.html
 */

const SOAP_URL = process.env.REFLEX_HOLIDAY_URL || "";
const USERNAME = process.env.REFLEX_HOLIDAY_USERNAME || "";
const PASSWORD = process.env.REFLEX_HOLIDAY_PASSWORD || "";

// Taal mapping
const LANGUAGE_IDS: Record<string, number> = {
  nl: 1,
  en: 2,
  de: 3,
};

// Types
export interface ReflexObject {
  ObjectID: number;
  ObjectName: string;
  ObjectFullName: string;
  ObjectDescription: string;
  MinPersons: number;
  MaxPersons: number;
  ArrivalTime: string;
  DepartureTime: string;
  TownName: string;
  PictureUrl: string;
  GPSLatitude: string;
  GPSLongitude: string;
}

export interface ReflexAvailability {
  StartDate: string;
  EndDate: string;
  Price: number;
  PeriodID: number;
  ObjectID: number;
}

export interface ReflexSurcharge {
  SurchargeID: number;
  Name: string;
  Description: string;
  Price: number;
  PriceType: string;
  Mandatory: boolean;
}

// SOAP namespace from WSDL
const SOAP_NAMESPACE = "http://publicinterface2.reflexholiday.nl/";

// Helper: Create SOAP envelope
function createSoapEnvelope(method: string, params: string): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xmlns:xsd="http://www.w3.org/2001/XMLSchema"
               xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <${method} xmlns="${SOAP_NAMESPACE}">
      <username>${USERNAME}</username>
      <password>${PASSWORD}</password>
      ${params}
    </${method}>
  </soap:Body>
</soap:Envelope>`;
}

// Helper: Parse XML response
function parseXmlValue(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([^<]*)</${tag}>`, "i");
  const match = xml.match(regex);
  return match ? match[1] : null;
}

// Helper: Parse array of objects from XML
function parseXmlArray<T>(xml: string, itemTag: string, parser: (item: string) => T): T[] {
  const regex = new RegExp(`<${itemTag}[^>]*>(.*?)</${itemTag}>`, "gs");
  const matches = xml.matchAll(regex);
  const results: T[] = [];

  for (const match of matches) {
    results.push(parser(match[1]));
  }

  return results;
}

// Helper: Make SOAP request
async function soapRequest(method: string, params: string): Promise<string> {
  const envelope = createSoapEnvelope(method, params);

  console.log(`[Reflex] Calling ${method}...`);

  const response = await fetch(SOAP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "SOAPAction": `${SOAP_NAMESPACE}${method}`,
    },
    body: envelope,
  });

  const text = await response.text();

  if (!response.ok) {
    console.error("[Reflex] SOAP Error:", text);
    throw new Error(`Reflex Holiday API error: ${response.status}`);
  }

  // Check for SOAP fault
  if (text.includes("<soap:Fault>") || text.includes("<faultstring>")) {
    const faultString = parseXmlValue(text, "faultstring");
    throw new Error(`Reflex Holiday SOAP Fault: ${faultString}`);
  }

  return text;
}

// Helper: Format date for SOAP (YYYY-MM-DD)
function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

// Helper: Escape XML special characters
function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Haal alle accommodaties op
 */
export async function getObjects(locale: string = "nl"): Promise<ReflexObject[]> {
  const languageId = LANGUAGE_IDS[locale] || 1;

  const params = `
    <objectGroupID>0</objectGroupID>
    <categoryID>0</categoryID>
    <propertyIDs xsi:nil="true" />
    <languageID>${languageId}</languageID>
  `;

  const response = await soapRequest("GetObjects", params);

  return parseXmlArray(response, "Object", (item) => ({
    ObjectID: parseInt(parseXmlValue(item, "ObjectID") || "0"),
    ObjectName: parseXmlValue(item, "ObjectName") || "",
    ObjectFullName: parseXmlValue(item, "ObjectFullName") || "",
    ObjectDescription: parseXmlValue(item, "ObjectDescription") || "",
    MinPersons: parseInt(parseXmlValue(item, "MinPersons") || "0"),
    MaxPersons: parseInt(parseXmlValue(item, "MaxPersons") || "0"),
    ArrivalTime: parseXmlValue(item, "ArrivalTime") || "15:00",
    DepartureTime: parseXmlValue(item, "DepartureTime") || "10:00",
    TownName: parseXmlValue(item, "TownName") || "",
    PictureUrl: parseXmlValue(item, "PictureUrl") || "",
    GPSLatitude: parseXmlValue(item, "GPSLatitude") || "",
    GPSLongitude: parseXmlValue(item, "GPSLongitude") || "",
  }));
}

/**
 * Haal beschikbaarheid op voor een periode
 */
export async function getAvailability(
  startDate: Date,
  endDate: Date,
  objectIds?: number[]
): Promise<ReflexAvailability[]> {
  const objectIdsParam = objectIds && objectIds.length > 0
    ? `<objectIDs>${objectIds.map(id => `<int>${id}</int>`).join("")}</objectIDs>`
    : `<objectIDs xsi:nil="true" />`;

  const params = `
    <startDate>${formatDate(startDate)}</startDate>
    <endDate>${formatDate(endDate)}</endDate>
    ${objectIdsParam}
    <objectGroupID>0</objectGroupID>
    <categoryID>0</categoryID>
    <propertyIDs xsi:nil="true" />
    <bookingEntityID>0</bookingEntityID>
  `;

  const response = await soapRequest("GetAvailability", params);

  return parseXmlArray(response, "Availability", (item) => ({
    StartDate: parseXmlValue(item, "StartDate") || "",
    EndDate: parseXmlValue(item, "EndDate") || "",
    Price: parseFloat(parseXmlValue(item, "Price") || "0"),
    PeriodID: parseInt(parseXmlValue(item, "PeriodID") || "0"),
    ObjectID: parseInt(parseXmlValue(item, "ObjectID") || "0"),
  }));
}

/**
 * Check of een specifieke periode beschikbaar is
 */
export async function checkAvailability(
  objectId: number,
  startDate: Date,
  endDate: Date
): Promise<boolean> {
  try {
    const availability = await getAvailability(startDate, endDate, [objectId]);

    // Check if there's availability that covers the requested period
    return availability.some((a) => {
      const availStart = new Date(a.StartDate);
      const availEnd = new Date(a.EndDate);
      return availStart <= startDate && availEnd >= endDate;
    });
  } catch (error) {
    console.error("[Reflex] checkAvailability error:", error);
    return false;
  }
}

/**
 * Haal toeslagen op
 */
export async function getSurcharges(
  objectId: number,
  startDate: Date,
  endDate: Date,
  locale: string = "nl"
): Promise<ReflexSurcharge[]> {
  const languageId = LANGUAGE_IDS[locale] || 1;

  const params = `
    <objectID>${objectId}</objectID>
    <startDate>${formatDate(startDate)}</startDate>
    <endDate>${formatDate(endDate)}</endDate>
    <languageID>${languageId}</languageID>
  `;

  const response = await soapRequest("GetSurcharges", params);

  return parseXmlArray(response, "Surcharge", (item) => ({
    SurchargeID: parseInt(parseXmlValue(item, "SurchargeID") || "0"),
    Name: parseXmlValue(item, "Name") || "",
    Description: parseXmlValue(item, "Description") || "",
    Price: parseFloat(parseXmlValue(item, "Price") || "0"),
    PriceType: parseXmlValue(item, "PriceType") || "",
    Mandatory: parseXmlValue(item, "Mandatory") === "true",
  }));
}

/**
 * Haal wisseldagen op (dagen waarop in/uitgecheckt kan worden)
 */
export async function getExchangeDays(
  objectId: number,
  startDate: Date,
  endDate: Date
): Promise<Date[]> {
  const params = `
    <objectID>${objectId}</objectID>
    <startDate>${formatDate(startDate)}</startDate>
    <endDate>${formatDate(endDate)}</endDate>
  `;

  const response = await soapRequest("GetExchangeDays", params);

  // Parse exchange days from response
  const days: Date[] = [];
  const regex = /<ExchangeDay[^>]*>(\d{4}-\d{2}-\d{2})/g;
  let match;

  while ((match = regex.exec(response)) !== null) {
    days.push(new Date(match[1]));
  }

  return days;
}

/**
 * Maak een reservering
 */
export interface BookingData {
  objectId: number;
  startDate: Date;
  endDate: Date;
  adults: number;
  children?: number;
  babies?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  remarks?: string;
}

export interface BookingResult {
  success: boolean;
  reservationNumber?: string;
  errorMessage?: string;
}

export async function saveBooking(data: BookingData): Promise<BookingResult> {
  // Note: The exact XML structure depends on the Reflex Holiday implementation
  const params = `
    <objectID>${data.objectId}</objectID>
    <startDate>${formatDate(data.startDate)}</startDate>
    <endDate>${formatDate(data.endDate)}</endDate>
    <adults>${data.adults}</adults>
    <children>${data.children || 0}</children>
    <babies>${data.babies || 0}</babies>
    <firstName>${escapeXml(data.firstName)}</firstName>
    <lastName>${escapeXml(data.lastName)}</lastName>
    <email>${escapeXml(data.email)}</email>
    <phone>${escapeXml(data.phone || "")}</phone>
    <address>${escapeXml(data.address || "")}</address>
    <city>${escapeXml(data.city || "")}</city>
    <country>${escapeXml(data.country || "Nederland")}</country>
    <remarks>${escapeXml(data.remarks || "")}</remarks>
  `;

  try {
    const response = await soapRequest("SaveBooking", params);

    const reservationNumber = parseXmlValue(response, "ReservationNumber");
    const errorMessage = parseXmlValue(response, "ErrorMessage");

    if (errorMessage) {
      return { success: false, errorMessage };
    }

    return { success: true, reservationNumber: reservationNumber || undefined };
  } catch (error) {
    return {
      success: false,
      errorMessage: error instanceof Error ? error.message : "Unknown error"
    };
  }
}
