use leptos::ev;
use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::{JsCast, JsValue};

use crate::components::{
    about::AboutProcessSection, contact::ContactSection, footer::Footer, glass::sweep_theme,
    hero::HeroSection, navbar::Navbar, portfolio::PortfolioSection,
    project_modal::ProjectDetailPage, skills::BentoSkillsSection,
};
use crate::data::{find_project_by_slug, Locale, Project, Theme};

const THEME_STORAGE_KEY: &str = "ck-portfolio-theme";
const LOCALE_STORAGE_KEY: &str = "ck-portfolio-locale";

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Route {
    Home,
    Project(&'static Project),
}

pub fn is_plain_left_click(ev: &web_sys::MouseEvent) -> bool {
    ev.button() == 0 && !ev.meta_key() && !ev.ctrl_key() && !ev.shift_key() && !ev.alt_key()
}

fn parse_route_from_pathname(pathname: &str) -> Route {
    let trimmed = pathname.trim_matches('/');
    if let Some(slug) = trimmed.strip_prefix("projects/") {
        if let Some(project) = find_project_by_slug(slug) {
            return Route::Project(project);
        }
    }
    Route::Home
}

fn read_initial_route() -> Route {
    web_sys::window()
        .and_then(|w| w.location().pathname().ok())
        .map(|p| parse_route_from_pathname(&p))
        .unwrap_or(Route::Home)
}

fn scroll_window_to_top() {
    if let Some(win) = web_sys::window() {
        win.scroll_to_with_x_and_y(0.0, 0.0);
    }
}

fn scroll_to_element_id(id: &str) {
    let target_id = id.to_string();
    let Some(win) = web_sys::window() else {
        return;
    };
    let win_clone = win.clone();
    let cb = Closure::once(move || {
        if let Some(el) = win_clone
            .document()
            .and_then(|d| d.get_element_by_id(&target_id))
        {
            el.scroll_into_view();
        }
    });
    if win.request_animation_frame(cb.as_ref().unchecked_ref()).is_ok() {
        cb.forget();
    }
}

#[derive(Clone, Copy)]
pub struct AppState {
    pub locale: RwSignal<Locale>,
    pub theme: RwSignal<Theme>,
    pub route: RwSignal<Route>,
}

impl AppState {
    pub fn set_locale(&self, next: Locale) {
        self.locale.set(next);
        apply_locale_to_dom(next);
    }

    pub fn navigate_home(&self, hash: Option<&'static str>) {
        let was_home = self.route.get_untracked() == Route::Home;
        let url = match hash {
            Some(id) if !id.is_empty() => format!("/#{id}"),
            _ => "/".to_string(),
        };
        if let Some(win) = web_sys::window() {
            if let Ok(history) = win.history() {
                let _ = history.push_state_with_url(&JsValue::NULL, "", Some(&url));
            }
        }
        if !was_home {
            self.route.set(Route::Home);
        }
        match hash {
            Some(id) if !id.is_empty() => scroll_to_element_id(id),
            _ => scroll_window_to_top(),
        }
    }

    pub fn navigate_project(&self, project: &'static Project) {
        let url = format!("/projects/{}", project.slug);
        if let Some(win) = web_sys::window() {
            if let Ok(history) = win.history() {
                let _ = history.push_state_with_url(&JsValue::NULL, "", Some(&url));
            }
        }
        self.route.set(Route::Project(project));
        scroll_window_to_top();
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
    let initial_route = read_initial_route();
    apply_theme_to_dom(initial_theme);
    apply_locale_to_dom(initial_locale);

    let state = AppState {
        locale: RwSignal::new(initial_locale),
        theme: RwSignal::new(initial_theme),
        route: RwSignal::new(initial_route),
    };
    provide_context(state);

    let _popstate_handle = window_event_listener(ev::popstate, move |_| {
        let next = read_initial_route();
        state.route.set(next);
        if matches!(next, Route::Project(_)) {
            scroll_window_to_top();
        }
    });

    Effect::new(move |_| {
        let locale = state.locale.get();
        let route = state.route.get();
        if let Some(doc) = web_sys::window().and_then(|w| w.document()) {
            let title = match route {
                Route::Home => match locale {
                    Locale::Tr => "Hero Artz · Grafik Tasarımcı, UI/UX Tasarımcısı & Prodüktör".to_string(),
                    Locale::En => "Hero Artz · Graphic Designer, UI/UX Designer & Producer".to_string(),
                },
                Route::Project(project) => {
                    format!("{} · Hero Artz", project.title.get(locale))
                }
            };
            doc.set_title(&title);
        }
    });

    view! {
        <div class="relative min-h-screen">
            <a
                href="#main-content"
                class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand-solid focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-brand-foreground"
            >
                {move || match state.locale.get() {
                    Locale::Tr => "Ana içeriğe geç",
                    Locale::En => "Skip to main content",
                }}
            </a>
            <Navbar />
            <main id="main-content" tabindex="-1" class="outline-none">
                {move || match state.route.get() {
                    Route::Home => view! {
                        <>
                            <HeroSection />
                            <PortfolioSection />
                            <BentoSkillsSection />
                            <AboutProcessSection />
                            <ContactSection />
                        </>
                    }
                    .into_any(),
                    Route::Project(project) => view! {
                        <ProjectDetailPage project=project />
                    }
                    .into_any(),
                }}
            </main>
            <Footer />
        </div>
    }
}
