use leptos::ev;
use leptos::prelude::*;
use wasm_bindgen::JsCast;

use crate::app::use_app_state;
use crate::components::glass::GlassLens;
use crate::components::icons::{MenuIcon, MoonIcon, SunIcon, XIcon};
use crate::data::{dictionary, Locale, Theme};

#[component]
pub fn Navbar() -> impl IntoView {
    let state = use_app_state();
    let scrolled = RwSignal::new(false);
    let active_section = RwSignal::new("hero");
    let mobile_open = RwSignal::new(false);

    let update_scroll = move || {
        let Some(win) = web_sys::window() else {
            return;
        };
        let scroll_y = win.scroll_y().unwrap_or(0.0);
        scrolled.set(scroll_y > 24.0);

        let Some(doc) = win.document() else {
            return;
        };
        let y = scroll_y + 220.0;
        for id in ["contact", "about", "skills", "projects", "hero"] {
            if let Some(el) = doc
                .get_element_by_id(id)
                .and_then(|e| e.dyn_into::<web_sys::HtmlElement>().ok())
            {
                if (el.offset_top() as f64) <= y {
                    active_section.set(id);
                    break;
                }
            }
        }
    };

    Effect::new(move |_| {
        update_scroll();
    });

    let _scroll_handle = window_event_listener(ev::scroll, move |_| {
        update_scroll();
    });

    let dict = move || dictionary(state.locale.get());

    let nav_items = move || {
        let d = dict();
        [
            ("projects", "#projects", d.nav_projects),
            ("skills", "#skills", d.nav_skills),
            ("about", "#about", d.nav_about),
            ("contact", "#contact", d.nav_contact),
        ]
    };

    view! {
        <header class="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center px-4 pt-3.5 sm:pt-4">
            <nav
                aria-label="Primary navigation"
                class=move || {
                    if scrolled.get() {
                        "pointer-events-auto flex w-full max-w-[740px] items-center justify-between gap-3 rounded-xl border border-border-strong bg-background/85 px-3 py-1.5 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.16)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 dark:shadow-[0_16px_44px_-12px_rgba(0,0,0,0.65)]"
                    } else {
                        "pointer-events-auto flex w-full max-w-[820px] items-center justify-between gap-3 rounded-xl border border-border bg-background/75 px-3.5 py-2 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300"
                    }
                }
            >
                <a
                    href="#hero"
                    class="group flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-surface font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight text-foreground transition-transform duration-200 group-hover:scale-105">
                        {move || dict().brand_monogram}
                    </span>
                    <span class="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
                        {move || dict().brand_name}
                    </span>
                </a>

                <div class="hidden items-center gap-1 md:flex">
                    {move || {
                        nav_items()
                            .into_iter()
                            .map(|(id, href, label)| {
                                view! {
                                    <a
                                        href=href
                                        class=move || {
                                            if active_section.get() == id {
                                                "rounded-lg bg-foreground px-3.5 py-1.5 text-sm font-medium text-background transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            } else {
                                                "rounded-lg px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            }
                                        }
                                    >
                                        {label}
                                    </a>
                                }
                            })
                            .collect_view()
                    }}
                </div>

                <div class="flex items-center gap-2">
                    <div
                        role="tablist"
                        aria-label="Language"
                        data-glass-host=""
                        class="relative isolate inline-flex items-center gap-1 rounded-full bg-black/[0.05] p-1 dark:bg-white/[0.08]"
                    >
                        <GlassLens />
                        <button
                            type="button"
                            role="tab"
                            aria-selected=move || state.locale.get() == Locale::Tr
                            on:click=move |_| state.set_locale(Locale::Tr)
                            class=move || {
                                if state.locale.get() == Locale::Tr {
                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                } else {
                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                }
                            }
                        >
                            <Show when=move || state.locale.get() == Locale::Tr>
                                <span
                                    aria-hidden="true"
                                    data-glass-highlight=""
                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                />
                            </Show>
                            <span class="relative z-20">"TR"</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected=move || state.locale.get() == Locale::En
                            on:click=move |_| state.set_locale(Locale::En)
                            class=move || {
                                if state.locale.get() == Locale::En {
                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-900 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-white [[data-glass-moving]_&]:transition-none [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400"
                                } else {
                                    "relative inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-semibold whitespace-nowrap select-none text-neutral-500 transition-colors duration-200 outline-none hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:text-neutral-400 dark:hover:text-white [[data-glass-moving]_&]:transition-none"
                                }
                            }
                        >
                            <Show when=move || state.locale.get() == Locale::En>
                                <span
                                    aria-hidden="true"
                                    data-glass-highlight=""
                                    class="absolute inset-0 rounded-full bg-white dark:bg-neutral-700 [[data-glass-moving]_&]:opacity-0"
                                />
                            </Show>
                            <span class="relative z-20">"EN"</span>
                        </button>
                    </div>

                    <button
                        type="button"
                        aria-label=move || {
                            if state.theme.get() == Theme::Dark {
                                dict().nav_theme_light
                            } else {
                                dict().nav_theme_dark
                            }
                        }
                        title=move || {
                            if state.theme.get() == Theme::Dark {
                                dict().nav_theme_light
                            } else {
                                dict().nav_theme_dark
                            }
                        }
                        on:click=move |ev: web_sys::MouseEvent| {
                            let ctrl = ev
                                .current_target()
                                .and_then(|t| t.dyn_into::<web_sys::HtmlElement>().ok());
                            state.toggle_theme(ctrl, ev.client_x() as f64, ev.client_y() as f64);
                        }
                        class="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <SunIcon class="size-4 dark:hidden" />
                        <MoonIcon class="hidden size-4 dark:block" />
                    </button>

                    <button
                        type="button"
                        on:click=move |_| mobile_open.update(|v| *v = !*v)
                        aria-expanded=move || mobile_open.get()
                        aria-label=move || {
                            if mobile_open.get() {
                                dict().nav_close
                            } else {
                                dict().nav_menu
                            }
                        }
                        class="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-muted md:hidden"
                    >
                        <Show
                            when=move || mobile_open.get()
                            fallback=|| view! { <MenuIcon class="size-4" /> }
                        >
                            <XIcon class="size-4" />
                        </Show>
                    </button>
                </div>
            </nav>

            <Show when=move || mobile_open.get()>
                <div class="pointer-events-auto mt-2 w-full max-w-sm rounded-xl border border-border-strong bg-background/95 p-2.5 shadow-xl backdrop-blur-xl md:hidden">
                    <div class="flex flex-col gap-1">
                        {move || {
                            nav_items()
                                .into_iter()
                                .map(|(id, href, label)| {
                                    view! {
                                        <a
                                            href=href
                                            on:click=move |_| mobile_open.set(false)
                                            class=move || {
                                                if active_section.get() == id {
                                                    "rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors"
                                                } else {
                                                    "rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                                }
                                            }
                                        >
                                            {label}
                                        </a>
                                    }
                                })
                                .collect_view()
                        }}
                    </div>
                </div>
            </Show>
        </header>
    }
}
