// Public environment settings. Every VITE_* value is visible in the browser,
// so nothing secret belongs here.
//
// The dev admin account exists only under `npm run dev`: import.meta.env.DEV is
// false in production builds, so this branch and its values are removed from the bundle.
// It is a local test login for the mock API, not a real credential.
export const devAdmin =
  import.meta.env.DEV && import.meta.env.VITE_DEV_ADMIN_EMAIL && import.meta.env.VITE_DEV_ADMIN_PASSWORD
    ? {
        fullName: import.meta.env.VITE_DEV_ADMIN_NAME || "مدير النظام",
        email: import.meta.env.VITE_DEV_ADMIN_EMAIL.toLowerCase(),
        password: import.meta.env.VITE_DEV_ADMIN_PASSWORD,
      }
    : null;
