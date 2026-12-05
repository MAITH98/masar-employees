// Public environment settings. Every VITE_* value is visible in the browser,
// so nothing secret belongs here.
//
// The mock admin login exists under `npm run dev`, and in a production build
// only when VITE_ENABLE_DEMO_LOGIN is "true" (the hosted demo on Vercel). In that
// case the demo email and password are bundled into the public JavaScript, so
// they must be demo-only values — never a real password. A real backend replaces
// this mock entirely.
// Use import.meta.env.X directly (never alias import.meta.env): Vite then
// replaces each with a constant and drops the values when the login is off.
export const devAdmin =
  (import.meta.env.DEV || import.meta.env.VITE_ENABLE_DEMO_LOGIN === "true") &&
  import.meta.env.VITE_DEV_ADMIN_EMAIL &&
  import.meta.env.VITE_DEV_ADMIN_PASSWORD
    ? {
        fullName: import.meta.env.VITE_DEV_ADMIN_NAME || "مدير النظام",
        email: import.meta.env.VITE_DEV_ADMIN_EMAIL.toLowerCase(),
        password: import.meta.env.VITE_DEV_ADMIN_PASSWORD,
      }
    : null;
