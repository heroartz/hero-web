use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::icons::ArrowUpIcon;
use crate::data::dictionary;

#[component]
pub fn Footer() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());
    let year = js_sys::Date::new_0().get_full_year();

    let scroll_top = move |_| {
        if let Some(win) = web_sys::window() {
            win.scroll_to_with_x_and_y(0.0, 0.0);
        }
    };

    view! {
        <footer class="border-t border-border">
            <div class="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:px-10">
                <span>{move || format!("© {} {}", year, dict().brand_name)}</span>

                <button
                    type="button"
                    on:click=scroll_top
                    class="inline-flex min-h-8 -mr-2 cursor-pointer items-center gap-1.5 rounded-md px-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <span>{move || dict().footer_back_to_top}</span>
                    <ArrowUpIcon class="size-3.5" />
                </button>
            </div>
        </footer>
    }
}
