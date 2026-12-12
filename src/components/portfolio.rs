use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::{GlassBadge, GlassLayer, GlassLens};
use crate::components::icons::{
    ArrowUpRightIcon, AudioLinesIcon, ExternalLinkIcon, LayersIcon, PaletteIcon, PlayIcon,
};
use crate::components::project_modal::ProjectModal;
use crate::data::{
    dictionary, Discipline, FilterCategory, Locale, Project, ProjectMedia, PROJECTS,
};

#[component]
fn ProjectCard(
    project: &'static Project,
    on_select: Callback<&'static Project>,
) -> impl IntoView {
    let state = use_app_state();
    let playing_embed = RwSignal::new(false);
    let dict = move || dictionary(state.locale.get());

    let category_label = move || {
        let d = dict();
        match project.category {
            Discipline::UiUx => d.filter_ui_ux,
            Discipline::Graphic => d.filter_graphic,
            Discipline::Production => d.filter_production,
        }
    };

    view! {
        <article
            on:click=move |_| on_select.run(project)
            role="button"
            tabindex="0"
            on:keydown=move |ev: web_sys::KeyboardEvent| {
                let key = ev.key();
                if key == "Enter" || key == " " {
                    ev.prevent_default();
                    on_select.run(project);
                }
            }
            class="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-surface p-3 transition-colors duration-200 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            {match project.media {
                ProjectMedia::Image { src, .. } => view! {
                    <div class="relative h-56 w-full overflow-hidden rounded-lg border border-border bg-[#090d16]">
                        <img
                            src=src
                            alt=move || project.title.get(state.locale.get())
                            loading="lazy"
                            class="h-full w-full object-cover object-top transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]"
                        />
                        <div
                            aria-hidden="true"
                            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
                        />

                        <span class="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                            {match project.category {
                                Discipline::UiUx => view! { <LayersIcon class="size-3" /> }.into_any(),
                                Discipline::Graphic => view! { <PaletteIcon class="size-3" /> }.into_any(),
                                Discipline::Production => view! { <AudioLinesIcon class="size-3" /> }.into_any(),
                            }}
                            <span>{category_label}</span>
                        </span>

                        {project.featured.then(|| view! {
                            <GlassBadge
                                text=project.year
                                class="absolute top-2.5 right-2.5 bg-[#3291ff] text-white"
                            />
                        })}

                        <div
                            class="absolute right-3 bottom-3"
                            on:click=move |ev| ev.stop_propagation()
                        >
                            <button
                                type="button"
                                data-glass-host=""
                                on:click=move |_| on_select.run(project)
                                class="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white/60 px-4 text-[13px] font-semibold whitespace-nowrap select-none text-neutral-900 shadow-sm backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                            >
                                <GlassLayer material="clear" tint=0.22 />
                                <span>{move || dict().inspect_case}</span>
                                <ArrowUpRightIcon class="size-3.5" />
                            </button>
                        </div>
                    </div>
                }
                .into_any(),
                ProjectMedia::YouTube(yt) => {
                    let embed_src = format!(
                        "https://www.youtube-nocookie.com/embed/{}?start={}&autoplay=1&rel=0",
                        yt.video_id, yt.start_seconds
                    );
                    let thumb_src =
                        format!("https://i.ytimg.com/vi/{}/maxresdefault.jpg", yt.video_id);
                    view! {
                        <div
                            class="relative h-56 w-full overflow-hidden rounded-lg border border-border bg-[#0c0d12]"
                            on:click=move |ev| {
                                if playing_embed.get() {
                                    ev.stop_propagation();
                                }
                            }
                        >
                            <Show
                                when=move || playing_embed.get()
                                fallback=move || {
                                    let thumb = thumb_src.clone();
                                    view! {
                                        <img
                                            src=thumb
                                            alt=move || project.title.get(state.locale.get())
                                            loading="lazy"
                                            class="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]"
                                        />
                                        <div
                                            aria-hidden="true"
                                            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35"
                                        />

                                        <span class="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                                            <AudioLinesIcon class="size-3" />
                                            <span>{category_label}</span>
                                        </span>

                                        <GlassBadge
                                            text=yt.duration_formatted
                                            class="absolute top-2.5 right-2.5 bg-[#3291ff] text-white"
                                        />

                                        <div
                                            class="absolute inset-0 flex items-center justify-center"
                                            on:click=move |ev| ev.stop_propagation()
                                        >
                                            <button
                                                type="button"
                                                aria-label=move || {
                                                    if state.locale.get() == Locale::Tr {
                                                        "Videoyu oynat"
                                                    } else {
                                                        "Play video"
                                                    }
                                                }
                                                on:click=move |_| playing_embed.set(true)
                                                class="inline-flex size-14 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                            >
                                                <PlayIcon class="ml-0.5 size-6" />
                                            </button>
                                        </div>

                                        <span class="absolute bottom-3 left-3 hidden max-w-[55%] truncate rounded-md bg-black/60 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md sm:inline-block">
                                            {format!("{} · Music by Hero", yt.channel)}
                                        </span>

                                        <div
                                            class="absolute right-3 bottom-3"
                                            on:click=move |ev| ev.stop_propagation()
                                        >
                                            <button
                                                type="button"
                                                data-glass-host=""
                                                on:click=move |_| on_select.run(project)
                                                class="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white/60 px-4 text-[13px] font-semibold whitespace-nowrap select-none text-neutral-900 shadow-sm backdrop-blur-md outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                                            >
                                                <GlassLayer material="clear" tint=0.22 />
                                                <span>{move || dict().inspect_case}</span>
                                                <ArrowUpRightIcon class="size-3.5" />
                                            </button>
                                        </div>
                                    }
                                }
                            >
                                <iframe
                                    src=embed_src.clone()
                                    title=move || project.title.get(state.locale.get())
                                    class="h-full w-full border-0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerpolicy="strict-origin-when-cross-origin"
                                    allowfullscreen=true
                                />
                            </Show>
                        </div>
                    }
                    .into_any()
                }
            }}

            <div class="flex flex-1 flex-col justify-between p-3.5 pt-4">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <h3 class="font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-tight text-foreground">
                            {move || project.title.get(state.locale.get())}
                        </h3>
                        <span class="shrink-0 font-mono text-xs text-muted-foreground">
                            {project.year}
                        </span>
                    </div>
                    <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {move || project.summary.get(state.locale.get())}
                    </p>
                </div>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                    <div class="flex flex-wrap items-center gap-1.5">
                        {project
                            .tools
                            .iter()
                            .copied()
                            .map(|tool| {
                                view! {
                                    <span class="rounded-md border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                                        {tool}
                                    </span>
                                }
                            })
                            .collect_view()}
                    </div>

                    {match project.media {
                        ProjectMedia::Image {
                            live_url,
                            display_host,
                            ..
                        } => view! {
                            <a
                                href=live_url
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click=move |ev| ev.stop_propagation()
                                class="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-border-strong hover:text-brand"
                            >
                                <span>{display_host}</span>
                                <ExternalLinkIcon class="size-3" />
                            </a>
                        }
                        .into_any(),
                        ProjectMedia::YouTube(yt) => view! {
                            <a
                                href=yt.url
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click=move |ev| ev.stop_propagation()
                                class="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-border-strong hover:text-brand"
                            >
                                <span>"YouTube"</span>
                                <ExternalLinkIcon class="size-3" />
                            </a>
                        }
                        .into_any(),
                    }}
                </div>
            </div>
        </article>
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
        <section id="projects" class="scroll-mt-20 border-t border-rail">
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

                <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div class="max-w-xl">
                        <span class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                            {move || dict().portfolio_eyebrow}
                        </span>
                        <h2 class="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
                            {move || dict().portfolio_title}
                        </h2>
                        <p class="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {move || dict().portfolio_subtitle}
                        </p>
                    </div>

                    <div class="no-scrollbar max-w-full overflow-x-auto py-1.5 -my-1.5 sm:overflow-visible">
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
                                        "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                    } else {
                                        "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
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
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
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
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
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
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                        } else {
                                            "relative inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] sm:h-10 sm:px-4 sm:text-sm dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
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

                <div class=move || {
                    if filtered_projects().len() <= 2 {
                        "mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
                    } else {
                        "mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
                    }
                }>
                    {move || {
                        filtered_projects()
                            .into_iter()
                            .map(|project| {
                                view! { <ProjectCard project=project on_select=on_select /> }
                            })
                            .collect_view()
                    }}
                </div>
            </div>

            <ProjectModal selected=selected_project />
        </section>
    }
}
