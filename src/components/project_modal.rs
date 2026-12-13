use leptos::ev;
use leptos::html;
use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::icons::{ArrowLeftIcon, ArrowUpRightIcon, XIcon};
use crate::data::{dictionary, Project, ProjectMedia, PROJECTS};

#[component]
pub fn ProjectModal(selected: RwSignal<Option<&'static Project>>) -> impl IntoView {
    let state = use_app_state();
    let scroll_ref = NodeRef::<html::Div>::new();
    let progress_bar_ref = NodeRef::<html::Div>::new();
    let last_progress = StoredValue::new(-1.0_f64);
    let dict = move || dictionary(state.locale.get());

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
            last_progress.set_value(0.0);
            if let Some(bar) = progress_bar_ref.get() {
                let _ = web_sys::HtmlElement::style(&bar).set_property("transform", "scaleX(0)");
            }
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
                let next_project = &PROJECTS[(idx + 1) % len];
                let locale = state.locale.get();
                let d = dict();
                let tools_joined = project.tools.join(", ");

                view! {
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label=project.title.get(locale)
                        class="fixed inset-0 z-[120] flex flex-col bg-background text-foreground"
                    >
                        <header class="relative z-20 shrink-0 border-b border-border bg-background/90 backdrop-blur-md">
                            <div class="mx-auto flex h-16 max-w-[960px] items-center justify-between gap-4 px-6 sm:px-10">
                                <button
                                    type="button"
                                    on:click=move |_| selected.set(None)
                                    class="inline-flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <ArrowLeftIcon class="size-4" />
                                    <span>{d.modal_back}</span>
                                </button>

                                <button
                                    type="button"
                                    on:click=move |_| selected.set(None)
                                    aria-label=d.modal_close
                                    class="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <span class="hidden text-xs sm:inline">{d.modal_close}</span>
                                    <XIcon class="size-4" />
                                </button>
                            </div>

                            <div
                                node_ref=progress_bar_ref
                                aria-hidden="true"
                                class="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-brand will-change-transform"
                                style="transform: scaleX(0);"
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
                                    if (ratio - last_progress.get_value()).abs() > 0.0005 {
                                        last_progress.set_value(ratio);
                                        if let Some(bar) = progress_bar_ref.get() {
                                            let _ = web_sys::HtmlElement::style(&bar).set_property(
                                                "transform",
                                                &format!("scaleX({ratio:.4})"),
                                            );
                                        }
                                    }
                                }
                            }
                            class="flex-1 overflow-y-auto overscroll-contain"
                        >
                            <article class="mx-auto max-w-[960px] px-6 py-12 sm:px-10 sm:py-16">
                                <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                                    <div>
                                        <h1 class="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                                            {project.title.get(locale)}
                                        </h1>
                                        <p class="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                                            {project.summary.get(locale)}
                                        </p>
                                    </div>

                                    {match project.media {
                                        ProjectMedia::Image { live_url, .. } => view! {
                                            <a
                                                href=live_url
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                                            >
                                                <span>{d.modal_visit_site}</span>
                                                <ArrowUpRightIcon class="size-4" />
                                            </a>
                                        }
                                        .into_any(),
                                        ProjectMedia::YouTube(yt) => view! {
                                            <a
                                                href=yt.url
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                                            >
                                                <span>{d.modal_watch_youtube}</span>
                                                <ArrowUpRightIcon class="size-4" />
                                            </a>
                                        }
                                        .into_any(),
                                    }}
                                </div>

                                <div class="mt-10 grid grid-cols-2 gap-6 border-y border-border py-5 sm:grid-cols-4">
                                    <div>
                                        <div class="text-xs text-muted-foreground">{d.modal_client}</div>
                                        <div class="mt-1 text-sm font-medium text-foreground">
                                            {project.client.get(locale)}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-xs text-muted-foreground">{d.modal_role}</div>
                                        <div class="mt-1 text-sm font-medium text-foreground">
                                            {project.role.get(locale)}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-xs text-muted-foreground">{d.modal_year}</div>
                                        <div class="mt-1 text-sm font-medium text-foreground tabular-nums">
                                            {project.year}
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-xs text-muted-foreground">{d.modal_tools}</div>
                                        <div class="mt-1 text-sm font-medium text-foreground">
                                            {tools_joined}
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-10 overflow-hidden rounded-lg border border-border bg-stage">
                                    {match project.media {
                                        ProjectMedia::YouTube(yt) => {
                                            let embed_src = format!(
                                                "https://www.youtube-nocookie.com/embed/{}?start={}&rel=0",
                                                yt.video_id, yt.start_seconds
                                            );
                                            view! {
                                                <div class="aspect-video w-full bg-black">
                                                    <iframe
                                                        src=embed_src
                                                        title=project.title.get(locale)
                                                        class="h-full w-full border-0"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                        referrerpolicy="strict-origin-when-cross-origin"
                                                        allowfullscreen=true
                                                    />
                                                </div>
                                            }
                                            .into_any()
                                        }
                                        ProjectMedia::Image { src, .. } => view! {
                                            <img
                                                src=src
                                                alt=project.title.get(locale)
                                                width="1440"
                                                height="740"
                                                decoding="async"
                                                class="w-full object-cover object-top"
                                            />
                                        }
                                        .into_any(),
                                    }}
                                </div>

                                <div class="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-2">
                                    <section>
                                        <h2 class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {d.modal_context}
                                        </h2>
                                        <p class="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                                            {project.challenge.get(locale)}
                                        </p>
                                    </section>
                                    <section>
                                        <h2 class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {d.modal_approach}
                                        </h2>
                                        <p class="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                                            {project.solution.get(locale)}
                                        </p>
                                    </section>
                                </div>

                                <section class="border-b border-border py-12">
                                    <h2 class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        {d.modal_process}
                                    </h2>
                                    <div class="mt-6 divide-y divide-border">
                                        {project
                                            .process_steps
                                            .iter()
                                            .map(|step| {
                                                view! {
                                                    <div class="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                                                        <h3 class="text-sm font-semibold text-foreground sm:col-span-4">
                                                            {step.title.get(locale)}
                                                        </h3>
                                                        <p class="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                                                            {step.description.get(locale)}
                                                        </p>
                                                    </div>
                                                }
                                            })
                                            .collect_view()}
                                    </div>
                                </section>

                                <section class="border-b border-border py-12">
                                    <h2 class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                        {d.modal_deliverables}
                                    </h2>
                                    <ul class="mt-5 space-y-2.5 text-sm text-foreground">
                                        {project
                                            .deliverables
                                            .iter()
                                            .map(|item| {
                                                view! {
                                                    <li class="flex items-baseline gap-3">
                                                        <span class="text-muted-foreground">"—"</span>
                                                        <span>{item.get(locale)}</span>
                                                    </li>
                                                }
                                            })
                                            .collect_view()}
                                    </ul>
                                </section>

                                {(len > 1).then(|| view! {
                                    <button
                                        type="button"
                                        on:click=move |_| selected.set(Some(next_project))
                                        class="group flex w-full cursor-pointer items-center justify-between gap-6 py-10 text-left"
                                    >
                                        <div>
                                            <div class="text-xs text-muted-foreground">
                                                {d.modal_next_project}
                                            </div>
                                            <div class="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-2xl">
                                                {next_project.title.get(locale)}
                                            </div>
                                        </div>
                                        <ArrowUpRightIcon class="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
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
