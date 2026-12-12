use leptos::ev;
use leptos::prelude::*;
use wasm_bindgen::JsCast;

use crate::app::use_app_state;
use crate::components::icons::{MenuIcon, MoonIcon, SunIcon, XIcon};
use crate::data::{dictionary, Locale, Theme};

#[component]
pub fn Navbar() -> impl IntoView {
    let state = use_app_state();
    let active_section = RwSignal::new("hero");
    let mobile_open = RwSignal::new(false);

    let update_scroll = move || {
        let Some(win) = web_sys::window() else {
            return;
        };
        let scroll_y = win.scroll_y().unwrap_or(0.0);
        let Some(doc) = win.document() else {
            return;
        };
        let y = scroll_y + 200.0;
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
        <header class="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
            <nav
                aria-label="Primary navigation"
                class="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-6 sm:px-10"
            >
                <a
                    href="#hero"
                    class="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-foreground transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    {move || dict().brand_name}
                </a>

                <div class="flex items-center gap-7">
                    <div class="hidden items-center gap-6 md:flex">
                        {move || {
                            nav_items()
                                .into_iter()
                                .map(|(id, href, label)| {
                                    view! {
                                        <a
                                            href=href
                                            class=move || {
                                                if active_section.get() == id {
                                                    "text-sm font-medium text-foreground transition-colors"
                                                } else {
                                                    "text-sm text-muted-foreground transition-colors hover:text-foreground"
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

                    <div class="flex items-center gap-4">
                        <div
                            role="group"
                            aria-label="Language"
                            class="flex items-center gap-1.5 text-xs"
                        >
                            <button
                                type="button"
                                on:click=move |_| state.set_locale(Locale::Tr)
                                class=move || {
                                    if state.locale.get() == Locale::Tr {
                                        "cursor-pointer font-semibold text-foreground"
                                    } else {
                                        "cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                                    }
                                }
                            >
                                "TR"
                            </button>
                            <span class="text-border-strong select-none">"/"</span>
                            <button
                                type="button"
                                on:click=move |_| state.set_locale(Locale::En)
                                class=move || {
                                    if state.locale.get() == Locale::En {
                                        "cursor-pointer font-semibold text-foreground"
                                    } else {
                                        "cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                                    }
                                }
                            >
                                "EN"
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
                            class="inline-flex size-8 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                            class="inline-flex size-8 cursor-pointer items-center justify-center text-foreground md:hidden"
                        >
                            <Show
                                when=move || mobile_open.get()
                                fallback=|| view! { <MenuIcon class="size-4" /> }
                            >
                                <XIcon class="size-4" />
                            </Show>
                        </button>
                    </div>
                </div>
            </nav>

            <Show when=move || mobile_open.get()>
                <div class="border-t border-border bg-background md:hidden">
                    <div class="mx-auto flex max-w-[1120px] flex-col divide-y divide-border px-6">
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
                                                    "py-3.5 text-sm font-medium text-foreground"
                                                } else {
                                                    "py-3.5 text-sm text-muted-foreground hover:text-foreground"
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
