use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::{GlassLayer, GlassLens};
use crate::components::icons::{AudioLinesIcon, LayersIcon, PaletteIcon, SparklesIcon};
use crate::data::{dictionary, SKILL_GROUPS};

#[derive(Clone, Copy, PartialEq, Eq)]
enum MetricScope {
    All,
    UiUx,
    Graphic,
    Production,
}

impl MetricScope {
    const fn metrics(self) -> (u32, u32, u32) {
        match self {
            Self::All => (8, 45, 3),
            Self::UiUx => (6, 21, 1),
            Self::Graphic => (8, 16, 1),
            Self::Production => (7, 14, 1),
        }
    }
}

const EQ_BARS: [u8; 12] = [42, 78, 56, 92, 64, 84, 48, 74, 60, 88, 52, 70];

#[component]
pub fn BentoSkillsSection() -> impl IntoView {
    let state = use_app_state();
    let scope = RwSignal::new(MetricScope::All);
    let dict = move || dictionary(state.locale.get());

    let ui_ux = &SKILL_GROUPS[0];
    let graphic = &SKILL_GROUPS[1];
    let production = &SKILL_GROUPS[2];

    view! {
        <section id="skills" class="scroll-mt-20 border-t border-rail">
            <div class="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-rail px-5 py-20 sm:w-[calc(100%-3rem)] sm:px-10 sm:py-24">
                <i
                    aria-hidden="true"
                    class="rivet"
                    style="left: -0.5px; top: -0.5px; translate: -50% -50%;"
                />
                <i
                    aria-hidden="true"
                    class="rivet"
                    style="right: -0.5px; top: -0.5px; translate: 50% -50%;"
                />

                <div class="max-w-2xl">
                    <span class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                        {move || dict().skills_eyebrow}
                    </span>
                    <h2 class="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
                        {move || dict().skills_title}
                    </h2>
                    <p class="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {move || dict().skills_subtitle}
                    </p>
                </div>

                <div class="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div class="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-7">
                        <div>
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                                        <LayersIcon class="size-3.5 text-[#3291ff]" />
                                        <span>{move || ui_ux.subtitle.get(state.locale.get())}</span>
                                    </span>
                                    <h3 class="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                                        {move || ui_ux.title.get(state.locale.get())}
                                    </h3>
                                </div>
                                <span class="font-mono text-xs font-semibold text-muted-foreground">
                                    {ui_ux.code}
                                </span>
                            </div>

                            <p class="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                {move || ui_ux.description.get(state.locale.get())}
                            </p>

                            <div class="mt-6 grid grid-cols-1 gap-3">
                                {ui_ux
                                    .tools
                                    .iter()
                                    .map(|tool| {
                                        let width_style = format!("width: {}%;", tool.level);
                                        view! {
                                            <div class="rounded-lg border border-border bg-muted/50 p-3.5">
                                                <div class="flex items-center justify-between gap-2">
                                                    <span class="text-sm font-semibold text-foreground">
                                                        {tool.name}
                                                    </span>
                                                    <span class="font-mono text-xs font-semibold text-brand tabular-nums">
                                                        {format!("{}%", tool.level)}
                                                    </span>
                                                </div>
                                                <p class="mt-0.5 text-xs text-muted-foreground">
                                                    {move || tool.note.get(state.locale.get())}
                                                </p>
                                                <div class="mt-2.5 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                                                    <div
                                                        class="h-full rounded-xs bg-brand transition-all duration-700"
                                                        style=width_style
                                                    />
                                                </div>
                                            </div>
                                        }
                                    })
                                    .collect_view()}
                            </div>
                        </div>

                        <div class="mt-5 flex flex-wrap gap-2 pt-2">
                            {ui_ux
                                .highlights
                                .iter()
                                .map(|h| {
                                    view! {
                                        <span class="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground">
                                            {move || h.get(state.locale.get())}
                                        </span>
                                    }
                                })
                                .collect_view()}
                        </div>
                    </div>

                    <div class="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-5">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                                    <PaletteIcon class="size-3.5 text-amber-500" />
                                    <span>{move || graphic.subtitle.get(state.locale.get())}</span>
                                </span>
                                <span class="font-mono text-xs font-semibold text-muted-foreground">
                                    {graphic.code}
                                </span>
                            </div>

                            <h3 class="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                                {move || graphic.title.get(state.locale.get())}
                            </h3>
                            <p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                {move || graphic.description.get(state.locale.get())}
                            </p>

                            <div class="mt-5 space-y-3">
                                {graphic
                                    .tools
                                    .iter()
                                    .map(|tool| {
                                        let width_style = format!("width: {}%;", tool.level);
                                        view! {
                                            <div class="rounded-lg border border-border bg-muted/50 p-3.5">
                                                <div class="flex items-center justify-between">
                                                    <span class="text-sm font-semibold text-foreground">
                                                        {tool.name}
                                                    </span>
                                                    <span class="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                                                        {format!("{}%", tool.level)}
                                                    </span>
                                                </div>
                                                <p class="mt-0.5 text-xs text-muted-foreground">
                                                    {move || tool.note.get(state.locale.get())}
                                                </p>
                                                <div class="mt-2 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                                                    <div
                                                        class="h-full rounded-xs bg-amber-500 transition-all duration-700"
                                                        style=width_style
                                                    />
                                                </div>
                                            </div>
                                        }
                                    })
                                    .collect_view()}
                            </div>
                        </div>

                        <div class="mt-5 flex flex-wrap gap-2 pt-2">
                            {graphic
                                .highlights
                                .iter()
                                .map(|h| {
                                    view! {
                                        <span class="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground">
                                            {move || h.get(state.locale.get())}
                                        </span>
                                    }
                                })
                                .collect_view()}
                        </div>
                    </div>

                    <div class="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-6">
                        <div>
                            <div class="flex items-start justify-between gap-2">
                                <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                                    <AudioLinesIcon class="size-3.5 text-violet-500" />
                                    <span>{move || production.subtitle.get(state.locale.get())}</span>
                                </span>
                                <span class="font-mono text-xs font-semibold text-muted-foreground">
                                    {production.code}
                                </span>
                            </div>

                            <h3 class="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                                {move || production.title.get(state.locale.get())}
                            </h3>
                            <p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                {move || production.description.get(state.locale.get())}
                            </p>

                            <div class="mt-5 flex items-center justify-between gap-4 rounded-lg border border-border bg-stage px-4 py-3">
                                <div class="flex items-center gap-2">
                                    <span class="size-2 rounded-xs bg-violet-500" />
                                    <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        {move || dict().skills_live_synth}
                                    </span>
                                </div>
                                <div aria-hidden="true" class="flex h-7 items-end gap-1">
                                    {EQ_BARS
                                        .into_iter()
                                        .enumerate()
                                        .map(|(idx, height)| {
                                            let style = format!(
                                                "--eq-max: {:.2}; --eq-dur: {:.2}s; --eq-delay: {:.2}s;",
                                                f64::from(height) / 100.0,
                                                1.35 + (idx % 4) as f64 * 0.25,
                                                idx as f64 * 0.08
                                            );
                                            view! {
                                                <span
                                                    class="eq-bar h-full w-1 rounded-xs bg-violet-500/85 will-change-transform"
                                                    style=style
                                                />
                                            }
                                        })
                                        .collect_view()}
                                </div>
                            </div>

                            <div class="mt-4 space-y-3">
                                {production
                                    .tools
                                    .iter()
                                    .map(|tool| {
                                        let width_style = format!("width: {}%;", tool.level);
                                        view! {
                                            <div class="rounded-lg border border-border bg-muted/50 p-3.5">
                                                <div class="flex items-center justify-between">
                                                    <span class="text-sm font-semibold text-foreground">
                                                        {tool.name}
                                                    </span>
                                                    <span class="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                                                        {format!("{}%", tool.level)}
                                                    </span>
                                                </div>
                                                <p class="mt-0.5 text-xs text-muted-foreground">
                                                    {move || tool.note.get(state.locale.get())}
                                                </p>
                                                <div class="mt-2 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                                                    <div
                                                        class="h-full rounded-xs bg-violet-500 transition-all duration-700"
                                                        style=width_style
                                                    />
                                                </div>
                                            </div>
                                        }
                                    })
                                    .collect_view()}
                            </div>
                        </div>

                        <div class="mt-5 flex flex-wrap gap-2 pt-2">
                            {production
                                .highlights
                                .iter()
                                .map(|h| {
                                    view! {
                                        <span class="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground">
                                            {move || h.get(state.locale.get())}
                                        </span>
                                    }
                                })
                                .collect_view()}
                        </div>
                    </div>

                    <div class="relative isolate flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-stage p-3 sm:p-4 lg:col-span-6">
                        <div
                            aria-hidden="true"
                            class="pointer-events-none absolute inset-0 opacity-60"
                            style="background-image: linear-gradient(to right, var(--rail) 1px, transparent 1px), linear-gradient(to bottom, var(--rail) 1px, transparent 1px); background-size: 28px 28px;"
                        />

                        <div
                            data-glass-host=""
                            style="box-shadow: 0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08);"
                            class="relative flex h-full w-full flex-col justify-between rounded-lg border border-transparent bg-white/85 p-6 text-neutral-900 backdrop-blur-[4px] backdrop-saturate-150 sm:p-7 dark:border-white/45 dark:bg-[#282828]/62 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                        >
                            <GlassLayer material="clear" preset="card" blur=4.0 />
                            <div>
                                <div class="flex flex-wrap items-center justify-between gap-3">
                                    <span class="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/70 px-2.5 py-1 text-xs font-semibold">
                                        <SparklesIcon class="size-3.5 text-brand" />
                                        <span>"360° Creative Pipeline"</span>
                                    </span>

                                    <div
                                        role="tablist"
                                        aria-label="Discipline metrics"
                                        data-glass-host=""
                                        class="relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]"
                                    >
                                        <GlassLens />
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected=move || scope.get() == MetricScope::All
                                            on:click=move |_| scope.set(MetricScope::All)
                                            class=move || {
                                                if scope.get() == MetricScope::All {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                                } else {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                                }
                                            }
                                        >
                                            <Show when=move || scope.get() == MetricScope::All>
                                                <span
                                                    aria-hidden="true"
                                                    data-glass-highlight=""
                                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                                />
                                            </Show>
                                            <span class="relative z-20">{move || dict().filter_all}</span>
                                        </button>
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected=move || scope.get() == MetricScope::UiUx
                                            on:click=move |_| scope.set(MetricScope::UiUx)
                                            class=move || {
                                                if scope.get() == MetricScope::UiUx {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                                } else {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                                }
                                            }
                                        >
                                            <Show when=move || scope.get() == MetricScope::UiUx>
                                                <span
                                                    aria-hidden="true"
                                                    data-glass-highlight=""
                                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                                />
                                            </Show>
                                            <span class="relative z-20">"UI/UX"</span>
                                        </button>
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected=move || scope.get() == MetricScope::Graphic
                                            on:click=move |_| scope.set(MetricScope::Graphic)
                                            class=move || {
                                                if scope.get() == MetricScope::Graphic {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                                } else {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                                }
                                            }
                                        >
                                            <Show when=move || scope.get() == MetricScope::Graphic>
                                                <span
                                                    aria-hidden="true"
                                                    data-glass-highlight=""
                                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                                />
                                            </Show>
                                            <span class="relative z-20">"Visual"</span>
                                        </button>
                                        <button
                                            type="button"
                                            role="tab"
                                            aria-selected=move || scope.get() == MetricScope::Production
                                            on:click=move |_| scope.set(MetricScope::Production)
                                            class=move || {
                                                if scope.get() == MetricScope::Production {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                                } else {
                                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                                }
                                            }
                                        >
                                            <Show when=move || scope.get() == MetricScope::Production>
                                                <span
                                                    aria-hidden="true"
                                                    data-glass-highlight=""
                                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                                />
                                            </Show>
                                            <span class="relative z-20">"Audio"</span>
                                        </button>
                                    </div>
                                </div>

                                <h3 class="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
                                    {move || dict().skills_synergy_title}
                                </h3>
                                <p class="mt-2.5 text-sm leading-relaxed opacity-80 sm:text-base">
                                    {move || dict().skills_synergy_body}
                                </p>

                                <div class="mt-6 flex flex-wrap gap-2">
                                    {[
                                        "Figma · UI/UX",
                                        "Figma & Photoshop · Visual",
                                        "FL Studio · Audio",
                                    ]
                                    .into_iter()
                                    .map(|flow| {
                                        view! {
                                            <span class="rounded-md border border-black/10 bg-black/[0.04] px-2.5 py-1 font-mono text-xs font-medium dark:border-white/15 dark:bg-white/[0.08]">
                                                {flow}
                                            </span>
                                        }
                                    })
                                    .collect_view()}
                                </div>
                            </div>

                            <div class="mt-8 grid grid-cols-3 gap-3 border-t border-black/10 pt-6 dark:border-white/15">
                                <div class="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                                    <div class="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                                        {move || format!("{}+", scope.get().metrics().0)}
                                    </div>
                                    <div class="mt-1 text-[11px] font-medium opacity-75">
                                        {move || dict().skills_stat_years}
                                    </div>
                                </div>

                                <div class="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                                    <div class="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                                        {move || format!("{}+", scope.get().metrics().1)}
                                    </div>
                                    <div class="mt-1 text-[11px] font-medium opacity-75">
                                        {move || dict().skills_stat_shipped}
                                    </div>
                                </div>

                                <div class="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                                    <div class="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                                        {move || scope.get().metrics().2}
                                    </div>
                                    <div class="mt-1 text-[11px] font-medium opacity-75">
                                        {move || dict().skills_stat_disciplines}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    }
}
