use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::GlassLayer;
use crate::components::icons::ArrowDownRightIcon;
use crate::data::dictionary;

#[component]
pub fn HeroSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    view! {
        <section id="hero">
            <div class="mx-auto max-w-[1120px] px-6 pt-24 pb-20 sm:px-10 sm:pt-32 sm:pb-28">
                <h1
                    class="enter max-w-[18ch] font-[family-name:var(--font-display)] text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-foreground sm:text-[clamp(44px,5.4vw,72px)]"
                    style="--d: 0.04s; --rise: 12px;"
                >
                    {move || dict().hero_headline}
                </h1>

                <p
                    class="enter mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                    style="--d: 0.12s; --rise: 10px;"
                >
                    {move || dict().hero_subtitle}
                </p>

                <div
                    class="enter mt-10 flex flex-wrap items-center gap-4"
                    style="--d: 0.2s; --rise: 10px;"
                >
                    <a
                        href="#projects"
                        data-glass-host=""
                        class="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3291ff] px-6 text-sm font-semibold whitespace-nowrap select-none text-white outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2"
                    >
                        <GlassLayer material="tinted" />
                        <span>{move || dict().hero_cta_projects}</span>
                        <ArrowDownRightIcon class="size-4" />
                    </a>

                    <a
                        href="#contact"
                        data-glass-host=""
                        class="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-6 text-sm font-semibold whitespace-nowrap select-none text-neutral-900 shadow-sm backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                    >
                        <GlassLayer material="clear" tint=0.25 />
                        <span>{move || dict().hero_cta_contact}</span>
                    </a>
                </div>
            </div>
        </section>
    }
}
