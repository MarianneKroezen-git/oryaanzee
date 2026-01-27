"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Menu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { locales, localeNames, type Locale } from "@/i18n/config";

const navigation = [
  { key: "home", href: "" },
  { key: "properties", href: "/vakantiehuizen" },
  { key: "about", href: "/over-ons" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
];

export function Header() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const getLocalizedHref = (href: string) => `/${locale}${href}`;

  const switchLocale = (newLocale: Locale) => {
    const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
    window.location.href = `/${newLocale}${pathWithoutLocale}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href={getLocalizedHref("")} className="flex items-center gap-3">
          <Image
            src="/images/logo/logo-white.jpg"
            alt="Ory aan Zee"
            width={50}
            height={50}
            className="rounded"
          />
          <span className="text-xl font-medium text-[#b8956b] hidden sm:block">
            Ory aan Zee
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.key}
              href={getLocalizedHref(item.href)}
              className="text-sm font-medium text-gray-600 hover:text-[#b8956b] transition-colors"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-1">
            <Globe className="h-4 w-4 text-gray-400" />
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`text-sm px-2 py-1 rounded transition-colors ${
                  locale === loc
                    ? "bg-[#f9f7f4] text-[#b8956b] font-medium"
                    : "text-gray-500 hover:text-[#b8956b]"
                }`}
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Book Now Button */}
          <Button
            asChild
            className="hidden md:inline-flex bg-[#b8956b] hover:bg-[#a07d5a] text-white"
          >
            <Link href={getLocalizedHref("/boeken")}>{t("bookNow")}</Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-gray-600" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetTitle className="sr-only">Navigatie menu</SheetTitle>
              <div className="flex flex-col gap-6 mt-8">
                <nav className="flex flex-col gap-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.key}
                      href={getLocalizedHref(item.href)}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-gray-700 hover:text-[#b8956b] transition-colors"
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Language Switcher */}
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500 mb-2">Taal / Language</p>
                  <div className="flex gap-2">
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => switchLocale(loc)}
                        className={`px-3 py-2 rounded-md text-sm ${
                          locale === loc
                            ? "bg-[#f9f7f4] text-[#b8956b] font-medium"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {localeNames[loc]}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className="mt-4 bg-[#b8956b] hover:bg-[#a07d5a] text-white"
                >
                  <Link
                    href={getLocalizedHref("/boeken")}
                    onClick={() => setIsOpen(false)}
                  >
                    {t("bookNow")}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
