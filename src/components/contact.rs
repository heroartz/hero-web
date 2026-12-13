use std::time::Duration;

use leptos::html;
use leptos::prelude::*;
use wasm_bindgen_futures::JsFuture;

use crate::app::use_app_state;
use crate::components::glass::{sweep_action, GlassLayer, GlassLens};
use crate::components::icons::{ArrowRightIcon, ArrowUpRightIcon};
use crate::data::{dictionary, DIRECT_EMAIL, SOCIAL_LINKS};

#[derive(Clone, Copy, PartialEq, Eq)]
enum FormStatus {
    Idle,
    Submitting,
    Sent,
    Error,
}

#[component]
pub fn ContactSection() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());

    let name = RwSignal::new(String::new());
    let email = RwSignal::new(String::new());
    let topic = RwSignal::new("ui-ux");
    let message = RwSignal::new(String::new());
    let status = RwSignal::new(FormStatus::Idle);
    let touched = RwSignal::new(false);
    let landed = RwSignal::new(0_u32);
    let reset_gen = RwSignal::new(0_u32);
    let show_sent_note = RwSignal::new(false);
    let copied = RwSignal::new(false);
    let submit_btn_ref = NodeRef::<html::Button>::new();

    let handle_copy_email = move |_| {
        if let Some(win) = web_sys::window() {
            let clipboard = win.navigator().clipboard();
            let promise = clipboard.write_text(DIRECT_EMAIL);
            wasm_bindgen_futures::spawn_local(async move {
                if JsFuture::from(promise).await.is_ok() {
                    copied.set(true);
                    set_timeout(move || copied.set(false), Duration::from_secs(2));
                }
            });
        }
    };

    let handle_submit = move |ev: web_sys::SubmitEvent| {
        ev.prevent_default();
        if matches!(status.get_untracked(), FormStatus::Submitting | FormStatus::Sent) {
            return;
        }
        touched.set(true);
        let n = name.get_untracked();
        let em = email.get_untracked();
        let msg = message.get_untracked();
        if n.trim().is_empty()
            || em.trim().is_empty()
            || !em.contains('@')
            || msg.trim().is_empty()
        {
            status.set(FormStatus::Error);
            return;
        }
        status.set(FormStatus::Submitting);
        show_sent_note.set(false);
        let btn_el: Option<web_sys::HtmlElement> = submit_btn_ref.get().map(Into::into);
        sweep_action(btn_el, 900, move || {
            name.set(String::new());
            email.set(String::new());
            message.set(String::new());
            status.set(FormStatus::Sent);
            show_sent_note.set(true);
            landed.update(|v| *v += 1);
            let next_gen = reset_gen.get_untracked().wrapping_add(1);
            reset_gen.set(next_gen);
            set_timeout(
                move || {
                    if reset_gen.get_untracked() == next_gen {
                        status.set(FormStatus::Idle);
                    }
                },
                Duration::from_millis(2200),
            );
        });
    };

    view! {
        <section id="contact" class="scroll-mt-20 border-t border-border">
            <div class="mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24">
                <h2 class="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                    {move || dict().contact_title}
                </h2>
                <p class="mt-2.5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {move || dict().contact_subtitle}
                </p>

                <div class="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-12">
                    <div class="lg:col-span-6">
                        <div class="border-b border-border pb-8">
                            <a
                                href=format!("mailto:{DIRECT_EMAIL}")
                                class="block break-all font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground transition-colors hover:text-brand sm:text-3xl"
                            >
                                {DIRECT_EMAIL}
                            </a>
                            <button
                                type="button"
                                on:click=handle_copy_email
                                class="mt-2.5 cursor-pointer text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                            >
                                {move || {
                                    if copied.get() {
                                        dict().contact_copied
                                    } else {
                                        dict().contact_copy
                                    }
                                }}
                            </button>
                        </div>

                        <div class="mt-8">
                            <h3 class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                {move || dict().contact_links_title}
                            </h3>
                            <ul class="mt-4 divide-y divide-border border-t border-border">
                                {SOCIAL_LINKS
                                    .iter()
                                    .map(|social| {
                                        view! {
                                            <li>
                                                <a
                                                    href=social.url
                                                    target="_blank"
                                                    rel="noreferrer noopener"
                                                    class="group flex items-center justify-between py-3.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
                                                >
                                                    <span>{social.name}</span>
                                                    <ArrowUpRightIcon class="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                                                </a>
                                            </li>
                                        }
                                    })
                                    .collect_view()}
                            </ul>
                        </div>
                    </div>

                    <div class="lg:col-span-6">
                        <form on:submit=handle_submit class="space-y-6">
                            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div class="flex flex-col gap-1.5">
                                    <label
                                        for="contact-name"
                                        class="text-xs text-muted-foreground"
                                    >
                                        {move || dict().contact_name_label}
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required=true
                                        prop:value=move || name.get()
                                        on:input=move |ev| {
                                            name.set(event_target_value(&ev));
                                            if matches!(status.get_untracked(), FormStatus::Error | FormStatus::Sent) {
                                                reset_gen.update(|v| *v = v.wrapping_add(1));
                                                status.set(FormStatus::Idle);
                                            }
                                            if show_sent_note.get_untracked() {
                                                show_sent_note.set(false);
                                            }
                                        }
                                        placeholder=move || dict().contact_name_placeholder
                                        class="h-10 w-full border-b border-border-strong bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                                    />
                                </div>

                                <div class="flex flex-col gap-1.5">
                                    <label
                                        for="contact-email"
                                        class="text-xs text-muted-foreground"
                                    >
                                        {move || dict().contact_email_label}
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required=true
                                        autocomplete="email"
                                        prop:value=move || email.get()
                                        on:input=move |ev| {
                                            email.set(event_target_value(&ev));
                                            if matches!(status.get_untracked(), FormStatus::Error | FormStatus::Sent) {
                                                reset_gen.update(|v| *v = v.wrapping_add(1));
                                                status.set(FormStatus::Idle);
                                            }
                                            if show_sent_note.get_untracked() {
                                                show_sent_note.set(false);
                                            }
                                        }
                                        placeholder=move || dict().contact_email_placeholder
                                        class="h-10 w-full border-b border-border-strong bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div class="flex flex-col gap-2">
                                <span class="text-xs text-muted-foreground">
                                    {move || dict().contact_topic_label}
                                </span>
                                <div class="no-scrollbar max-w-full overflow-x-auto py-1 -my-1 sm:overflow-visible">
                                    <div
                                        role="tablist"
                                        aria-label=move || dict().contact_topic_label
                                        data-glass-host=""
                                        class="relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]"
                                    >
                                        <GlassLens />
                                        {move || {
                                            dict()
                                                .contact_topics
                                                .into_iter()
                                                .map(|item| {
                                                    let id = item.id;
                                                    view! {
                                                        <button
                                                            type="button"
                                                            role="tab"
                                                            aria-selected=move || topic.get() == id
                                                            on:click=move |_| topic.set(id)
                                                            class=move || {
                                                                if topic.get() == id {
                                                                    "relative inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                                                } else {
                                                                    "relative inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                                                }
                                                            }
                                                        >
                                                            <Show when=move || topic.get() == id>
                                                                <span
                                                                    aria-hidden="true"
                                                                    data-glass-highlight=""
                                                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                                                />
                                                            </Show>
                                                            <span class="relative z-20">{item.label}</span>
                                                        </button>
                                                    }
                                                })
                                                .collect_view()
                                        }}
                                    </div>
                                </div>
                            </div>

                            <div class="flex flex-col gap-1.5">
                                <label
                                    for="contact-message"
                                    class="text-xs text-muted-foreground"
                                >
                                    {move || dict().contact_message_label}
                                </label>
                                <textarea
                                    id="contact-message"
                                    required=true
                                    rows="4"
                                    prop:value=move || message.get()
                                    on:input=move |ev| {
                                        message.set(event_target_value(&ev));
                                        if matches!(status.get_untracked(), FormStatus::Error | FormStatus::Sent) {
                                            reset_gen.update(|v| *v = v.wrapping_add(1));
                                            status.set(FormStatus::Idle);
                                        }
                                        if show_sent_note.get_untracked() {
                                            show_sent_note.set(false);
                                        }
                                    }
                                    placeholder=move || dict().contact_message_placeholder
                                    class="w-full resize-none border-b border-border-strong bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
                                />
                            </div>

                            <div class="flex flex-wrap items-center gap-4 pt-2">
                                <button
                                    node_ref=submit_btn_ref
                                    type="submit"
                                    data-glass-host=""
                                    data-glass-tempo="quick"
                                    data-glass-droplet=move || {
                                        if matches!(status.get(), FormStatus::Idle | FormStatus::Error) {
                                            "apart"
                                        } else {
                                            "merged"
                                        }
                                    }
                                    data-glass-pulse=move || landed.get().to_string()
                                    aria-busy=move || status.get() == FormStatus::Submitting
                                    aria-disabled=move || {
                                        matches!(status.get(), FormStatus::Submitting | FormStatus::Sent)
                                    }
                                    style="padding-right: 42px;"
                                    class="inline-flex h-12 shrink-0 cursor-pointer items-center rounded-full bg-[#3291ff] pl-6 text-[15px] font-semibold whitespace-nowrap select-none text-white outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default"
                                >
                                    <GlassLayer material="tinted" />
                                    <span
                                        class="relative -m-4 box-content inline-flex overflow-hidden p-4"
                                        style="scale: var(--glass-bend, 1); mask-image: linear-gradient(to right, transparent, #000 8px, #000 calc(100% - 8px), transparent), linear-gradient(to bottom, transparent, #000 8px, #000 calc(100% - 8px), transparent); mask-composite: intersect; -webkit-mask-image: linear-gradient(to right, transparent, #000 8px, #000 calc(100% - 8px), transparent), linear-gradient(to bottom, transparent, #000 8px, #000 calc(100% - 8px), transparent); -webkit-mask-composite: source-in;"
                                    >
                                        {move || {
                                            let current = status.get();
                                            let d = dict();
                                            let text = match current {
                                                FormStatus::Idle => d.contact_submit,
                                                FormStatus::Submitting => d.contact_submitting,
                                                FormStatus::Sent => d.contact_success_title,
                                                FormStatus::Error => d.contact_error_fields,
                                            };
                                            let animate = touched.get();
                                            view! {
                                                <span>
                                                    {text
                                                        .chars()
                                                        .enumerate()
                                                        .map(|(i, ch)| {
                                                            let style = format!("--glass-c: {i};");
                                                            view! {
                                                                <span
                                                                    data-glass-letter=animate.then_some("")
                                                                    style=style
                                                                >
                                                                    {ch}
                                                                </span>
                                                            }
                                                        })
                                                        .collect_view()}
                                                </span>
                                            }
                                        }}
                                    </span>

                                    <span
                                        aria-hidden="true"
                                        class="shrink-0 transition-[width] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                                        style=move || {
                                            if matches!(status.get(), FormStatus::Idle | FormStatus::Error) {
                                                "width: 36px;"
                                            } else {
                                                "width: 0px;"
                                            }
                                        }
                                    />

                                    <Show when=move || matches!(status.get(), FormStatus::Idle | FormStatus::Error)>
                                        <span
                                            aria-hidden="true"
                                            data-glass-fallback=""
                                            class="pointer-events-none absolute inset-y-2 w-px bg-current opacity-20"
                                            style="right: 48px;"
                                        />
                                    </Show>

                                    <span
                                        aria-hidden="true"
                                        data-glass-drop=""
                                        class="pointer-events-none absolute top-0 right-0 flex size-12 items-center justify-center transition-[translate] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none [&_svg]:size-[18px] [&_svg]:shrink-0"
                                        style=move || {
                                            if matches!(status.get(), FormStatus::Idle | FormStatus::Error) {
                                                "scale: var(--glass-bend, 1);"
                                            } else {
                                                "scale: var(--glass-bend, 1); translate: -3px;"
                                            }
                                        }
                                    >
                                        {move || {
                                            let animate = touched.get();
                                            match status.get() {
                                                FormStatus::Submitting => view! {
                                                    <span class="flex" data-glass-in=animate.then_some("")>
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                            aria-hidden="true"
                                                            data-glass-spin=""
                                                        >
                                                            <path d="M21 12a9 9 0 1 1-6.22-8.56" />
                                                        </svg>
                                                    </span>
                                                }
                                                .into_any(),
                                                FormStatus::Sent => view! {
                                                    <span class="flex" data-glass-in=animate.then_some("")>
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                            aria-hidden="true"
                                                        >
                                                            <path data-glass-draw="" d="M4.5 12.75l6 6 9-13.5" />
                                                        </svg>
                                                    </span>
                                                }
                                                .into_any(),
                                                FormStatus::Idle | FormStatus::Error => view! {
                                                    <span class="flex" data-glass-in=animate.then_some("")>
                                                        <ArrowRightIcon class="size-[18px]" />
                                                    </span>
                                                }
                                                .into_any(),
                                            }
                                        }}
                                    </span>
                                </button>

                                <Show when=move || show_sent_note.get()>
                                    <p class="text-xs text-muted-foreground">
                                        {move || dict().contact_success_body}
                                    </p>
                                </Show>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    }
}
