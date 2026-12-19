# Implementation Prompt: Set Up Clerk Authentication

## Goal

Integrate Clerk authentication into the Cuepoint Next.js App Router application using the
Dashboard-selected Clerk application `app_3NbEI4BlemVKexopFFPE02tgdCH`.

## Skills and references

- Read `AGENTS.md` and follow its implementation-prompt approval workflow.
- Read the Clerk setup and Next.js skills already available under `.agents/skills/clerk-setup/`
  and `.agents/skills/clerk-nextjs-patterns/`.
- Read the Next.js 16 upgrade and proxy documentation under
  `node_modules/next/dist/docs/` before changing middleware behavior.
- Use the installed npm package manager and package lockfile.

## Existing code inspected

- `package.json`: Next.js 16.5.3, React 19.3.1, no Clerk dependency.
- `app/layout.tsx`: current root layout has Inter and Playfair font variables.
- `app/page.tsx`: existing homepage presentation is independent of authentication.
- `components/nav/navbar.tsx`: shared Courses and My Learning links.
- `next.config.ts`: Next.js 16 configuration with `cacheComponents: true`.
- No `proxy.ts`, `middleware.ts`, `.env`, `.env.local`, or `.env.example` is present.
- No alternative authentication provider or user data model is present.

## Decisions and assumptions

1. Use the Dashboard-selected application; do not create a replacement accountless application.
2. Use the current Clerk Next.js SDK for Next.js 16 and React 19.
3. Keep public browsing public. Protect only `/my-learning` until other private routes are specified.
4. Replace the homepage profile illustration with Clerk's current signed-out and signed-in controls.
   Preserve the notification bell and existing navigation layout.
5. Use `proxy.ts`, not `middleware.ts`, because this project is Next.js 16.
6. Add a canonical `.env.example` containing only variable names and placeholders.
7. Do not inspect, print, or modify existing secret environment values. The Clerk CLI may write
   development keys into the project environment file, and the secret must remain server-only.
8. If the Clerk MCP is unavailable or not signed in, use the Clerk CLI and selected application ID.

## Files expected to change

- `package.json` and `package-lock.json`: add `@clerk/nextjs`.
- `app/layout.tsx`: wrap the application in `ClerkProvider` inside `<body>`.
- `app/page.tsx`: integrate visible Clerk auth controls in the homepage header.
- `proxy.ts`: protect private routes with Clerk's Next.js 16 proxy integration.
- `.env.example`: document Clerk publishable and secret key variable names.

## Requirements

- Install the current Clerk SDK without changing Next.js or React major versions.
- Link or initialize against application `app_3NbEI4BlemVKexopFFPE02tgdCH` rather than creating a
  second application.
- Wrap the root layout with `ClerkProvider` inside `<body>`.
- Add signed-out sign-in and sign-up controls and a signed-in `UserButton`.
- Render auth-dependent UI in a `Suspense` boundary if required for `cacheComponents: true`.
- Add `proxy.ts` that protects `/my-learning` and future private routes only through explicitly
  declared patterns.
- Preserve public access to `/`, `/courses`, and instructor or lesson routes once they exist.
- Keep `CLERK_SECRET_KEY` server-only and never import it in client components.
- Add Clerk keys only to `.env.local` or the environment file created by the CLI; commit only
  `.env.example`.
- Do not create organizations, billing configuration, test users, or other account settings unless
  explicitly requested later.
- Do not add backend frameworks, Sanity authentication, custom password flows, or new dependencies
  beyond Clerk.

## Security considerations

- Only `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` may reach browser code.
- `CLERK_SECRET_KEY` must never be printed or placed in client components.
- Protected routes must be enforced in server-side proxy code, not only hidden in UI.
- Do not log auth tokens, session data, keys, or environment files.
- Use the selected Dashboard application and avoid replacing existing working keys.

## Acceptance criteria

1. The project has the current `@clerk/nextjs` dependency and links to the selected Clerk application.
2. `/` renders signed-out sign-in/sign-up controls and a signed-in `UserButton`.
3. `/my-learning` requires authentication and redirects unauthenticated users through Clerk.
4. Public pages remain reachable while signed out.
5. The root layout and proxy build with Next.js 16 `cacheComponents: true`.
6. `.env.example` is committed and contains no real secrets.
7. `npx tsc --noEmit`, `npm run lint`, `npm run build`, and `npx clerk@latest doctor` pass or report
   only account/manual-configuration issues that require the user's Clerk session.

## Checks to run

From the repository root:

```text
npx tsc --noEmit
npm run lint
npm run build
npx clerk@latest doctor
npm run dev
```

## Manual test steps

1. Start the app with `npm run dev` and open `http://localhost:3000/`.
2. Confirm signed-out sign-in and sign-up controls appear in the homepage header.
3. Sign in with the selected Clerk application.
4. Confirm the profile control changes to a signed-in `UserButton`.
5. Open `/my-learning`; if it exists, confirm unauthenticated access is redirected and authenticated
   access loads. If it does not exist yet, confirm the route protection pattern is present without
   relying on the route.
6. Sign out and confirm public pages remain accessible.
