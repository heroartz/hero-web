"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassButton } from "@/components/liquid-glass";

export function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="border-t border-rail">
      <div className="relative mx-auto flex w-[calc(100%-1.5rem)] max-w-[1320px] flex-col items-center justify-between gap-4 border-x border-rail px-5 py-8 sm:w-[calc(100%-3rem)] sm:flex-row sm:px-10">
        <i
          aria-hidden="true"
          className="rivet"
          style={{ left: "-0.5px", top: "-0.5px", translate: "-50% -50%" }}
        />
        <i
          aria-hidden="true"
          className="rivet"
          style={{ right: "-0.5px", top: "-0.5px", translate: "50% -50%" }}
        />

        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="font-[family-name:var(--font-display)] text-sm font-bold text-foreground">
              {dict.brand.name}
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">
              {dict.brand.roleShort}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {dict.brand.name}. {dict.footer.rights}{" "}
            {dict.footer.note}
          </p>
        </div>

        <GlassButton
          asChild
          size="sm"
          material="tinted"
          className="bg-muted text-foreground"
          icon={<ArrowUp />}
          iconPosition="start"
        >
          <a href="#hero">{dict.footer.backToTop}</a>
        </GlassButton>
      </div>
    </footer>
  );
}
