use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::GlassLens;
use crate::components::project_modal::ProjectModal;
use crate::data::{dictionary, Discipline, FilterCategory, Project, ProjectMedia, PROJECTS};

#[component]
fn ProjectBlock(
    project: &'static Project,
    on_select: Callback<&'static Project>,
) -> impl IntoView {
    let state = use_app_state();
    let tools_line = project.tools.join(", ");

    view! {
        <button
            type="button"
            on:click=move |_| on_select.run(project)
            class="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
            <div class="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-stage">
                {match project.media {
                    ProjectMedia::Image { src, .. } => view! {
                        <img
                            src=src
                            alt=move || project.title.get(state.locale.get())
                            width="1440"
                            height="740"
                            loading="lazy"
                            decoding="async"
                            class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                    }
                    .into_any(),
                    ProjectMedia::YouTube(yt) => {
                        let webp_src =
                            format!("https://i.ytimg.com/vi_webp/{}/maxresdefault.webp", yt.video_id);
                        let jpg_src =
                            format!("https://i.ytimg.com/vi/{}/maxresdefault.jpg", yt.video_id);
                        view! {
                            <picture>
                                <source srcset=webp_src type="image/webp" />
                                <img
                                    src=jpg_src
                                    alt=move || project.title.get(state.locale.get())
                                    width="1280"
                                    height="720"
                                    loading="lazy"
                                    decoding="async"
                                    class="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                />
                            </picture>
                        }
                        .into_any()
                    }
                }}
            </div>

            <div class="mt-4 flex items-baseline justify-between gap-4">
                <h3 class="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-brand">
                    {move || project.title.get(state.locale.get())}
                </h3>
                <span class="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {format!("{} · {}", project.year, tools_line)}
                </span>
            </div>

            <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {move || project.summary.get(state.locale.get())}
            </p>
        </button>
    }
}

#[component]
pub fn PortfolioSection() -> impl IntoView {
    let state = use_app_state();
    let active_filter = RwSignal::new(FilterCategory::All);
    let selected_project = RwSignal::new(None::<&'static Project>);
    let dict = move || dictionary(state.locale.get());

    let has_ui_ux = PROJECTS.iter().any(|p| p.category == Discipline::UiUx);
    let has_graphic = PROJECTS.iter().any(|p| p.category == Discipline::Graphic);
    let has_production = PROJECTS
        .iter()
        .any(|p| p.category == Discipline::Production);

    let filtered_projects = move || {
        let filter = active_filter.get();
        PROJECTS
            .iter()
            .filter(move |p| match filter {
                FilterCategory::All => true,
                FilterCategory::UiUx => p.category == Discipline::UiUx,
                FilterCategory::Graphic => p.category == Discipline::Graphic,
                FilterCategory::Production => p.category == Discipline::Production,
            })
            .collect::<Vec<_>>()
    };

    let on_select = Callback::new(move |p: &'static Project| {
        selected_project.set(Some(p));
    });

    view! {
        <section id="projects" class="scroll-mt-20 border-t border-border">
            <div class="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
                <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <h2 class="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                        {move || dict().portfolio_title}
                    </h2>

                    <div class="no-scrollbar max-w-full overflow-x-auto py-1 -my-1 sm:overflow-visible">
                        <div
                            role="tablist"
                            aria-label=move || dict().portfolio_title
                            data-glass-host=""
                            class="relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]"
                        >
                            <GlassLens />
                            <button
                                type="button"
                                role="tab"
                                aria-selected=move || active_filter.get() == FilterCategory::All
                                on:click=move |_| active_filter.set(FilterCategory::All)
                                class=move || {
                                    if active_filter.get() == FilterCategory::All {
                                        "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                    } else {
                                        "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                    }
                                }
                            >
                                <Show when=move || active_filter.get() == FilterCategory::All>
                                    <span
                                        aria-hidden="true"
                                        data-glass-highlight=""
                                        class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                    />
                                </Show>
                                <span class="relative z-20">{move || dict().filter_all}</span>
                            </button>

                            {has_ui_ux.then(|| view! {
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected=move || active_filter.get() == FilterCategory::UiUx
                                    on:click=move |_| active_filter.set(FilterCategory::UiUx)
                                    class=move || {
                                        if active_filter.get() == FilterCategory::UiUx {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::UiUx>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                        />
                                    </Show>
                                    <span class="relative z-20">{move || dict().filter_ui_ux}</span>
                                </button>
                            })}

                            {has_graphic.then(|| view! {
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected=move || active_filter.get() == FilterCategory::Graphic
                                    on:click=move |_| active_filter.set(FilterCategory::Graphic)
                                    class=move || {
                                        if active_filter.get() == FilterCategory::Graphic {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::Graphic>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                        />
                                    </Show>
                                    <span class="relative z-20">{move || dict().filter_graphic}</span>
                                </button>
                            })}

                            {has_production.then(|| view! {
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected=move || active_filter.get() == FilterCategory::Production
                                    on:click=move |_| active_filter.set(FilterCategory::Production)
                                    class=move || {
                                        if active_filter.get() == FilterCategory::Production {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::Production>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                        />
                                    </Show>
                                    <span class="relative z-20">{move || dict().filter_production}</span>
                                </button>
                            })}
                        </div>
                    </div>
                </div>

                <div class="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                    {move || {
                        filtered_projects()
                            .into_iter()
                            .map(|project| {
                                view! { <ProjectBlock project=project on_select=on_select /> }
                            })
                            .collect_view()
                    }}
                </div>
            </div>

            <ProjectModal selected=selected_project />
        </section>
    }
}
