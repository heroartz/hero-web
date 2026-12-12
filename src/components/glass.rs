use leptos::html;
use leptos::prelude::*;
use wasm_bindgen::closure::Closure;
use wasm_bindgen::prelude::*;

use crate::data::Theme;

fn get_runtime() -> Option<JsValue> {
    let win = web_sys::window()?;
    let rt = js_sys::Reflect::get(&win, &"__liquidGlass".into()).ok()?;
    if rt.is_undefined() || rt.is_null() {
        None
    } else {
        Some(rt)
    }
}

fn call_cleanup(cleanup: JsValue) {
    if let Some(func) = cleanup.dyn_ref::<js_sys::Function>() {
        let _ = func.call0(&JsValue::NULL);
    }
}

/// Triggers the exact WebGL2 cosine-palette light-band theme sweep from the original site.
pub fn sweep_theme(
    control: Option<web_sys::HtmlElement>,
    next: Theme,
    on_apply: impl FnOnce() + 'static,
) -> bool {
    let Some(rt) = get_runtime() else {
        return false;
    };
    let Ok(fn_val) = js_sys::Reflect::get(&rt, &"sweepTheme".into()) else {
        return false;
    };
    let Some(func) = fn_val.dyn_ref::<js_sys::Function>() else {
        return false;
    };

    let ctrl_arg = match control {
        Some(el) => el.into(),
        None => JsValue::NULL,
    };
    let theme_str = match next {
        Theme::Dark => "dark",
        Theme::Light => "light",
    };

    let cb = Closure::once(on_apply);
    let played = func
        .call3(&rt, &ctrl_arg, &JsValue::from_str(theme_str), cb.as_ref().unchecked_ref())
        .ok()
        .and_then(|v| v.as_bool())
        .unwrap_or(false);
    if played {
        cb.forget();
    }
    played
}

/// Triggers the blue WebGL2 Distortion Wave action sweep radiating from `control` (Contact Send button).
pub fn sweep_action(
    control: Option<web_sys::HtmlElement>,
    delay_ms: u32,
    on_change: impl FnOnce() + 'static,
) {
    if let Some(rt) = get_runtime() {
        if let Ok(fn_val) = js_sys::Reflect::get(&rt, &"sweepAction".into()) {
            if let Some(func) = fn_val.dyn_ref::<js_sys::Function>() {
                let ctrl_arg = match control {
                    Some(el) => el.into(),
                    None => JsValue::NULL,
                };
                let cb = Closure::once(on_change);
                let _ = func.call3(
                    &rt,
                    &ctrl_arg,
                    &JsValue::from_f64(f64::from(delay_ms)),
                    cb.as_ref().unchecked_ref(),
                );
                cb.forget();
                return;
            }
        }
    }
    set_timeout(on_change, std::time::Duration::from_millis(u64::from(delay_ms)));
}

/// Real WebGL2 Liquid Glass surface mounted as the first child of any `data-glass-host=""` element.
#[component]
pub fn GlassLayer(
    #[prop(default = "clear")] material: &'static str,
    #[prop(default = "button")] preset: &'static str,
    #[prop(optional)] tint: Option<f64>,
    #[prop(optional)] blur: Option<f64>,
    #[prop(optional)] swell: Option<bool>,
    #[prop(optional)] pull: Option<bool>,
) -> impl IntoView {
    let canvas_ref = NodeRef::<html::Canvas>::new();

    Effect::new(move |_| {
        let Some(canvas) = canvas_ref.get() else {
            return;
        };
        let Some(rt) = get_runtime() else {
            return;
        };
        let Ok(fn_val) = js_sys::Reflect::get(&rt, &"mountLayer".into()) else {
            return;
        };
        let Some(func) = fn_val.dyn_ref::<js_sys::Function>() else {
            return;
        };

        let opts = js_sys::Object::new();
        let _ = js_sys::Reflect::set(&opts, &"material".into(), &JsValue::from_str(material));
        let _ = js_sys::Reflect::set(&opts, &"preset".into(), &JsValue::from_str(preset));
        if let Some(t) = tint {
            let _ = js_sys::Reflect::set(&opts, &"tint".into(), &JsValue::from_f64(t));
        }
        if let Some(b) = blur {
            let _ = js_sys::Reflect::set(&opts, &"blur".into(), &JsValue::from_f64(b));
        }
        if let Some(s) = swell {
            let _ = js_sys::Reflect::set(&opts, &"swell".into(), &JsValue::from_bool(s));
        }
        if let Some(p) = pull {
            let _ = js_sys::Reflect::set(&opts, &"pull".into(), &JsValue::from_bool(p));
        }

        if let Ok(cleanup) = func.call2(&rt, &canvas, &opts) {
            let cleanup = send_wrapper::SendWrapper::new(cleanup);
            on_cleanup(move || call_cleanup(cleanup.take()));
        }
    });

    view! {
        <canvas
            node_ref=canvas_ref
            aria-hidden="true"
            style="position: absolute; z-index: -1; max-width: none; pointer-events: none; width: 0; height: 0;"
        />
    }
}

/// Real WebGL2 travelling glass lens for segmented `GlassTabs`.
#[component]
pub fn GlassLens() -> impl IntoView {
    let canvas_ref = NodeRef::<html::Canvas>::new();

    Effect::new(move |_| {
        let Some(canvas) = canvas_ref.get() else {
            return;
        };
        let Some(rt) = get_runtime() else {
            return;
        };
        let Ok(fn_val) = js_sys::Reflect::get(&rt, &"mountLens".into()) else {
            return;
        };
        let Some(func) = fn_val.dyn_ref::<js_sys::Function>() else {
            return;
        };

        if let Ok(cleanup) = func.call1(&rt, &canvas) {
            let cleanup = send_wrapper::SendWrapper::new(cleanup);
            on_cleanup(move || call_cleanup(cleanup.take()));
        }
    });

    view! {
        <canvas
            node_ref=canvas_ref
            aria-hidden="true"
            style="position: absolute; z-index: 30; max-width: none; pointer-events: none; width: 0; height: 0;"
        />
    }
}

/// Exact flowing-marquee WebGL2 GlassBadge capsule.
#[component]
pub fn GlassBadge(
    text: &'static str,
    #[prop(default = "")] class: &'static str,
) -> impl IntoView {
    let canvas_ref = NodeRef::<html::Canvas>::new();

    Effect::new(move |_| {
        let Some(canvas) = canvas_ref.get() else {
            return;
        };
        let Some(rt) = get_runtime() else {
            return;
        };
        let Ok(fn_val) = js_sys::Reflect::get(&rt, &"mountBadge".into()) else {
            return;
        };
        let Some(func) = fn_val.dyn_ref::<js_sys::Function>() else {
            return;
        };

        let opts = js_sys::Object::new();
        let _ = js_sys::Reflect::set(&opts, &"text".into(), &JsValue::from_str(text));

        if let Ok(cleanup) = func.call2(&rt, &canvas, &opts) {
            let cleanup = send_wrapper::SendWrapper::new(cleanup);
            on_cleanup(move || call_cleanup(cleanup.take()));
        }
    });

    let full_class = format!(
        "pointer-events-none inline-flex h-[22px] w-16 items-center overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white {}",
        class
    );

    view! {
        <span data-glass-host="" class=full_class>
            <canvas
                node_ref=canvas_ref
                aria-hidden="true"
                style="position: absolute; max-width: none; pointer-events: none; width: 0; height: 0;"
            />
            <span class="sr-only">{text}</span>
            <span
                aria-hidden="true"
                data-glass-fallback=""
                class="flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden"
            >
                <span data-glass-marquee="" class="flex w-max shrink-0 items-center">
                    {(0..4)
                        .map(|_| {
                            view! {
                                <span class="flex items-center">
                                    <span class="px-1">{text}</span>
                                    <span class="size-1 bg-current" />
                                </span>
                            }
                        })
                        .collect_view()}
                </span>
            </span>
            <span
                aria-hidden="true"
                data-glass-fallback=""
                class="hidden w-full text-center motion-reduce:block"
            >
                {text}
            </span>
        </span>
    }
}
