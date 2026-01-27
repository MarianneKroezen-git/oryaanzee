"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tCommon = useTranslations("common");
  const locale = useLocale();

  const getLocalizedHref = (href: string) => `/${locale}${href}`;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo/logo-white.jpg"
                alt="Ory aan Zee"
                width={40}
                height={40}
                className="rounded"
              />
              <span className="text-xl font-medium text-[#b8956b]">
                Ory aan Zee
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">{t("tagline")}</p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#b8956b] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#b8956b] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-6 text-[#b8956b]">{t("quickLinks")}</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href={getLocalizedHref("/vakantiehuizen")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {tCommon("properties")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/over-ons")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {tCommon("about")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/blog")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {tCommon("blog")}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/contact")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {tCommon("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-6 text-[#b8956b]">{t("contact")}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-[#b8956b]" />
                <div>
                  <p className="text-gray-300 text-sm font-medium">Beach House & Beach Cottage</p>
                  <p>Boulevard Zuid 12, Egmond aan Zee</p>
                  <p className="text-gray-300 text-sm font-medium mt-2">Duin Lodge</p>
                  <p>Oude Schulpweg 20-Z, Egmond Binnen</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="h-5 w-5 flex-shrink-0 text-[#b8956b]" />
                <a href="tel:+31614780803" className="hover:text-white">
                  06-147 80 803
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="h-5 w-5 flex-shrink-0 text-[#b8956b]" />
                <a href="mailto:info@oryaanzee.nl" className="hover:text-white">
                  info@oryaanzee.nl
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-medium mb-6 text-[#b8956b]">Informatie</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href={getLocalizedHref("/beleid")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Algemene voorwaarden
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/privacy")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacybeleid
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedHref("/faq")}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Veelgestelde vragen
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>
            &copy; {currentYear} Ory aan Zee. {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
