use leptos::prelude::*;

use crate::data::SocialPlatform;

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
pub fn LayersIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
            <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
            <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
        </svg>
    }
}

#[component]
pub fn PaletteIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
    }
}

#[component]
pub fn AudioLinesIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3" />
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

#[component]
pub fn MailIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
    }
}

#[component]
pub fn ExternalLinkIcon(#[prop(default = "size-3.5")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
    }
}

#[component]
pub fn PlayIcon(#[prop(default = "size-6")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
    }
}

#[component]
pub fn CheckIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
        </svg>
    }
}

#[component]
pub fn CopyIcon(#[prop(default = "size-3.5")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
    }
}

#[component]
pub fn RotateCcwIcon(#[prop(default = "size-3.5")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
        </svg>
    }
}

#[component]
pub fn SparklesIcon(#[prop(default = "size-3.5")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
    }
}

#[component]
pub fn MapPinIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    }
}

#[component]
pub fn CompassIcon(#[prop(default = "size-4")] class: &'static str) -> impl IntoView {
    view! {
        <svg viewBox="0 0 24 24" class=class fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
    }
}

#[component]
pub fn SocialBrandIcon(platform: SocialPlatform) -> impl IntoView {
    match platform {
        SocialPlatform::Behance => view! {
            <span class="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight">
                "Bē"
            </span>
        }
        .into_any(),
        SocialPlatform::Dribbble => view! {
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
            </svg>
        }
        .into_any(),
        SocialPlatform::SoundCloud => view! {
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M4 15v-3M7 16V9M10 16V7M13 16V10M16 16h3a2.5 2.5 0 0 0 .5-4.95A4.5 4.5 0 0 0 13 8" />
            </svg>
        }
        .into_any(),
        SocialPlatform::Spotify => view! {
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 10.2c2.8-.8 6-.6 8.4.7M8.8 13.3c2.2-.6 4.7-.4 6.6.6M9.6 16.2c1.6-.4 3.4-.3 4.8.4" />
            </svg>
        }
        .into_any(),
        SocialPlatform::LinkedIn => view! {
            <span class="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-tight">
                "in"
            </span>
        }
        .into_any(),
        SocialPlatform::GitHub => view! {
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
            </svg>
        }
        .into_any(),
    }
}
