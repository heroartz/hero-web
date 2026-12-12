use std::time::Duration;

use leptos::html;
use leptos::prelude::*;
use wasm_bindgen_futures::JsFuture;

use crate::app::use_app_state;
use crate::components::glass::{sweep_action, GlassLayer, GlassLens};
use crate::components::icons::{
    ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon, RotateCcwIcon, SocialBrandIcon,
};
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
        if matches!(status.get(), FormStatus::Submitting | FormStatus::Sent) {
            return;
        }
        touched.set(true);
        let n = name.get();
        let em = email.get();
        let msg = message.get();
        if n.trim().is_empty()
            || em.trim().is_empty()
            || !em.contains('@')
            || msg.trim().is_empty()
        {
            status.set(FormStatus::Error);
            return;
        }
        status.set(FormStatus::Submitting);
        let btn_el: Option<web_sys::HtmlElement> = submit_btn_ref.get().map(Into::into);
        sweep_action(btn_el, 900, move || {
            status.set(FormStatus::Sent);
            landed.update(|v| *v += 1);
        });
    };

    let handle_reset = move |_| {
        name.set(String::new());
        email.set(String::new());
        message.set(String::new());
        status.set(FormStatus::Idle);
    };

    view! {
        <section id="contact" class="scroll-mt-20 border-t border-rail">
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
                        {move || dict().contact_eyebrow}
                    </span>
                    <h2 class="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
                        {move || dict().contact_title}
                    </h2>
                    <p class="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {move || dict().contact_subtitle}
                    </p>
                </div>

                <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div class="relative isolate overflow-hidden rounded-xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
                        <form on:submit=handle_submit class="relative z-10 space-y-5">
                            <div class="flex items-center justify-between gap-2">
                                <h3 class="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-foreground">
                                    {move || dict().contact_form_title}
                                </h3>
                                <Show when=move || status.get() == FormStatus::Sent>
                                    <button
                                        type="button"
                                        on:click=handle_reset
                                        class="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
                                    >
                                        <RotateCcwIcon class="size-3.5" />
                                        <span>{move || dict().contact_send_another}</span>
                                    </button>
                                </Show>
                            </div>

                            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div class="flex flex-col gap-1.5">
                                    <label
                                        for="contact-name"
                                        class="text-xs font-semibold text-muted-foreground"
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
                                            if status.get() == FormStatus::Error {
                                                status.set(FormStatus::Idle);
                                            }
                                        }
                                        placeholder=move || dict().contact_name_placeholder
                                        class="h-11 w-full rounded-lg border border-border-strong bg-muted/40 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
                                    />
                                </div>

                                <div class="flex flex-col gap-1.5">
                                    <label
                                        for="contact-email"
                                        class="text-xs font-semibold text-muted-foreground"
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
                                            if status.get() == FormStatus::Error {
                                                status.set(FormStatus::Idle);
                                            }
                                        }
                                        placeholder=move || dict().contact_email_placeholder
                                        class="h-11 w-full rounded-lg border border-border-strong bg-muted/40 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
                                    />
                                </div>
                            </div>

                            <div class="flex flex-col gap-2">
                                <span class="text-xs font-semibold text-muted-foreground">
                                    {move || dict().contact_topic_label}
                                </span>
                                <div class="no-scrollbar max-w-full overflow-x-auto py-1.5 -my-1.5 sm:overflow-visible">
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
                                    class="text-xs font-semibold text-muted-foreground"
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
                                        if status.get() == FormStatus::Error {
                                            status.set(FormStatus::Idle);
                                        }
                                    }
                                    placeholder=move || dict().contact_message_placeholder
                                    class="w-full resize-none rounded-lg border border-border-strong bg-muted/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/25"
                                />
                            </div>

                            <div class="flex flex-wrap items-center gap-4 pt-1">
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

                                <Show when=move || status.get() == FormStatus::Sent>
                                    <p class="max-w-sm text-xs leading-relaxed text-muted-foreground">
                                        {move || dict().contact_success_body}
                                    </p>
                                </Show>
                            </div>
                        </form>
                    </div>

                    <div class="flex flex-col gap-5 lg:col-span-5">
                        <div class="rounded-xl border border-border bg-surface p-5 sm:p-6">
                            <div class="flex items-center justify-between gap-3">
                                <div class="flex min-w-0 items-center gap-3">
                                    <span class="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-stage text-brand">
                                        <MailIcon class="size-4" />
                                    </span>
                                    <div class="min-w-0">
                                        <div class="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                            {move || dict().contact_direct_email_label}
                                        </div>
                                        <a
                                            href=format!("mailto:{DIRECT_EMAIL}")
                                            class="block truncate text-sm font-semibold text-foreground hover:underline sm:text-base"
                                        >
                                            {DIRECT_EMAIL}
                                        </a>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    data-glass-host=""
                                    on:click=handle_copy_email
                                    class="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-muted px-4 text-[13px] font-semibold whitespace-nowrap select-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2"
                                >
                                    <GlassLayer material="tinted" />
                                    <Show
                                        when=move || copied.get()
                                        fallback=|| view! { <CopyIcon class="size-3.5" /> }
                                    >
                                        <CheckIcon class="size-3.5 text-emerald-500" />
                                    </Show>
                                    <span>
                                        {move || {
                                            if copied.get() {
                                                dict().contact_copied
                                            } else {
                                                dict().contact_copy_email
                                            }
                                        }}
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div class="flex-1 rounded-xl border border-border bg-surface p-5 sm:p-6">
                            <h3 class="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                                {move || dict().contact_socials_title}
                            </h3>

                            <div class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {SOCIAL_LINKS
                                    .iter()
                                    .map(|social| {
                                        view! {
                                            <a
                                                href=social.url
                                                target="_blank"
                                                rel="noreferrer noopener"
                                                class="group flex items-center justify-between gap-2.5 rounded-lg border border-border bg-muted/50 p-3.5 transition-colors duration-150 hover:border-border-strong hover:bg-stage"
                                            >
                                                <div class="flex min-w-0 items-center gap-3">
                                                    <span class="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-foreground">
                                                        <SocialBrandIcon platform=social.id />
                                                    </span>
                                                    <div class="min-w-0">
                                                        <div class="text-sm font-semibold text-foreground">
                                                            {social.name}
                                                        </div>
                                                        <div class="truncate text-[11px] text-muted-foreground">
                                                            {move || social.category.get(state.locale.get())}
                                                        </div>
                                                    </div>
                                                </div>
                                                <ArrowUpRightIcon class="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                                            </a>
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
