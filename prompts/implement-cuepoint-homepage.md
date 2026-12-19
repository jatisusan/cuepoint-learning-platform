# Implementation Prompt: Cuepoint Homepage

## Goal

Implement the homepage to match `design/cuepoint-home.jpeg`, using the existing Cuepoint styles
and components where they fit. Keep the page presentational: no new backend, search integration,
authentication, data fetching, or routes.

## Skills and references

- Read `AGENTS.md` and followed its implementation-prompt approval workflow.
- Read the `tailwind-design-system` skill for the project's Tailwind CSS v4 conventions.
- Read the installed Next.js App Router overview, Link reference, and `next/font` reference under
  `node_modules/next/dist/docs/`.

## Existing code inspected

- `package.json`: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.3, and `lucide-react`; no
  homepage-specific test script.
- `app/page.tsx`: currently an empty, untracked file; preserve it and implement the homepage there.
- `app/layout.tsx`: already loads Inter and Playfair Display and sets the shared document shell.
- `app/globals.css`: Tailwind v4 theme tokens and shared page styles already exist.
- `components/nav/navbar.tsx`, `components/brand/logo.tsx`, `components/ui/button.tsx`,
  `components/ui/card.tsx`, and `components/ui/search-input.tsx`: reusable shared components.
- `components/cards/course-card.tsx`: its existing horizontal layout does not match the reference's
  vertically stacked homepage course cards.
- `app/design-system/page.tsx`: current shared typography and component styling patterns.
- `design/cuepoint-home.jpeg`: visual source of truth.

## Decisions and assumptions

1. Keep the implementation server-rendered and data-static. Use the three course examples and copy
   shown in the reference; this is presentation content, not a claim that the catalog is connected.
2. Reuse the shared `Navbar`, `Logo`, `ButtonLink`, `Card`, and `SearchInput` where they can match
   the screenshot. Compose the home-specific course card layout in the homepage rather than
   changing the shared `CourseCard` used elsewhere.
3. Keep all existing design tokens intact. Add only narrowly scoped homepage styling if utilities
   alone cannot provide the warm page treatment, fine outer stripes, and decorative bottom bars.
4. Use the existing icon library for the notification, arrow, star, and course metadata. Draw
   course identity tiles with local markup; do not introduce remote imagery, new dependencies, or
   an asset pipeline.
5. Link the visible catalog actions to `/courses` and the learning item to `/my-learning`, matching
   the existing navigation conventions. The search field is presentational and does not promise a
   search result route or service.
6. Preserve the supplied reference's composition: slim navigation, centered learning hero and CTA,
   wide search field, three-column course cards, weekly-update note, and cropped orange bar motif.
   At narrower widths, stack the cards and keep the header/search usable without horizontal
   scrolling.

## Files expected to change

- `app/page.tsx`: homepage structure, sample course content, and homepage metadata.
- `app/globals.css`: only if a small amount of homepage-specific background/decorative styling is
  required.

## Requirements

- Match the reference's warm off-white canvas, restrained borders, serif headline, orange accents,
  spacing, and card hierarchy.
- Include the Cuepoint mark/wordmark, Courses and My Learning links, notification bell, and a
  presentational profile avatar.
- Include the intelligent-learning label, two-line hero heading and supporting text, Explore
  Courses CTA, and accessible search input with the shown shortcut hint.
- Show the three reference courses with their title, description, technology tile, level, duration,
  module count, and a View all courses link.
- Finish with the star/update announcement and orange gradient bar decoration.
- Use semantic headings, landmarks, accessible link names, and decorative icons hidden from
  assistive technology. Keep the search input labeled.
- Do not add a data service, API, client-side state, fake search behavior, new routes, or packages.

## Security considerations

The page uses fixed local presentation data only. It must not expose secrets, call an external
service, write user data, or introduce unsafe HTML rendering.

## Acceptance criteria

1. `/` renders the complete homepage in the same section order and visual style as
   `design/cuepoint-home.jpeg`.
2. The three course cards and their displayed metadata match the reference copy.
3. Existing shared theme and non-home routes/components are not unnecessarily changed.
4. The layout remains readable and usable at desktop and mobile widths without horizontal overflow.
5. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass.

## Checks to run

From the repository root:

```text
npx tsc --noEmit
npm run lint
npm run build
npm run dev
```

## Manual test steps

1. Run `npm run dev` and open `http://localhost:3000/`.
2. Compare the rendered page against `design/cuepoint-home.jpeg`, checking header, hero, search,
   course cards, weekly announcement, and decorative bars.
3. Follow Explore Courses, View all courses, and My Learning to confirm their links are valid
   anchors (destination pages may not exist yet).
4. Resize to tablet and mobile widths; confirm navigation and cards adapt without clipping or
   horizontal scrolling, and the search input remains usable.
5. Tab through visible controls and confirm links and the search field have accessible names and
   visible focus treatment.
