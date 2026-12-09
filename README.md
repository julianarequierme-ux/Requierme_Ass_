This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Dynamic Projects

- The dynamic route accepts `params` as a Promise in Next.js 16. The project page awaits `params` before reading the `slug`.
- `loading.tsx` is displayed while the page is loading. The project page includes a 2-second delay, and `error.tsx` is shown when `/projects/broken` is visited.
- `error.tsx` must start with `"use client"` because it uses the `reset` callback and interactive retry button from the client boundary.

## Searchable Projects Lab

1. `app/projects/projects-search.tsx`, `app/projects/[slug]/favorite-button.tsx`, `app/projects/[slug]/error.tsx`, and `app/projects/components-demo/like-button.tsx` are Client Components. They use state or event handlers for searching, favoriting, retrying after an error, and changing the Like count.
2. The `/projects` page stays a Server Component because it can read the project data and render the page without browser state; only the search interaction needs client-side JavaScript.
3. The server page imports the project list and passes it to `ProjectsSearch` through its `projects` prop. React serializes that data across the Server/Client boundary, where the search component filters it.

