use leptos::prelude::*;

#[component]
pub fn SunIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
    }
}

#[component]
pub fn MoonIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
    }
}

#[component]
pub fn MenuIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
    }
}

#[component]
pub fn XIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
        </svg>
    }
}

#[component]
pub fn ArrowDownRightIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m7 7 10 10M17 7v10H7" />
        </svg>
    }
}

#[component]
pub fn ArrowUpRightIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M7 7h10v10M7 17 17 7" />
        </svg>
    }
}

#[component]
pub fn ArrowLeftIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m12 19-7-7 7-7M19 12H5" />
        </svg>
    }
}

#[component]
pub fn ArrowRightIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14m-7-7 7 7-7 7" />
        </svg>
    }
}

#[component]
pub fn ArrowUpIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m5 12 7-7 7 7M12 19V5" />
        </svg>
    }
}
