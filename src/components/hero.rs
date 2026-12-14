use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::GlassLayer;
use crate::components::icons::ArrowDownRightIcon;
use crate::data::dictionary;

#[component]
pub fn HeroSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());
    // Skip replaying `.enter` if the prerendered `#app-shell` already animated the hero on load
    // or if we returned to Home via a View Transition.
    let shell_swapped = web_sys::window()
        .and_then(|w| w.document())
        .and_then(|d| d.document_element())
        .map(|el| el.has_attribute("data-shell-swapped"))
        .unwrap_or(false);
    let animate_enter = !state.has_navigated.get_untracked() && !shell_swapped;
    let enter_cls = if animate_enter { "enter " } else { "" };

    view! {
        <section id="hero">
            <div class="mx-auto max-w-[1120px] px-6 pt-24 pb-20 sm:px-10 sm:pt-32 sm:pb-28">
                <h1
                    class=format!("{enter_cls}max-w-[18ch] font-[family-name:var(--font-display)] text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-foreground sm:text-[clamp(44px,5.4vw,72px)]")
                    style="--d: 0.04s; --rise: 12px;"
                >
                    {move || dict().hero_headline}
                </h1>

                <p
                    class=format!("{enter_cls}mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg")
                    style="--d: 0.12s; --rise: 10px;"
                >
                    {move || dict().hero_subtitle}
                </p>

                <div
                    class=format!("{enter_cls}mt-10 flex flex-wrap items-center gap-4")
                    style="--d: 0.2s; --rise: 10px;"
                >
                    <a
                        href="#projects"
                        data-glass-host=""
                        class="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-solid px-6 text-sm font-semibold whitespace-nowrap select-none text-brand-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <GlassLayer material="tinted" />
                        <span>{move || dict().hero_cta_projects}</span>
                        <ArrowDownRightIcon class="size-4" />
                    </a>

                    <a
                        href="#contact"
                        data-glass-host=""
                        class="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-control-border bg-control px-6 text-sm font-semibold whitespace-nowrap select-none text-foreground shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <GlassLayer material="tinted" />
                        <span>{move || dict().hero_cta_contact}</span>
                    </a>
                </div>
            </div>
        </section>
    }
}
