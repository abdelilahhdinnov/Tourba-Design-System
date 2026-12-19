# AppShell

The whole frame of a Tourba screen: the platform navigation and the header around the page content. Every screen starts with it.

- `device="web"` (design at 1440px): the `Sidebar` on the left with `tourbaNavigation`, the header beside it. `device="tablet"` (design at 1280px): no sidebar; the header's menu button opens the navigation as a drawer.
- The navigation keeps the platform's order: Dashboards · CRM · Map view · Analysis · Admin interface. Pass `activeId` (e.g. `"farmers"`) and `onNavigate`; `navigation` replaces the default list only for other products.
- The page background is white (`bg-primary`). Content is centred at 1280px max with 32px padding; `contentClassName` changes that.
- Header props pass through: `user`, `notifications`, `userMenu`, `online` (tablet), `actions`.
- Consumer provides: `activeId`, `onNavigate`, `user`, and the page as `children`.
