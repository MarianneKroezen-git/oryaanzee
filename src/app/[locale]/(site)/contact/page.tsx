import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { getAllProperties } from "@/data/properties";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ property?: string }>;
};

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { property } = await searchParams;
  setRequestLocale(locale);

  const properties = getAllProperties();

  return (
    <ContactContent
      locale={locale}
      selectedProperty={property}
      properties={properties}
    />
  );
}

const CONTENT = {
  nl: {
    hero: {
      title: "Neem contact op",
      subtitle: "Wij helpen u graag met al uw vragen",
    },
    form: {
      title: "Stuur ons een bericht",
      subtitle:
        "Vul het formulier in en we nemen zo snel mogelijk contact met u op.",
      name: "Naam",
      namePlaceholder: "Uw volledige naam",
      email: "E-mailadres",
      emailPlaceholder: "uw@email.nl",
      phone: "Telefoonnummer",
      phonePlaceholder: "+31 6 12345678",
      property: "Geïnteresseerd in",
      propertyDefault: "Selecteer een huis (optioneel)",
      message: "Uw bericht",
      messagePlaceholder:
        "Vertel ons waar we u mee kunnen helpen. Heeft u vragen over beschikbaarheid, voorzieningen of de omgeving?",
      send: "Verstuur bericht",
      sending: "Versturen...",
    },
    info: {
      title: "Contactgegevens",
      subtitle: "U kunt ons ook direct bereiken",
      email: "E-mail",
      phone: "Telefoon",
      address: "Adres",
      hours: "Bereikbaarheid",
      hoursText: "Dagelijks van 9:00 - 21:00",
      responseTime:
        "We reageren meestal binnen 24 uur op uw bericht.",
    },
    faq: {
      title: "Veelgestelde vragen",
      items: [
        {
          question: "Hoe kan ik boeken?",
          answer:
            "U kunt direct boeken via onze website. Kies uw gewenste huis, selecteer de datums en volg de stappen.",
        },
        {
          question: "Wat zijn de aankomst- en vertrektijden?",
          answer:
            "Inchecken kan vanaf 15:00 uur. Uitchecken is tot 10:00 uur.",
        },
        {
          question: "Zijn huisdieren toegestaan?",
          answer:
            "Honden en andere huisdieren zijn helaas niet welkom in onze vakantiewoningen.",
        },
        {
          question: "Hoe ver is het strand?",
          answer:
            "Al onze vakantiehuizen liggen op loopafstand (max 5 minuten) van het strand.",
        },
      ],
    },
  },
  de: {
    hero: {
      title: "Kontakt",
      subtitle: "Wir helfen Ihnen gerne bei allen Fragen",
    },
    form: {
      title: "Senden Sie uns eine Nachricht",
      subtitle:
        "Füllen Sie das Formular aus und wir melden uns so schnell wie möglich bei Ihnen.",
      name: "Name",
      namePlaceholder: "Ihr vollständiger Name",
      email: "E-Mail-Adresse",
      emailPlaceholder: "ihre@email.de",
      phone: "Telefonnummer",
      phonePlaceholder: "+49 170 1234567",
      property: "Interessiert an",
      propertyDefault: "Haus auswählen (optional)",
      message: "Ihre Nachricht",
      messagePlaceholder:
        "Erzählen Sie uns, wie wir Ihnen helfen können. Haben Sie Fragen zur Verfügbarkeit, Ausstattung oder Umgebung?",
      send: "Nachricht senden",
      sending: "Senden...",
    },
    info: {
      title: "Kontaktdaten",
      subtitle: "Sie können uns auch direkt erreichen",
      email: "E-Mail",
      phone: "Telefon",
      address: "Adresse",
      hours: "Erreichbarkeit",
      hoursText: "Täglich von 9:00 - 21:00 Uhr",
      responseTime:
        "Wir antworten in der Regel innerhalb von 24 Stunden auf Ihre Nachricht.",
    },
    faq: {
      title: "Häufig gestellte Fragen",
      items: [
        {
          question: "Wie kann ich buchen?",
          answer:
            "Sie können direkt über unsere Website buchen. Wählen Sie Ihr gewünschtes Haus, wählen Sie die Daten und folgen Sie den Schritten.",
        },
        {
          question: "Was sind die Ankunfts- und Abreisezeiten?",
          answer:
            "Check-in ist ab 15:00 Uhr möglich. Check-out ist bis 10:00 Uhr.",
        },
        {
          question: "Sind Haustiere erlaubt?",
          answer:
            "Hunde und andere Haustiere sind in unseren Ferienunterkünften leider nicht gestattet.",
        },
        {
          question: "Wie weit ist der Strand?",
          answer:
            "Alle unsere Ferienhäuser sind zu Fuß erreichbar (max. 5 Minuten) vom Strand.",
        },
      ],
    },
  },
  en: {
    hero: {
      title: "Contact Us",
      subtitle: "We're happy to help with all your questions",
    },
    form: {
      title: "Send us a message",
      subtitle:
        "Fill out the form and we'll get back to you as soon as possible.",
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email address",
      emailPlaceholder: "your@email.com",
      phone: "Phone number",
      phonePlaceholder: "+31 6 12345678",
      property: "Interested in",
      propertyDefault: "Select a property (optional)",
      message: "Your message",
      messagePlaceholder:
        "Tell us how we can help you. Do you have questions about availability, amenities or the area?",
      send: "Send message",
      sending: "Sending...",
    },
    info: {
      title: "Contact Information",
      subtitle: "You can also reach us directly",
      email: "Email",
      phone: "Phone",
      address: "Address",
      hours: "Availability",
      hoursText: "Daily from 9:00 AM - 9:00 PM",
      responseTime:
        "We usually respond to your message within 24 hours.",
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can I book?",
          answer:
            "You can book directly through our website. Choose your desired property, select the dates and follow the steps.",
        },
        {
          question: "What are the check-in and check-out times?",
          answer:
            "Check-in is from 3:00 PM. Check-out is until 10:00 AM.",
        },
        {
          question: "Are pets allowed?",
          answer:
            "Unfortunately, dogs and other pets are not allowed in our holiday homes.",
        },
        {
          question: "How far is the beach?",
          answer:
            "All our holiday homes are within walking distance (max 5 minutes) from the beach.",
        },
      ],
    },
  },
};

type LocalProperty = ReturnType<typeof getAllProperties>[number];

function ContactContent({
  locale,
  selectedProperty,
  properties,
}: {
  locale: string;
  selectedProperty?: string;
  properties: LocalProperty[];
}) {
  const content = CONTENT[locale as keyof typeof CONTENT] || CONTENT.nl;

  const getLocalized = (obj: { nl: string; de: string; en: string }) => {
    return obj[locale as "nl" | "de" | "en"] ?? obj.nl;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
        <Image
          src="/images/properties/beach-house/Beach-House-Beach-Cottage.jpg"
          alt="Contact Ory aan Zee"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        <div className="relative z-10 text-center px-4 text-white max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-4 tracking-wide">
            {content.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light">
            {content.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl md:text-3xl font-light mb-3 text-gray-800">
                {content.form.title}
              </h2>
              <p className="text-gray-600 mb-8">{content.form.subtitle}</p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      {content.form.name} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder={content.form.namePlaceholder}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#b8956b] focus:border-transparent transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      {content.form.email} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder={content.form.emailPlaceholder}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#b8956b] focus:border-transparent transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      {content.form.phone}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder={content.form.phonePlaceholder}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#b8956b] focus:border-transparent transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="property"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      {content.form.property}
                    </label>
                    <select
                      id="property"
                      name="property"
                      defaultValue={selectedProperty || ""}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#b8956b] focus:border-transparent transition-colors bg-white"
                    >
                      <option value="">{content.form.propertyDefault}</option>
                      {properties.map((prop) => (
                        <option key={prop.id} value={prop.slug}>
                          {getLocalized(prop.name)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {content.form.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder={content.form.messagePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#b8956b] focus:border-transparent transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto px-10 py-4 bg-[#b8956b] hover:bg-[#a07d5a] text-white rounded-full font-medium text-lg transition-colors"
                >
                  {content.form.send}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="bg-[#f9f7f4] rounded-2xl p-8 sticky top-8">
                <h3 className="text-xl font-medium mb-2 text-gray-800">
                  {content.info.title}
                </h3>
                <p className="text-gray-600 mb-8">{content.info.subtitle}</p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-5 h-5 text-[#b8956b]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 mb-1">
                        {content.info.email}
                      </div>
                      <a
                        href="mailto:info@oryaanzee.nl"
                        className="text-[#b8956b] hover:underline"
                      >
                        info@oryaanzee.nl
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5 text-[#b8956b]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 mb-1">
                        {content.info.phone}
                      </div>
                      <a
                        href="tel:+31614780803"
                        className="text-[#b8956b] hover:underline"
                      >
                        06-147 80 803
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5 text-[#b8956b]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 mb-1">
                        {content.info.address}
                      </div>
                      <p className="text-gray-600">
                        <span className="font-medium text-gray-700 text-sm">Beach House & Beach Cottage</span>
                        <br />
                        Boulevard Zuid 12, Egmond aan Zee
                      </p>
                      <p className="text-gray-600 mt-2">
                        <span className="font-medium text-gray-700 text-sm">Duin Lodge</span>
                        <br />
                        Oude Schulpweg 20-Z, Egmond Binnen
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <Clock className="w-5 h-5 text-[#b8956b]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800 mb-1">
                        {content.info.hours}
                      </div>
                      <p className="text-gray-600">{content.info.hoursText}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500 italic">
                    {content.info.responseTime}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-[#f9f7f4]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-center mb-12 text-gray-800">
            {content.faq.title}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {content.faq.items.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-medium text-gray-800 mb-3">
                  {item.question}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
