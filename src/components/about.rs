use leptos::prelude::*;

use crate::app::use_app_state;
use crate::data::{dictionary, WORKING_PRINCIPLES};

#[component]
pub fn AboutProcessSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    view! {
        <section id="about" class="scroll-mt-20 border-t border-border">
            <div class="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
                <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div data-reveal="" class="lg:col-span-4">
                        <h2 class="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                            {move || dict().about_title}
                        </h2>

                        <dl class="mt-8 space-y-4 border-t border-border pt-6 text-sm">
                            <div>
                                <dt class="text-xs text-muted-foreground">
                                    {move || dict().about_location_label}
                                </dt>
                                <dd class="mt-0.5 font-medium text-foreground">
                                    {move || dict().about_location_value}
                                </dd>
                            </div>
                            <div>
                                <dt class="text-xs text-muted-foreground">
                                    {move || dict().about_focus_label}
                                </dt>
                                <dd class="mt-0.5 font-medium text-foreground">
                                    {move || dict().about_focus_value}
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div class="lg:col-span-8">
                        <div
                            data-reveal=""
                            style="--rd: 70ms;"
                            class="space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg sm:leading-relaxed"
                        >
                            <p>{move || dict().about_bio_p1}</p>
                            <p class="text-muted-foreground">{move || dict().about_bio_p2}</p>
                        </div>

                        <div class="mt-14">
                            <h3
                                data-reveal=""
                                class="text-xs font-medium text-muted-foreground"
                            >
                                {move || dict().about_approach_title}
                            </h3>

                            <div class="mt-4 divide-y divide-border border-t border-border">
                                {WORKING_PRINCIPLES
                                    .iter()
                                    .enumerate()
                                    .map(|(idx, step)| {
                                        let reveal_style = format!("--rd: {}ms;", idx.min(3) * 65);
                                        view! {
                                            <div
                                                data-reveal=""
                                                style=reveal_style
                                                class="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                                            >
                                                <div class="text-sm font-semibold text-foreground sm:col-span-4">
                                                    {move || step.title.get(state.locale.get())}
                                                </div>
                                                <p class="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                                                    {move || step.description.get(state.locale.get())}
                                                </p>
                                            </div>
                                        }
                                    })
                                    .collect_view()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    }
}
