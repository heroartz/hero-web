use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::JsCast;

use crate::components::{
    about::AboutProcessSection, contact::ContactSection, footer::Footer, glass::sweep_theme,
    hero::HeroSection, navbar::Navbar, portfolio::PortfolioSection, skills::BentoSkillsSection,
};
use crate::data::{Locale, Theme};

const THEME_STORAGE_KEY: &str = "ck-portfolio-theme";
const LOCALE_STORAGE_KEY: &str = "ck-portfolio-locale";

#[derive(Clone, Copy)]
pub struct AppState {
    pub locale: RwSignal<Locale>,
    pub theme: RwSignal<Theme>,
}

impl AppState {
    pub fn set_locale(&self, next: Locale) {
        self.locale.set(next);
        apply_locale_to_dom(next);
    }

    pub fn toggle_theme(&self, control: Option<web_sys::HtmlElement>, click_x: f64, click_y: f64) {
        let next = match self.theme.get_untracked() {
            Theme::Dark => Theme::Light,
            Theme::Light => Theme::Dark,
        };
        let theme_sig = self.theme;

        // 1. Exact WebGL2 cosine-palette light band sweep from original ThemeContext
        if sweep_theme(control, next, move || {
            theme_sig.set(next);
            apply_theme_to_dom(next);
        }) {
            return;
        }

        // 2. Graceful View Transition fallback when WebGL2 or reduced motion applies
        if let Some(doc) = web_sys::window().and_then(|w| w.document()) {
            if let Some(root) = doc
                .document_element()
                .and_then(|el| el.dyn_into::<web_sys::HtmlElement>().ok())
            {
                let win = web_sys::window().unwrap();
                let vw = win
                    .inner_width()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(1440.0);
                let vh = win
                    .inner_height()
                    .ok()
                    .and_then(|v| v.as_f64())
                    .unwrap_or(900.0);
                let max_x = click_x.max(vw - click_x);
                let max_y = click_y.max(vh - click_y);
                let radius = (max_x * max_x + max_y * max_y).sqrt();

                let style = root.style();
                let _ = style.set_property("--vt-x", &format!("{click_x:.1}px"));
                let _ = style.set_property("--vt-y", &format!("{click_y:.1}px"));
                let _ = style.set_property("--vt-r", &format!("{radius:.1}px"));

                let reduced = win
                    .match_media("(prefers-reduced-motion: reduce)")
                    .ok()
                    .flatten()
                    .map(|m| m.matches())
                    .unwrap_or(false);

                if !reduced {
                    if let Ok(vt_fn) = js_sys::Reflect::get(&doc, &"startViewTransition".into()) {
                        if let Some(func) = vt_fn.dyn_ref::<js_sys::Function>() {
                            let _ = root.class_list().add_1("vt-circle-fallback");
                            let cb = Closure::once(move || {
                                theme_sig.set(next);
                                apply_theme_to_dom(next);
                            });
                            if let Ok(transition) = func.call1(&doc, cb.as_ref().unchecked_ref()) {
                                cb.forget();
                                if let Ok(finished) =
                                    js_sys::Reflect::get(&transition, &"finished".into())
                                {
                                    if let Some(promise) = finished.dyn_ref::<js_sys::Promise>() {
                                        let root_clone = root.clone();
                                        let cleanup = Closure::once(move |_: wasm_bindgen::JsValue| {
                                            let _ =
                                                root_clone.class_list().remove_1("vt-circle-fallback");
                                        });
                                        let _ = promise.then2(&cleanup, &cleanup);
                                        cleanup.forget();
                                    }
                                }
                                return;
                            }
                            let _ = root.class_list().remove_1("vt-circle-fallback");
                        }
                    }
                }
            }
        }

        theme_sig.set(next);
        apply_theme_to_dom(next);
    }
}

fn read_initial_theme() -> Theme {
    let Some(win) = web_sys::window() else {
        return Theme::Dark;
    };
    if let Ok(Some(storage)) = win.local_storage() {
        if let Ok(Some(stored)) = storage.get_item(THEME_STORAGE_KEY) {
            if stored == "dark" {
                return Theme::Dark;
            }
            if stored == "light" {
                return Theme::Light;
            }
        }
    }
    let prefers_dark = win
        .match_media("(prefers-color-scheme: dark)")
        .ok()
        .flatten()
        .map(|m| m.matches())
        .unwrap_or(true);
    if prefers_dark {
        Theme::Dark
    } else {
        Theme::Light
    }
}

fn read_initial_locale() -> Locale {
    let Some(win) = web_sys::window() else {
        return Locale::Tr;
    };
    if let Ok(Some(storage)) = win.local_storage() {
        if let Ok(Some(stored)) = storage.get_item(LOCALE_STORAGE_KEY) {
            if stored == "en" {
                return Locale::En;
            }
            if stored == "tr" {
                return Locale::Tr;
            }
        }
    }
    Locale::Tr
}

fn apply_theme_to_dom(theme: Theme) {
    let Some(win) = web_sys::window() else {
        return;
    };
    let val = match theme {
        Theme::Dark => "dark",
        Theme::Light => "light",
    };
    if let Some(doc) = win.document() {
        if let Some(root) = doc
            .document_element()
            .and_then(|el| el.dyn_into::<web_sys::HtmlElement>().ok())
        {
            let _ = root.set_attribute("data-theme", val);
            let _ = root.style().set_property("color-scheme", val);
            match theme {
                Theme::Dark => {
                    let _ = root.class_list().add_1("dark");
                }
                Theme::Light => {
                    let _ = root.class_list().remove_1("dark");
                }
            }
        }
    }
    if let Ok(Some(storage)) = win.local_storage() {
        let _ = storage.set_item(THEME_STORAGE_KEY, val);
    }
}

fn apply_locale_to_dom(locale: Locale) {
    let Some(win) = web_sys::window() else {
        return;
    };
    let val = match locale {
        Locale::Tr => "tr",
        Locale::En => "en",
    };
    if let Some(doc) = win.document() {
        if let Some(root) = doc.document_element() {
            let _ = root.set_attribute("lang", val);
        }
    }
    if let Ok(Some(storage)) = win.local_storage() {
        let _ = storage.set_item(LOCALE_STORAGE_KEY, val);
    }
}

pub fn use_app_state() -> AppState {
    expect_context::<AppState>()
}

#[component]
pub fn App() -> impl IntoView {
    let initial_theme = read_initial_theme();
    let initial_locale = read_initial_locale();
    apply_theme_to_dom(initial_theme);
    apply_locale_to_dom(initial_locale);

    let state = AppState {
        locale: RwSignal::new(initial_locale),
        theme: RwSignal::new(initial_theme),
    };
    provide_context(state);

    view! {
        <div class="relative min-h-screen">
            <div
                aria-hidden="true"
                class="pointer-events-none fixed inset-0 -z-10 bg-background"
            />
            <Navbar />
            <main>
                <HeroSection />
                <PortfolioSection />
                <BentoSkillsSection />
                <AboutProcessSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    }
}
