use leptos::prelude::*;

use crate::app::use_app_state;
use crate::components::glass::GlassLayer;
use crate::components::icons::ArrowUpIcon;
use crate::data::dictionary;

#[component]
pub fn Footer() -> impl IntoView {
    let state = use_app_state();
    let dict = move || dictionary(state.locale.get());
    let year = js_sys::Date::new_0().get_full_year();

    view! {
        <footer class="border-t border-rail">
            <div class="relative mx-auto flex w-[calc(100%-1.5rem)] max-w-[1320px] flex-col items-center justify-between gap-4 border-x border-rail px-5 py-8 sm:w-[calc(100%-3rem)] sm:flex-row sm:px-10">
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

                <div class="text-center sm:text-left">
                    <div class="flex items-center justify-center gap-2 sm:justify-start">
                        <span class="font-[family-name:var(--font-display)] text-sm font-bold text-foreground">
                            {move || dict().brand_name}
                        </span>
                        <span class="text-xs text-muted-foreground">"·"</span>
                        <span class="text-xs text-muted-foreground">
                            {move || dict().brand_role_short}
                        </span>
                    </div>
                    <p class="mt-1 text-xs text-muted-foreground">
                        {move || {
                            let d = dict();
                            format!("© {} {}. {} {}", year, d.brand_name, d.footer_rights, d.footer_note)
                        }}
                    </p>
                </div>

                <a
                    href="#hero"
                    data-glass-host=""
                    class="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-muted px-4 text-[13px] font-semibold whitespace-nowrap select-none text-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2"
                >
                    <GlassLayer material="tinted" />
                    <ArrowUpIcon class="size-3.5" />
                    <span>{move || dict().footer_back_to_top}</span>
                </a>
            </div>
        </footer>
    }
}
