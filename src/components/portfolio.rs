use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;

use crate::app::{is_plain_left_click, use_app_state};
use crate::components::glass::{observe_reveals, GlassLens};
use crate::data::{dictionary, Discipline, FilterCategory, Project, ProjectMedia, PROJECTS};

#[component]
fn ProjectBlock(project: &'static Project, index: usize) -> impl IntoView {
    let state = use_app_state();
    let tools_line = project.tools.join(", ");
    let href = format!("/projects/{}", project.slug);
    let delay_ms = (index.min(3)) * 75;
    let reveal_style = format!("--rd: {delay_ms}ms;");

    view! {
        <a
            href=href
            data-reveal=""
            style=reveal_style
            on:click=move |ev| {
                if is_plain_left_click(&ev) {
                    ev.prevent_default();
                    state.navigate_project(project);
                }
            }
            class="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
            <div class="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-stage">
                {match project.media {
                    ProjectMedia::Image { src, .. } => {
                        let loading_mode = if index == 0 { "eager" } else { "lazy" };
                        let priority = if index == 0 { Some("high") } else { None };
                        view! {
                            <img
                                src=src
                                alt=move || project.title.get(state.locale.get())
                                width="1440"
                                height="740"
                                loading=loading_mode
                                fetchpriority=priority
                                decoding="async"
                                class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                            />
                        }
                        .into_any()
                    }
                    ProjectMedia::YouTube(yt) => {
                        let webp_srcset = format!(
                            "https://i.ytimg.com/vi_webp/{0}/hqdefault.webp 480w, https://i.ytimg.com/vi_webp/{0}/maxresdefault.webp 1280w",
                            yt.video_id
                        );
                        let jpg_src =
                            format!("https://i.ytimg.com/vi/{}/hqdefault.jpg", yt.video_id);
                        view! {
                            <picture>
                                <source
                                    srcset=webp_srcset
                                    sizes="(max-width: 768px) calc(100vw - 48px), 520px"
                                    type="image/webp"
                                />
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
                <h3 class="min-w-0 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-brand">
                    {move || project.title.get(state.locale.get())}
                </h3>
                <div class="flex shrink-0 items-baseline gap-2.5 text-xs text-muted-foreground">
                    <span class="tabular-nums">{project.year}</span>
                    <span>{tools_line}</span>
                </div>
            </div>

            <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {move || project.summary.get(state.locale.get())}
            </p>
        </a>
    }
}

#[component]
pub fn PortfolioSection() -> impl IntoView {
    let state = use_app_state();
    let active_filter = RwSignal::new(FilterCategory::All);
    let dict = move || dictionary(state.locale.get());

    // Re-observe reveal targets and refresh cached scroll-spy offsets when filter tabs swap project cards.
    Effect::new(move |_| {
        let _filter = active_filter.get();
        state.layout_version.update(|v| *v = v.wrapping_add(1));
        if let Some(win) = web_sys::window() {
            let cb = Closure::once(move || {
                observe_reveals();
            });
            if win.request_animation_frame(cb.as_ref().unchecked_ref()).is_ok() {
                cb.forget();
                return;
            }
        }
        observe_reveals();
    });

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

    view! {
        <section id="projects" class="scroll-mt-20 border-t border-border">
            <div class="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
                <div
                    data-reveal=""
                    class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                >
                    <h2 class="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                        {move || dict().portfolio_title}
                    </h2>

                    <div class="no-scrollbar max-w-full overflow-x-auto py-1 -my-1 sm:overflow-visible">
                        <div
                            role="tablist"
                            aria-label=move || dict().portfolio_title
                            data-glass-host=""
                            class="relative isolate inline-flex items-center gap-1 rounded-full bg-pill-track p-1"
                        >
                            <GlassLens />
                            <button
                                type="button"
                                role="tab"
                                aria-selected=move || active_filter.get() == FilterCategory::All
                                on:click=move |_| active_filter.set(FilterCategory::All)
                                class=move || {
                                    if active_filter.get() == FilterCategory::All {
                                        "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-foreground transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-muted-foreground"
                                    } else {
                                        "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none"
                                    }
                                }
                            >
                                <Show when=move || active_filter.get() == FilterCategory::All>
                                    <span
                                        aria-hidden="true"
                                        data-glass-highlight=""
                                        class="absolute inset-0 rounded-full bg-pill-thumb [[data-glass-moving]_&]:opacity-0"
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
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-foreground transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-muted-foreground"
                                        } else {
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::UiUx>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-pill-thumb [[data-glass-moving]_&]:opacity-0"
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
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-foreground transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-muted-foreground"
                                        } else {
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::Graphic>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-pill-thumb [[data-glass-moving]_&]:opacity-0"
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
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-foreground transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-muted-foreground"
                                        } else {
                                            "relative inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [[data-glass-moving]_&]:transition-none"
                                        }
                                    }
                                >
                                    <Show when=move || active_filter.get() == FilterCategory::Production>
                                        <span
                                            aria-hidden="true"
                                            data-glass-highlight=""
                                            class="absolute inset-0 rounded-full bg-pill-thumb [[data-glass-moving]_&]:opacity-0"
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
                            .enumerate()
                            .map(|(idx, project)| {
                                view! { <ProjectBlock project=project index=idx /> }
                            })
                            .collect_view()
                    }}
                </div>
            </div>
        </section>
    }
}
