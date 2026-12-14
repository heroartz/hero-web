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

/// Observes `[data-reveal]` elements in the document for smooth scroll-triggered reveals.
pub fn observe_reveals() {
    if let Some(rt) = get_runtime() {
        if let Ok(fn_val) = js_sys::Reflect::get(&rt, &"observeReveals".into()) {
            if let Some(func) = fn_val.dyn_ref::<js_sys::Function>() {
                let _ = func.call0(&rt);
            }
        }
    }
}

/// Pre-warms the lazy WebGL2 sweep runtime on hover/focus intent so first clicks never stutter.
pub fn warm_sweep() {
    if let Some(rt) = get_runtime() {
        if let Ok(fn_val) = js_sys::Reflect::get(&rt, &"warmSweep".into()) {
            if let Some(func) = fn_val.dyn_ref::<js_sys::Function>() {
                let _ = func.call0(&rt);
            }
        }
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
