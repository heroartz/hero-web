use leptos::prelude::*;

use crate::app::{is_plain_left_click, use_app_state};
use crate::components::icons::{ArrowLeftIcon, ArrowUpRightIcon};
use crate::data::{dictionary, Project, ProjectMedia, PROJECTS};

#[component]
pub fn ProjectDetailPage(project: &'static Project) -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    let idx = PROJECTS
        .iter()
        .position(|p| p.id == project.id)
        .unwrap_or(0);
    let len = PROJECTS.len();
    let next_project = &PROJECTS[(idx + 1) % len];
    let next_href = format!("/projects/{}", next_project.slug);
    let tools_joined = project.tools.join(", ");

    view! {
        <article class="mx-auto max-w-[960px] px-6 pt-10 pb-20 sm:px-10 sm:pt-14 sm:pb-24">
            <a
                href="/#projects"
                on:click=move |ev| {
                    if is_plain_left_click(&ev) {
                        ev.prevent_default();
                        state.navigate_home(Some("projects"));
                    }
                }
                class="inline-flex min-h-9 items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
                <ArrowLeftIcon class="size-4" />
                <span>{move || dict().modal_back}</span>
            </a>

            <div class="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 class="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                        {move || project.title.get(state.locale.get())}
                    </h1>
                    <p class="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                        {move || project.summary.get(state.locale.get())}
                    </p>
                </div>

                {match project.media {
                    ProjectMedia::Image { live_url, .. } => view! {
                        <a
                            href=live_url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <span>{move || dict().modal_visit_site}</span>
                            <ArrowUpRightIcon class="size-4" />
                        </a>
                    }
                    .into_any(),
                    ProjectMedia::YouTube(yt) => view! {
                        <a
                            href=yt.url
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <span>{move || dict().modal_watch_youtube}</span>
                            <ArrowUpRightIcon class="size-4" />
                        </a>
                    }
                    .into_any(),
                }}
            </div>

            <div class="mt-10 grid grid-cols-2 gap-6 border-y border-border py-5 sm:grid-cols-4">
                <div>
                    <div class="text-xs text-muted-foreground">{move || dict().modal_client}</div>
                    <div class="mt-1 text-sm font-medium text-foreground">
                        {move || project.client.get(state.locale.get())}
                    </div>
                </div>
                <div>
                    <div class="text-xs text-muted-foreground">{move || dict().modal_role}</div>
                    <div class="mt-1 text-sm font-medium text-foreground">
                        {move || project.role.get(state.locale.get())}
                    </div>
                </div>
                <div>
                    <div class="text-xs text-muted-foreground">{move || dict().modal_year}</div>
                    <div class="mt-1 text-sm font-medium text-foreground tabular-nums">
                        {project.year}
                    </div>
                </div>
                <div>
                    <div class="text-xs text-muted-foreground">{move || dict().modal_tools}</div>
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
                                    title=move || project.title.get(state.locale.get())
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
                            alt=move || project.title.get(state.locale.get())
                            width="1440"
                            height="740"
                            decoding="async"
                            class="w-full object-cover object-top"
                        />
                    }
                    .into_any(),
                }}
            </div>

            <div
                data-reveal=""
                class="mt-12 grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-2"
            >
                <section>
                    <h2 class="text-xs font-medium text-muted-foreground">
                        {move || dict().modal_context}
                    </h2>
                    <p class="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                        {move || project.challenge.get(state.locale.get())}
                    </p>
                </section>
                <section>
                    <h2 class="text-xs font-medium text-muted-foreground">
                        {move || dict().modal_approach}
                    </h2>
                    <p class="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                        {move || project.solution.get(state.locale.get())}
                    </p>
                </section>
            </div>

            <section class="border-b border-border py-12">
                <h2
                    data-reveal=""
                    class="text-xs font-medium text-muted-foreground"
                >
                    {move || dict().modal_process}
                </h2>
                <div class="mt-6 divide-y divide-border">
                    {project
                        .process_steps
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
                                    <h3 class="text-sm font-semibold text-foreground sm:col-span-4">
                                        {move || step.title.get(state.locale.get())}
                                    </h3>
                                    <p class="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                                        {move || step.description.get(state.locale.get())}
                                    </p>
                                </div>
                            }
                        })
                        .collect_view()}
                </div>
            </section>

            <section data-reveal="" class="border-b border-border py-12">
                <h2 class="text-xs font-medium text-muted-foreground">
                    {move || dict().modal_deliverables}
                </h2>
                <ul class="mt-5 space-y-2.5 text-sm text-foreground">
                    {project
                        .deliverables
                        .iter()
                        .map(|item| {
                            view! {
                                <li class="flex items-start gap-3">
                                    <span aria-hidden="true" class="mt-2.5 h-px w-3 shrink-0 bg-border-strong" />
                                    <span>{move || item.get(state.locale.get())}</span>
                                </li>
                            }
                        })
                        .collect_view()}
                </ul>
            </section>

            {(len > 1).then(|| view! {
                <a
                    href=next_href
                    data-reveal=""
                    on:click=move |ev| {
                        if is_plain_left_click(&ev) {
                            ev.prevent_default();
                            state.navigate_project(next_project);
                        }
                    }
                    class="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-sm py-10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                >
                    <div>
                        <div class="text-xs text-muted-foreground">
                            {move || dict().modal_next_project}
                        </div>
                        <div class="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-2xl">
                            {move || next_project.title.get(state.locale.get())}
                        </div>
                    </div>
                    <ArrowUpRightIcon class="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>
            })}
        </article>
    }
}
