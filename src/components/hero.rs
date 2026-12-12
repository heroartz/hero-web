use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::{GlassBadge, GlassLayer};
use crate::components::icons::{
    ArrowDownRightIcon, AudioLinesIcon, LayersIcon, MailIcon, PaletteIcon,
};
use crate::data::dictionary;

#[component]
pub fn HeroSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    view! {
        <section id="hero" class="relative overflow-hidden">
            <div class="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]">
                <i
                    aria-hidden="true"
                    class="rivet"
                    style="left: -0.5px; bottom: -0.5px; translate: -50% 50%;"
                />
                <i
                    aria-hidden="true"
                    class="rivet"
                    style="right: -0.5px; bottom: -0.5px; translate: 50% 50%;"
                />

                <div class="relative isolate flex min-h-[min(860px,calc(100svh-16px))] flex-col items-center justify-center px-5 pt-32 pb-20 text-center sm:px-10 sm:pt-36 sm:pb-24">
                    <div
                        class="enter inline-flex flex-wrap items-center justify-center gap-2 rounded-md border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                        style="--d: 0.08s; --rise: 12px;"
                    >
                        <span class="relative flex size-2">
                            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span class="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        <span>{move || dict().hero_availability}</span>
                    </div>

                    <p
                        class="enter mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
                        style="--d: 0.16s; --rise: 10px;"
                    >
                        {move || {
                            dict()
                                .hero_disciplines
                                .into_iter()
                                .enumerate()
                                .map(|(idx, label)| {
                                    view! {
                                        <>
                                            {(idx > 0).then(|| view! { <span class="opacity-40">"/"</span> })}
                                            <span>{label}</span>
                                        </>
                                    }
                                })
                                .collect_view()
                        }}
                    </p>

                    <h1
                        class="enter mt-4 max-w-[18ch] font-[family-name:var(--font-display)] text-[42px] font-extrabold leading-[1.03] tracking-[-0.025em] text-balance text-foreground sm:text-[clamp(48px,6.4vw,88px)]"
                        style="--d: 0.24s; --rise: 16px;"
                    >
                        {move || dict().hero_headline_lead}
                        " "
                        <span class="text-brand">{move || dict().hero_headline_accent}</span>
                    </h1>

                    <p
                        class="enter mt-6 max-w-[56ch] text-base leading-relaxed text-balance text-muted-foreground sm:text-[18px]"
                        style="--d: 0.34s; --rise: 12px;"
                    >
                        {move || dict().hero_manifesto}
                    </p>

                    <div
                        class="enter mt-10 flex flex-wrap items-center justify-center gap-3"
                        style="--d: 0.44s; --rise: 12px;"
                    >
                        <a
                            href="#projects"
                            data-glass-host=""
                            class="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3291ff] px-6 text-[15px] font-semibold whitespace-nowrap select-none text-white outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2"
                        >
                            <GlassLayer material="tinted" />
                            <span>{move || dict().hero_cta_projects}</span>
                            <ArrowDownRightIcon class="size-[18px]" />
                        </a>

                        <a
                            href="#contact"
                            data-glass-host=""
                            class="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-6 text-[15px] font-semibold whitespace-nowrap select-none text-neutral-900 shadow-sm backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                        >
                            <GlassLayer material="clear" tint=0.25 />
                            <MailIcon class="size-[18px]" />
                            <span>{move || dict().hero_cta_contact}</span>
                        </a>
                    </div>

                    <div
                        class="enter mt-16 grid w-full max-w-5xl grid-cols-1 gap-5 text-left md:grid-cols-3"
                        style="--d: 0.54s; --rise: 16px;"
                    >
                        {move || {
                            dict()
                                .hero_pillars
                                .into_iter()
                                .enumerate()
                                .map(|(idx, pillar)| {
                                    let accent_class = match idx {
                                        0 => "flex size-8 items-center justify-center rounded-md border border-border bg-background/70 text-amber-600 dark:text-amber-400",
                                        1 => "flex size-8 items-center justify-center rounded-md border border-border bg-background/70 text-brand",
                                        _ => "flex size-8 items-center justify-center rounded-md border border-border bg-background/70 text-violet-600 dark:text-violet-400",
                                    };
                                    view! {
                                        <div class="relative isolate overflow-hidden rounded-xl border border-border bg-stage p-2.5">
                                            <div
                                                aria-hidden="true"
                                                class="pointer-events-none absolute inset-0 opacity-60"
                                                style="background-image: linear-gradient(to right, var(--rail) 1px, transparent 1px), linear-gradient(to bottom, var(--rail) 1px, transparent 1px); background-size: 28px 28px;"
                                            />

                                            <div
                                                data-glass-host=""
                                                style="box-shadow: 0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08);"
                                                class="relative flex h-full min-h-[168px] w-full flex-col justify-between rounded-lg border border-transparent bg-white/85 p-5 text-neutral-900 backdrop-blur-[3.5px] backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/62 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                                            >
                                                <GlassLayer material="clear" preset="card" blur=3.5 />
                                                <div class="flex items-center justify-between gap-2">
                                                    <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
                                                        {pillar.tag}
                                                    </span>
                                                    <span class=accent_class>
                                                        {match idx {
                                                            0 => view! { <PaletteIcon class="size-4" /> }.into_any(),
                                                            1 => view! { <LayersIcon class="size-4" /> }.into_any(),
                                                            _ => view! { <AudioLinesIcon class="size-4" /> }.into_any(),
                                                        }}
                                                    </span>
                                                </div>

                                                <div class="mt-5">
                                                    <h2 class="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                                                        {pillar.title}
                                                    </h2>
                                                    <p class="mt-1 text-xs leading-relaxed opacity-75 sm:text-[13px]">
                                                        {pillar.desc}
                                                    </p>
                                                </div>
                                            </div>

                                            {(idx == 1).then(|| view! {
                                                <GlassBadge
                                                    text="2026"
                                                    class="absolute top-2 right-2 bg-[#0b0b0c] text-white dark:bg-white dark:text-[#0b0b0c]"
                                                />
                                            })}
                                        </div>
                                    }
                                })
                                .collect_view()
                        }}
                    </div>
                </div>
            </div>
        </section>
    }
}
