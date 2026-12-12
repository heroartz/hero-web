"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { GlassTabs } from "@/components/liquid-glass";

interface NavItem {
  id: string;
  href: string;
  label: string;
}

export function Navbar() {
  const { locale, setLocale, dict } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: readonly NavItem[] = [
    { id: "projects", href: "#projects", label: dict.nav.projects },
    { id: "skills", href: "#skills", label: dict.nav.skills },
    { id: "about", href: "#about", label: dict.nav.about },
    { id: "contact", href: "#contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    const ids = ["contact", "about", "skills", "projects", "hero"] as const;
    const sections = ids
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((item): item is { id: (typeof ids)[number]; el: HTMLElement } => item.el !== null);

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);
      const y = scrollY + 220;
      for (let i = 0; i < sections.length; i += 1) {
        const s = sections[i]!;
        if (s.el.offsetTop <= y) {
          setActiveSection(s.id);
          break;
        }
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isDark = theme === "dark";
  const themeLabel = isDark ? dict.nav.themeLight : dict.nav.themeDark;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center px-4 pt-3.5 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center justify-between gap-3 rounded-xl border transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 ${
          scrolled
            ? "w-full max-w-[740px] border-border-strong bg-background/85 px-3 py-1.5 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.16)] dark:shadow-[0_16px_44px_-12px_rgba(0,0,0,0.65)]"
            : "w-full max-w-[820px] border-border bg-background/75 px-3.5 py-2 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)]"
        }`}
      >
        {/* Brand mark */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight text-foreground transition-transform duration-200 group-hover:scale-105">
            {dict.brand.monogram}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
            {dict.brand.name}
          </span>
        </a>

        {/* Quick Section Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Real WebGL2 GlassTabs (TR/EN) + Exact Reference Theme Sweep Button */}
        <div className="flex items-center gap-2">
          <GlassTabs
            aria-label="Language"
            size="sm"
            value={locale}
            onValueChange={(next) => {
              if (next === "tr" || next === "en") setLocale(next);
            }}
            options={[
              { value: "tr", label: "TR" },
              { value: "en", label: "EN" },
            ]}
          />

          <button
            type="button"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={(e) => toggleTheme(e.currentTarget)}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Sun className="size-4 dark:hidden" strokeWidth={2} />
            <Moon className="hidden size-4 dark:block" strokeWidth={2} />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.close : dict.nav.menu}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-muted md:hidden"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mt-2 w-full max-w-sm rounded-xl border border-border-strong bg-background/95 p-2.5 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
