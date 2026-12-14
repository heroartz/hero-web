use std::cell::Cell;
use std::rc::Rc;

use leptos::ev;
use leptos::html;
use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;

use crate::app::{is_plain_left_click, use_app_state, Route};
use crate::components::glass::warm_sweep;
use crate::components::icons::{MenuIcon, MoonIcon, SunIcon, XIcon};
use crate::data::{dictionary, Locale, Theme};

#[component]
pub fn Navbar() -> impl IntoView {
    let state = use_app_state();
    let active_section = RwSignal::new("hero");
    let scrolled = RwSignal::new(false);
    let mobile_open = RwSignal::new(false);
    let progress_bar_ref = NodeRef::<html::Div>::new();
    let last_progress = StoredValue::new(-1.0_f64);
    // Cache layout metrics so scroll frames perform zero DOM queries and zero layout reads.
    let section_offsets = StoredValue::new(Vec::<(&'static str, f64)>::new());
    let cached_max_scroll = StoredValue::new(0.0_f64);

    let refresh_metrics = move || {
        let Some(doc) = web_sys::window().and_then(|w| w.document()) else {
            return;
        };
        if matches!(state.route.get_untracked(), Route::Project(_)) {
            if let Some(root) = doc.document_element() {
                let max = (root.scroll_height() - root.client_height()).max(0) as f64;
                cached_max_scroll.set_value(max);
            }
            return;
        }
        let mut offsets = Vec::with_capacity(5);
        for id in ["contact", "about", "skills", "projects", "hero"] {
            if let Some(el) = doc
                .get_element_by_id(id)
                .and_then(|e| e.dyn_into::<web_sys::HtmlElement>().ok())
            {
                offsets.push((id, el.offset_top() as f64));
            }
        }
        section_offsets.set_value(offsets);
    };

    let update_scroll = move || {
        let Some(win) = web_sys::window() else {
            return;
        };
        let scroll_y = win.scroll_y().unwrap_or(0.0);
        let is_scrolled = scroll_y > 16.0;
        if scrolled.get_untracked() != is_scrolled {
            scrolled.set(is_scrolled);
        }

        if matches!(state.route.get_untracked(), Route::Project(_)) {
            let max = cached_max_scroll.get_value();
            let ratio = if max > 0.0 {
                (scroll_y / max).clamp(0.0, 1.0)
            } else {
                0.0
            };
            if (ratio - last_progress.get_value()).abs() > 0.0005 {
                last_progress.set_value(ratio);
                if let Some(bar) = progress_bar_ref.get() {
                    let _ = web_sys::HtmlElement::style(&bar)
                        .set_property("transform", &format!("scaleX({ratio:.4})"));
                }
            }
            return;
        }

        let y = scroll_y + 200.0;
        let next_active = section_offsets.with_value(|offsets| {
            for &(id, top) in offsets.iter() {
                if top <= y {
                    return Some(id);
                }
            }
            None
        });
        if let Some(id) = next_active {
            if active_section.get_untracked() != id {
                active_section.set(id);
            }
        }
    };

    Effect::new(move |_| {
        let _route = state.route.get();
        let _layout_v = state.layout_version.get();
        mobile_open.set(false);
        last_progress.set_value(0.0);
        if let Some(bar) = progress_bar_ref.get() {
            let _ = web_sys::HtmlElement::style(&bar).set_property("transform", "scaleX(0)");
        }
        refresh_metrics();
        update_scroll();
        // Re-measure once after layout & async image boxes settle on route change.
        if let Some(win) = web_sys::window() {
            let cb = Closure::once(move || {
                refresh_metrics();
                update_scroll();
            });
            if win.request_animation_frame(cb.as_ref().unchecked_ref()).is_ok() {
                cb.forget();
            }
        }
    });

    let _resize_handle = window_event_listener(ev::resize, move |_| {
        refresh_metrics();
        update_scroll();
    });

    let _load_handle = window_event_listener(ev::load, move |_| {
        refresh_metrics();
        update_scroll();
    });

    Effect::new(move |_| {
        update_scroll();
        let Some(win) = web_sys::window() else {
            return;
        };

        let raf_pending = Rc::new(Cell::new(false));
        let raf_done = raf_pending.clone();
        let raf_cb = Rc::new(Closure::<dyn FnMut()>::new(move || {
            raf_done.set(false);
            update_scroll();
        }));

        let raf_cb_ref = raf_cb.clone();
        let win_clone = win.clone();
        let on_scroll = Closure::<dyn FnMut(web_sys::Event)>::new(move |_: web_sys::Event| {
            if raf_pending.get() {
                return;
            }
            raf_pending.set(true);
            if win_clone
                .request_animation_frame(raf_cb_ref.as_ref().as_ref().unchecked_ref())
                .is_err()
            {
                raf_pending.set(false);
            }
        });

        let opts = web_sys::AddEventListenerOptions::new();
        opts.set_passive(true);
        let _ = win.add_event_listener_with_callback_and_add_event_listener_options(
            "scroll",
            on_scroll.as_ref().unchecked_ref(),
            &opts,
        );

        let cleanup_pack = send_wrapper::SendWrapper::new((win, on_scroll, raf_cb));
        on_cleanup(move || {
            let (win, on_scroll, _raf_cb) = cleanup_pack.take();
            let _ = win.remove_event_listener_with_callback(
                "scroll",
                on_scroll.as_ref().unchecked_ref(),
            );
        });
    });

    let dict = move || dictionary(state.locale.get());

    let nav_items = move || {
        let d = dict();
        [
            ("projects", "/#projects", d.nav_projects),
            ("skills", "/#skills", d.nav_skills),
            ("about", "/#about", d.nav_about),
            ("contact", "/#contact", d.nav_contact),
        ]
    };

    let on_nav_click = move |ev: web_sys::MouseEvent, section: Option<&'static str>| {
        if !is_plain_left_click(&ev) {
            return;
        }
        ev.prevent_default();
        mobile_open.set(false);
        state.navigate_home(section);
    };

    view! {
        <header class=move || {
            if scrolled.get() || mobile_open.get() {
                "sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md transition-[border-color,background-color] duration-200"
            } else {
                "sticky top-0 z-40 w-full border-b border-transparent bg-transparent transition-[border-color,background-color] duration-200"
            }
        }>
            <nav
                aria-label="Primary navigation"
                class="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-6 sm:px-10"
            >
                <a
                    href="/"
                    on:click=move |ev| on_nav_click(ev, None)
                    class="rounded-sm font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-foreground transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
                                            aria-current=move || {
                                                let is_active = match state.route.get() {
                                                    Route::Home => active_section.get() == id,
                                                    Route::Project(_) => id == "projects",
                                                };
                                                is_active.then_some("location")
                                            }
                                            on:click=move |ev| on_nav_click(ev, Some(id))
                                            class=move || {
                                                let is_active = match state.route.get() {
                                                    Route::Home => active_section.get() == id,
                                                    Route::Project(_) => id == "projects",
                                                };
                                                if is_active {
                                                    "rounded-sm py-1 text-sm font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                                } else {
                                                    "rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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

                    <div class="flex items-center gap-3">
                        <div
                            role="group"
                            aria-label="Language"
                            class="flex items-center gap-0.5 text-xs"
                        >
                            <button
                                type="button"
                                aria-pressed=move || state.locale.get() == Locale::Tr
                                on:click=move |_| state.set_locale(Locale::Tr)
                                class=move || {
                                    if state.locale.get() == Locale::Tr {
                                        "inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-md px-1.5 font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    } else {
                                        "inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-md px-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    }
                                }
                            >
                                "TR"
                            </button>
                            <span aria-hidden="true" class="text-border-strong select-none">"/"</span>
                            <button
                                type="button"
                                aria-pressed=move || state.locale.get() == Locale::En
                                on:click=move |_| state.set_locale(Locale::En)
                                class=move || {
                                    if state.locale.get() == Locale::En {
                                        "inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-md px-1.5 font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    } else {
                                        "inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-md px-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                            on:pointerenter=move |_| warm_sweep()
                            on:focus=move |_| warm_sweep()
                            on:click=move |ev: web_sys::MouseEvent| {
                                let ctrl = ev
                                    .current_target()
                                    .and_then(|t| t.dyn_into::<web_sys::HtmlElement>().ok());
                                state.toggle_theme(ctrl, ev.client_x() as f64, ev.client_y() as f64);
                            }
                            class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                            class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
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

            <Show when=move || matches!(state.route.get(), Route::Project(_))>
                <div
                    node_ref=progress_bar_ref
                    aria-hidden="true"
                    class="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-brand will-change-transform"
                    style="transform: scaleX(0);"
                />
            </Show>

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
                                            on:click=move |ev| on_nav_click(ev, Some(id))
                                            class=move || {
                                                let is_active = match state.route.get() {
                                                    Route::Home => active_section.get() == id,
                                                    Route::Project(_) => id == "projects",
                                                };
                                                if is_active {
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
