mod app;
mod components;
mod data;

use leptos::prelude::*;

fn main() {
    if let Some(doc) = web_sys::window().and_then(|w| w.document()) {
        if let Some(shell) = doc.get_element_by_id("app-shell") {
            if let Some(root) = doc.document_element() {
                if !root.has_attribute("data-shell-skip") {
                    let _ = root.set_attribute("data-shell-swapped", "");
                }
                let _ = root.remove_attribute("data-shell-skip");
            }
            shell.remove();
        }
    }
    mount_to_body(app::App);
}
