import { createBrowserRouter } from "react-router";
import { loader as publicLoader, PublicLayout } from "./layouts/PublicLayout";
import { requireGuest } from "./middleware/require-guest";

// The full route map. One lazy-loaded route module per URL in ./routes.
export const router = createBrowserRouter([
  {
    // Shown while the first route data loads (the mock API takes ~300ms).
    HydrateFallback: () => null,
    lazy: { ErrorBoundary: async () => (await import("./routes/error-page")).Component },
    children: [
      {
        id: "public",
        Component: PublicLayout,
        loader: publicLoader,
        children: [
          {
            index: true,
            handle: { fitViewport: true },
            lazy: { Component: async () => (await import("./routes/home")).Component },
          },
          {
            path: "dashboard",
            handle: { fitViewport: true, fitPhone: true },
            lazy: { Component: async () => (await import("./routes/dashboard")).Component },
            children: [
              { index: true, lazy: { Component: async () => (await import("./routes/dashboard-pages")).Home } },
              ...(["employees", "fingerprint", "clearance"] as const).map((path) => ({
                path,
                lazy: {
                  loader: async () => (await import("./routes/dashboard-pages")).requireUser,
                  Component: async () => {
                    const pages = await import("./routes/dashboard-pages");
                    return { employees: pages.Employees, fingerprint: pages.Fingerprint, clearance: pages.Clearance }[path];
                  },
                },
              })),
              // Unknown dashboard address: a 404 inside the app shell (signed out: log in first).
              {
                path: "*",
                lazy: {
                  loader: async () => (await import("./routes/dashboard-pages")).requireUser,
                  Component: async () => (await import("./routes/dashboard-pages")).NotFound,
                },
              },
            ],
          },
          {
            path: "contact",
            handle: { fitViewport: true },
            lazy: { Component: async () => (await import("./routes/contact")).Component },
          },
          // Login, create account and forgot password live in the same frame as
          // the Dashboard page (Nafith logic). Signed-in users are sent home.
          {
            loader: requireGuest,
            children: [
              {
                path: "login",
                lazy: {
                  action: async () => (await import("./routes/login")).action,
                  Component: async () => (await import("./routes/login")).Component,
                },
              },
              {
                path: "register",
                lazy: {
                  action: async () => (await import("./routes/register")).action,
                  Component: async () => (await import("./routes/register")).Component,
                },
              },
              {
                path: "forgot-password",
                lazy: {
                  action: async () => (await import("./routes/forgot-password")).action,
                  Component: async () => (await import("./routes/forgot-password")).Component,
                },
              },
            ],
          },
          { path: "style-guide", lazy: { Component: async () => (await import("./routes/style-guide")).Component } },
          {
            path: "*",
            handle: { fitViewport: true },
            lazy: { Component: async () => (await import("./routes/not-found")).Component },
          },
        ],
      },
      {
        path: "logout",
        lazy: {
          loader: async () => (await import("./routes/logout")).loader,
          action: async () => (await import("./routes/logout")).action,
          Component: async () => (await import("./routes/logout")).Component,
        },
      },
    ],
  },
]);
