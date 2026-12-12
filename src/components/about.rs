use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::GlassLayer;
use crate::components::icons::{CompassIcon, MapPinIcon};
use crate::data::{dictionary, Discipline, METHODOLOGY_STEPS};

#[component]
pub fn AboutProcessSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    view! {
        <section id="about" class="scroll-mt-20 border-t border-rail">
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
                        {move || dict().about_eyebrow}
                    </span>
                    <h2 class="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
                        {move || dict().about_title}
                    </h2>
                    <p class="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {move || dict().about_subtitle}
                    </p>
                </div>

                <div class="mt-10 rounded-xl border border-border bg-surface p-6 sm:p-9">
                    <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div class="flex flex-col gap-3.5 lg:col-span-4">
                            <div class="relative isolate flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-stage p-5">
                                <div
                                    aria-hidden="true"
                                    class="pointer-events-none absolute inset-0 opacity-65"
                                    style="background-image: linear-gradient(to right, var(--rail) 1px, transparent 1px), linear-gradient(to bottom, var(--rail) 1px, transparent 1px); background-size: 24px 24px;"
                                />

                                <div
                                    data-glass-host=""
                                    style="box-shadow: 0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08);"
                                    class="relative flex size-28 items-center justify-center rounded-xl border border-transparent bg-white/35 text-neutral-900 backdrop-blur-[2px] backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/35 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                                >
                                    <GlassLayer material="clear" preset="card" blur=2.0 tint=0.35 />
                                    <span class="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
                                        {move || dict().brand_monogram}
                                    </span>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                                <div class="flex items-center gap-3 rounded-lg border border-border bg-muted/60 px-4 py-3">
                                    <MapPinIcon class="size-4 shrink-0 text-brand" />
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                            {move || dict().about_location_label}
                                        </div>
                                        <div class="text-xs font-semibold text-foreground">
                                            {move || dict().about_location_value}
                                        </div>
                                    </div>
                                </div>

                                <div class="flex items-center gap-3 rounded-lg border border-border bg-muted/60 px-4 py-3">
                                    <CompassIcon class="size-4 shrink-0 text-violet-500" />
                                    <div>
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                            {move || dict().about_focus_label}
                                        </div>
                                        <div class="text-xs font-semibold text-foreground">
                                            {move || dict().about_focus_value}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-4 lg:col-span-8">
                            <h3 class="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
                                {move || dict().about_bio_heading}
                            </h3>
                            <p class="text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                                {move || dict().about_bio_p1}
                            </p>
                            <p class="text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                                {move || dict().about_bio_p2}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="mt-10">
                    <h3 class="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        {move || dict().about_workflow_title}
                    </h3>

                    <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {METHODOLOGY_STEPS
                            .iter()
                            .map(|step| {
                                view! {
                                    <div class="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong">
                                        <div>
                                            <div class="flex items-center justify-between">
                                                <span class="inline-flex size-9 items-center justify-center rounded-md border border-border bg-stage font-mono text-xs font-bold text-foreground">
                                                    {step.number}
                                                </span>
                                                <div class="flex gap-1.5">
                                                    {step
                                                        .disciplines
                                                        .iter()
                                                        .copied()
                                                        .map(|d| {
                                                            let dot_class = match d {
                                                                Discipline::UiUx => "size-2 rounded-xs bg-[#3291ff]",
                                                                Discipline::Graphic => "size-2 rounded-xs bg-amber-500",
                                                                Discipline::Production => "size-2 rounded-xs bg-violet-500",
                                                            };
                                                            view! { <span class=dot_class /> }
                                                        })
                                                        .collect_view()}
                                                </div>
                                            </div>

                                            <h4 class="mt-4 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-foreground">
                                                {move || step.title.get(state.locale.get())}
                                            </h4>
                                            <p class="mt-0.5 text-xs font-medium text-brand">
                                                {move || step.subtitle.get(state.locale.get())}
                                            </p>
                                            <p class="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                                {move || step.description.get(state.locale.get())}
                                            </p>
                                        </div>

                                        <div class="mt-4 flex flex-wrap gap-1.5 pt-2">
                                            {step
                                                .disciplines
                                                .iter()
                                                .copied()
                                                .map(|d| {
                                                    let label = match d {
                                                        Discipline::UiUx => "UI/UX",
                                                        Discipline::Graphic => "Graphic",
                                                        Discipline::Production => "Audio",
                                                    };
                                                    view! {
                                                        <span class="rounded-md border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                                            {label}
                                                        </span>
                                                    }
                                                })
                                                .collect_view()}
                                        </div>
                                    </div>
                                }
                            })
                            .collect_view()}
                    </div>
                </div>
            </div>
        </section>
    }
}
