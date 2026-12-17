# Sumanta Samanta · DevOps and SRE

React, TypeScript and Vite portfolio. Tailwind and CSS handle layout, Motion handles scroll feedback, and local Manrope, JetBrains Mono, Devicon, Simple Icons and Lucide assets avoid remote requests. The terminal and architecture walkthroughs use simulated local state. There is no backend, analytics or credential storage.

## Development and validation

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Use the loopback address printed by Vite. Run `npm run format` to format source. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `npm run preview` to validate and inspect dist. Run `npm audit` when updating packages. If a Vite preview lock appears, reuse or stop your existing preview first.

## Content and privacy

- Edit src/data.ts for professional history, links, years, training and tools. Update the introduction in src/App.tsx with any experience change.
- The public profile includes the approved mobile number, current client and original résumé. Replace src/Sumanta_Samanta_DevOps_SRE_Resume.pdf with a reviewed PDF to update the download. Other PDFs and local environment files remain ignored.
- Replace public/sumanta-640.webp and public/sumanta-1200.webp with square versions of the same portrait. Adjust the .photo clip-path in src/index.css for different silhouettes. Review social image metadata at the same time.
- Add project objects with a unique id, verified repository slug, goal, approach, expected behavior and ordered tool names. Register new tools in data.ts and their local artwork in Tech.tsx. Share #projects/id and #projects/id/architecture links. Hash navigation requires no server rewrite.
- Check keyboard navigation, mobile menu, motion preferences, theme switching, downloads, email copying and dialogs after edits. The production preview serves the latest build, so rebuild after changes.

## Delivery

GitHub Actions validates pushes and pull requests with the locked dependencies, two linters, TypeScript, content tests and build. After publication approval connect the repository to Cloudflare Pages using Git integration. Choose main, repository root, Node 24, npm run build and dist. Use branch previews and configure required review checks on main. No separate deployment action or API token is required. Set SITE_URL to the approved HTTPS origin for production canonical links, sitemap and social image URLs. Otherwise the build uses CF_PAGES_URL when available. Check public/_headers, HTTPS, project links, asset paths, download contents and all external links on the actual preview before promoting it. If a PDF is missing, check the source filename and whether the build environment includes it.
