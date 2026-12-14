use leptos::prelude::*;

use crate::app::use_app_state;
use crate::data::{dictionary, CORE_TOOLS, DISCIPLINES};

#[component]
pub fn BentoSkillsSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    view! {
        <section id="skills" class="scroll-mt-20 border-t border-border">
            <div class="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
                <h2
                    data-reveal=""
                    class="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl"
                >
                    {move || dict().skills_title}
                </h2>

                <div class="mt-10 divide-y divide-border border-y border-border">
                    {DISCIPLINES
                        .iter()
                        .enumerate()
                        .map(|(idx, item)| {
                            let tools_text = item.tools.join(", ");
                            let reveal_style = format!("--rd: {}ms;", idx.min(3) * 70);
                            view! {
                                <div
                                    data-reveal=""
                                    style=reveal_style
                                    class="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                                >
                                    <h3 class="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-foreground sm:col-span-4">
                                        {move || item.title.get(state.locale.get())}
                                    </h3>
                                    <p class="text-sm leading-relaxed text-muted-foreground sm:col-span-6">
                                        {move || item.description.get(state.locale.get())}
                                    </p>
                                    <div class="text-xs font-medium text-foreground/80 sm:col-span-2 sm:text-right">
                                        {tools_text}
                                    </div>
                                </div>
                            }
                        })
                        .collect_view()}
                </div>

                <div
                    data-reveal=""
                    style="--rd: 100ms;"
                    class="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-sm"
                >
                    <span class="text-xs text-muted-foreground">
                        {move || dict().skills_tools_heading}
                    </span>
                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-foreground">
                        {CORE_TOOLS
                            .iter()
                            .copied()
                            .enumerate()
                            .map(|(idx, tool)| {
                                view! {
                                    <>
                                        {(idx > 0).then(|| view! { <span class="text-border-strong">"/"</span> })}
                                        <span class="font-medium">{tool}</span>
                                    </>
                                }
                            })
                            .collect_view()}
                    </div>
                </div>
            </div>
        </section>
    }
}
