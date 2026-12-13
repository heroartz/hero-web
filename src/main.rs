mod app;
mod components;
mod data;

use leptos::prelude::*;

fn main() {
    mount_to_body(app::App);
}
