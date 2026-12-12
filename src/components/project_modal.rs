use leptos::ev;
use leptos::html;
use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::icons::{
    ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, ExternalLinkIcon, XIcon,
};
use crate::data::{dictionary, Discipline, Locale, Project, ProjectMedia, PROJECTS};

#[component]
pub fn ProjectModal(selected: RwSignal<Option<&'static Project>>) -> impl IntoView {
    let state = use_app_state();
    let scroll_ref = NodeRef::<html::Div>::new();
    let progress = RwSignal::new(0.0_f64);
    let dict = move || dictionary(state.locale.get());

    // Lock body scroll & reset scroll position when opening or switching projects
    Effect::new(move |_| {
        let current = selected.get();
        if let Some(body) = web_sys::window()
            .and_then(|w| w.document())
            .and_then(|d| d.body())
        {
            let _ = body
                .style()
                .set_property("overflow", if current.is_some() { "hidden" } else { "" });
        }
        if current.is_some() {
            progress.set(0.0);
            if let Some(el) = scroll_ref.get() {
                el.set_scroll_top(0);
            }
        }
    });

    let _keydown_handle = window_event_listener(ev::keydown, move |ev: web_sys::KeyboardEvent| {
        let Some(current) = selected.get_untracked() else {
            return;
        };
        let idx = PROJECTS
            .iter()
            .position(|p| p.id == current.id)
            .unwrap_or(0);
        let len = PROJECTS.len();
        match ev.key().as_str() {
            "Escape" => {
                ev.prevent_default();
                selected.set(None);
            }
            "ArrowRight" if len > 1 => {
                ev.prevent_default();
                selected.set(Some(&PROJECTS[(idx + 1) % len]));
            }
            "ArrowLeft" if len > 1 => {
                ev.prevent_default();
                selected.set(Some(&PROJECTS[(idx + len - 1) % len]));
            }
            _ => {}
        }
    });

    view! {
        <Show when=move || selected.get().is_some()>
            {move || {
                let project = selected.get().unwrap();
                let idx = PROJECTS
                    .iter()
                    .position(|p| p.id == project.id)
                    .unwrap_or(0);
                let len = PROJECTS.len();
                let prev_project = &PROJECTS[(idx + len - 1) % len];
                let next_project = &PROJECTS[(idx + 1) % len];
                let locale = state.locale.get();
                let is_tr = locale == Locale::Tr;
                let d = dict();
                let category_label = match project.category {
                    Discipline::UiUx => d.filter_ui_ux,
                    Discipline::Graphic => d.filter_graphic,
                    Discipline::Production => d.filter_production,
                };

                view! {
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label=project.title.get(locale)
                        class="fixed inset-0 z-[120] flex flex-col bg-background text-foreground"
                    >
                        <header class="relative z-20 shrink-0 border-b border-rail bg-background/90 backdrop-blur-xl">
                            <div class="mx-auto flex h-14 w-[calc(100%-1.5rem)] max-w-[1180px] items-center justify-between gap-4 border-x border-rail px-4 sm:w-[calc(100%-3rem)] sm:px-8">
                                <div class="flex min-w-0 items-center gap-3">
                                    <button
                                        type="button"
                                        on:click=move |_| selected.set(None)
                                        class="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <ArrowLeftIcon class="size-3.5" />
                                        <span>{if is_tr { "Projeler" } else { "Projects" }}</span>
                                    </button>

                                    <span class="hidden h-4 w-px bg-border sm:inline-block" />

                                    <span class="hidden truncate font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                                        {format!("{:02} / {:02} · {}", idx + 1, len, category_label)}
                                    </span>
                                </div>

                                <div class="flex items-center gap-1.5">
                                    {(len > 1).then(|| view! {
                                        <div class="hidden items-center gap-1 sm:flex">
                                            <button
                                                type="button"
                                                on:click=move |_| selected.set(Some(prev_project))
                                                title=prev_project.title.get(locale)
                                                aria-label=if is_tr { "Önceki proje" } else { "Previous project" }
                                                class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                                            >
                                                <ArrowLeftIcon class="size-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                on:click=move |_| selected.set(Some(next_project))
                                                title=next_project.title.get(locale)
                                                aria-label=if is_tr { "Sonraki proje" } else { "Next project" }
                                                class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                                            >
                                                <ArrowRightIcon class="size-3.5" />
                                            </button>
                                        </div>
                                    })}

                                    <button
                                        type="button"
                                        on:click=move |_| selected.set(None)
                                        aria-label=d.modal_close
                                        class="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <span class="hidden font-mono text-[10px] tracking-wider sm:inline">
                                            "ESC"
                                        </span>
                                        <XIcon class="size-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div
                                aria-hidden="true"
                                class="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-brand will-change-transform"
                                style=move || format!("transform: scaleX({:.4});", progress.get())
                            />
                        </header>

                        <div
                            node_ref=scroll_ref
                            on:scroll=move |_| {
                                if let Some(el) = scroll_ref.get() {
                                    let max = (el.scroll_height() - el.client_height()) as f64;
                                    let ratio = if max > 0.0 {
                                        (el.scroll_top() as f64 / max).clamp(0.0, 1.0)
                                    } else {
                                        0.0
                                    };
                                    progress.set(ratio);
                                }
                            }
                            class="flex-1 overflow-y-auto overscroll-contain"
                        >
                            <article class="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1180px] border-x border-rail sm:w-[calc(100%-3rem)]">
                                <div class="relative px-5 pt-10 pb-10 sm:px-12 sm:pt-14 sm:pb-12">
                                    <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
                                        <span>{category_label}</span>
                                        <span class="text-muted-foreground/50">"/"</span>
                                        <span class="text-muted-foreground">{project.year}</span>
                                    </div>

                                    <h1 class="mt-4 max-w-[22ch] font-[family-name:var(--font-display)] text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-balance text-foreground sm:text-4xl lg:text-[46px]">
                                        {project.title.get(locale)}
                                    </h1>

                                    <p class="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                                        {project.summary.get(locale)}
                                    </p>

                                    <div class="mt-6 flex flex-wrap items-center gap-2">
                                        {project
                                            .tags
                                            .iter()
                                            .map(|tag| {
                                                view! {
                                                    <span class="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                                                        {format!("#{}", tag.get(locale))}
                                                    </span>
                                                }
                                            })
                                            .collect_view()}

                                        {match project.media {
                                            ProjectMedia::Image { live_url, .. } => view! {
                                                <a
                                                    href=live_url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="inline-flex items-center gap-1.5 rounded-md border border-foreground bg-foreground px-3 py-1 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                                                >
                                                    <span>{if is_tr { "Siteyi Ziyaret Et" } else { "Visit Live Site" }}</span>
                                                    <ExternalLinkIcon class="size-3.5" />
                                                </a>
                                            }
                                            .into_any(),
                                            ProjectMedia::YouTube(yt) => view! {
                                                <a
                                                    href=yt.url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="inline-flex items-center gap-1.5 rounded-md border border-foreground bg-foreground px-3 py-1 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                                                >
                                                    <span>{if is_tr { "YouTube'da İzle" } else { "Watch on YouTube" }}</span>
                                                    <ExternalLinkIcon class="size-3.5" />
                                                </a>
                                            }
                                            .into_any(),
                                        }}
                                    </div>
                                </div>

                                <div class="relative grid grid-cols-1 divide-y border-y border-rail divide-rail sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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

                                    <div class="px-5 py-4 sm:px-12 sm:py-5">
                                        <div class="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {d.modal_client}
                                        </div>
                                        <div class="mt-1 text-sm font-semibold text-foreground">
                                            {project.client.get(locale)}
                                        </div>
                                    </div>

                                    <div class="px-5 py-4 sm:px-8 sm:py-5">
                                        <div class="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {d.modal_role}
                                        </div>
                                        <div class="mt-1 text-sm font-semibold text-foreground">
                                            {project.role.get(locale)}
                                        </div>
                                    </div>

                                    <div class="px-5 py-4 sm:px-8 sm:py-5">
                                        <div class="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {d.modal_year}
                                        </div>
                                        <div class="mt-1 font-mono text-sm font-semibold text-foreground">
                                            {project.year}
                                        </div>
                                    </div>
                                </div>

                                <div class="relative border-b border-rail bg-stage">
                                    <div class="flex items-center justify-between border-b border-rail px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:px-12">
                                        <span>
                                            {format!("FIG. {:02} — {}", idx + 1, project.subtitle.get(locale))}
                                        </span>
                                        <span class="hidden sm:inline">{project.slug}</span>
                                    </div>

                                    {match project.media {
                                        ProjectMedia::YouTube(yt) => {
                                            let embed_src = format!(
                                                "https://www.youtube-nocookie.com/embed/{}?start={}&rel=0",
                                                yt.video_id, yt.start_seconds
                                            );
                                            view! {
                                                <div class="relative aspect-video w-full overflow-hidden bg-black">
                                                    <iframe
                                                        src=embed_src
                                                        title=project.title.get(locale)
                                                        class="h-full w-full border-0"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                        referrerpolicy="strict-origin-when-cross-origin"
                                                        allowfullscreen=true
                                                    />
                                                </div>
                                                <div class="flex flex-wrap items-center justify-between gap-3 border-t border-rail bg-surface px-5 py-3.5 text-xs sm:px-12">
                                                    <span class="font-mono text-[11px] text-muted-foreground">
                                                        {yt.credit_role.get(locale)}
                                                    </span>
                                                    <a
                                                        href=yt.url
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:text-brand"
                                                    >
                                                        <span>{if is_tr { "YouTube'da Aç" } else { "Open on YouTube" }}</span>
                                                        <ExternalLinkIcon class="size-3.5" />
                                                    </a>
                                                </div>
                                            }
                                            .into_any()
                                        }
                                        ProjectMedia::Image { src, live_url, .. } => view! {
                                            <div class="relative h-[260px] w-full overflow-hidden bg-[#090d16] sm:h-[420px]">
                                                <img
                                                    src=src
                                                    alt=project.title.get(locale)
                                                    class="h-full w-full object-cover object-top"
                                                />
                                            </div>
                                            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-rail bg-surface px-5 py-3.5 text-xs sm:px-12">
                                                <span class="font-mono text-[11px] text-muted-foreground">
                                                    {live_url}
                                                </span>
                                                <a
                                                    href=live_url
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    class="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:text-brand"
                                                >
                                                    <span>{if is_tr { "Canlı Siteyi Aç" } else { "Open Live Site" }}</span>
                                                    <ExternalLinkIcon class="size-3.5" />
                                                </a>
                                            </div>
                                        }
                                        .into_any(),
                                    }}
                                </div>

                                <div class="relative grid grid-cols-1 divide-y border-b border-rail divide-rail sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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

                                    {project
                                        .metrics
                                        .iter()
                                        .enumerate()
                                        .map(|(m_idx, metric)| {
                                            view! {
                                                <div class="px-5 py-7 sm:px-12 sm:py-9">
                                                    <div class="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
                                                        {format!("0{} / {}", m_idx + 1, if is_tr { "ETKİ" } else { "IMPACT" })}
                                                    </div>
                                                    <div class="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-4xl">
                                                        {metric.value}
                                                    </div>
                                                    <div class="mt-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                                                        {metric.label.get(locale)}
                                                    </div>
                                                </div>
                                            }
                                        })
                                        .collect_view()}
                                </div>

                                <div class="grid grid-cols-1 divide-y border-b border-rail divide-rail md:grid-cols-2 md:divide-x md:divide-y-0">
                                    <section class="px-5 py-9 sm:px-12 sm:py-12">
                                        <div class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                                            {format!("01 · {}", d.modal_challenge)}
                                        </div>
                                        <p class="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-[1.75]">
                                            {project.challenge.get(locale)}
                                        </p>
                                    </section>

                                    <section class="px-5 py-9 sm:px-12 sm:py-12">
                                        <div class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                                            {format!("02 · {}", d.modal_solution)}
                                        </div>
                                        <p class="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-[1.75]">
                                            {project.solution.get(locale)}
                                        </p>
                                    </section>
                                </div>

                                <section class="border-b border-rail">
                                    <div class="border-b border-rail px-5 py-5 sm:px-12 sm:py-6">
                                        <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {format!("03 · {}", d.modal_process)}
                                        </span>
                                    </div>

                                    <div class="divide-y divide-rail">
                                        {project
                                            .process_steps
                                            .iter()
                                            .enumerate()
                                            .map(|(s_idx, step)| {
                                                view! {
                                                    <div class="grid grid-cols-1 gap-3 px-5 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-12 sm:py-7">
                                                        <div class="font-mono text-xs font-semibold text-muted-foreground/70 sm:col-span-2">
                                                            {format!("STEP 0{}", s_idx + 1)}
                                                        </div>
                                                        <h3 class="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-foreground sm:col-span-4">
                                                            {step.title.get(locale)}
                                                        </h3>
                                                        <p class="text-sm leading-relaxed text-muted-foreground sm:col-span-6">
                                                            {step.description.get(locale)}
                                                        </p>
                                                    </div>
                                                }
                                            })
                                            .collect_view()}
                                    </div>
                                </section>

                                <div class="grid grid-cols-1 divide-y border-b border-rail divide-rail md:grid-cols-12 md:divide-x md:divide-y-0">
                                    <section class="px-5 py-9 sm:px-12 sm:py-11 md:col-span-7">
                                        <h3 class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {d.modal_deliverables}
                                        </h3>
                                        <ul class="mt-5 divide-y divide-rail border-t border-rail">
                                            {project
                                                .deliverables
                                                .iter()
                                                .map(|item| {
                                                    view! {
                                                        <li class="flex items-center gap-3 py-3.5 text-sm text-foreground">
                                                            <CheckIcon class="size-4 shrink-0 text-brand" />
                                                            <span>{item.get(locale)}</span>
                                                        </li>
                                                    }
                                                })
                                                .collect_view()}
                                        </ul>
                                    </section>

                                    <section class="px-5 py-9 sm:px-10 sm:py-11 md:col-span-5">
                                        <h3 class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                            {d.modal_tools}
                                        </h3>
                                        <div class="mt-5 flex flex-wrap gap-2">
                                            {project
                                                .tools
                                                .iter()
                                                .copied()
                                                .map(|tool| {
                                                    view! {
                                                        <span class="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-foreground">
                                                            {tool}
                                                        </span>
                                                    }
                                                })
                                                .collect_view()}
                                        </div>
                                    </section>
                                </div>

                                {(len > 1).then(|| view! {
                                    <button
                                        type="button"
                                        on:click=move |_| selected.set(Some(next_project))
                                        class="group flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-10 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-12 sm:py-14"
                                    >
                                        <div class="min-w-0">
                                            <div class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                                                {format!(
                                                    "{} · {}",
                                                    if is_tr { "Sonraki Proje" } else { "Next Case Study" },
                                                    next_project.year
                                                )}
                                            </div>
                                            <div class="mt-2 truncate font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                                                {next_project.title.get(locale)}
                                            </div>
                                        </div>

                                        <span class="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:border-border-strong sm:size-12">
                                            <ArrowUpRightIcon class="size-5" />
                                        </span>
                                    </button>
                                })}
                            </article>
                        </div>
                    </div>
                }
            }}
        </Show>
    }
}
