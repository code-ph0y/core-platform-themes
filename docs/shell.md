# Default application shell

The frontend generates metadata containers as direct children of
`vws-page-layout`. A page with left navigation uses a two-column shell at
64rem and above. At narrower widths the navigation and content stack.
`vws-sidebar-collapsed` on the document root hides the sidebar and allows
content to use the complete width. Top navigation and left menu groups use
native buttons/details/hidden state rather than Bootstrap data attributes.

The default theme owns `vws-header`, `vws-sidebar`, `vws-nav-link`,
`vws-admin-content`, `vws-page-header`, `vws-footer` and `vws-login-page`.
Plugin surface and behavioural styles are in `components/plugins.css`.
NgbModal generates its own dialog elements; the default theme styles them
inside `vws-modal-window` and styles the generated backdrop. This is not a
dependency on Bootstrap CSS.

Build and copy the release stylesheet and manifest to the frontend's
`src/assets/themes/default/`. The ThemeService loads that trusted asset.
