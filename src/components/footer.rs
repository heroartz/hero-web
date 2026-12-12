use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::icons::ArrowUpIcon;
use crate::data::dictionary;

#[component]
pub fn Footer() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());
    let year = js_sys::Date::new_0().get_full_year();

    view! {
        <footer class="border-t border-border">
            <div class="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:px-10">
                <span>{move || format!("© {} {}", year, dict().brand_name)}</span>

                <a
                    href="#hero"
                    class="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                    <span>{move || dict().footer_back_to_top}</span>
                    <ArrowUpIcon class="size-3.5" />
                </a>
            </div>
        </footer>
    }
}
