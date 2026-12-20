# Studio Command — Unified Workspace (Part 2)
A separate static frontend for the Five apps, one home assessment. It extends the visual identity of Part 1 while using newly authored fictional sample records. No backend, authentication, or external services are required.

## Run locally
Run `python -m http.server 8000` in this directory and open http://localhost:8000. Node is only required for `npm test`. Do not open index.html directly.

## Explore
- Home: 10 AM demo, urgent actions across all five business apps, explicit responsibility, next client call and navigation.
- Client briefing: select any of three clients; latest message appears first, before the metrics and linked project, client, finance, hiring and sales records.
- Projects, Clients, Finance, Hiring and Sales: connected records with search and responsibility filters.
- View as Editor in the sidebar: only Projects and Clients remain in business navigation, and Home and briefing data are scoped to those modules. This is a frontend demonstration, not a security boundary.
- Design system: colours, type scale, spacing and eight component examples. Both themes use the same tokens.
- Theme and motion preferences persist locally. Responsive navigation works through the menu button.

## Design decisions
The existing Studio Command logo, emerald/cyan/violet accents, glass-like panels, typography, ambient background and sidebar were retained from Part 1. Amber identifies waiting on the client, cyan identifies waiting on us, and green identifies completed work. Text labels accompany colour. The last client message precedes detailed records so a user can prepare for the call without hunting for context. Client IDs connect all five modules. Dates and client communications are illustrative, anchored to a fictional 10 AM demo rather than live company information.

## AI usage
ChatGPT inspected the provided Part 1 archive, identified reusable visual patterns, mapped the new requirements, generated this initial frontend, sample data, test cases and documentation. The implementation is AI-assisted; the candidate should review the code, test the UI, make their own design decisions and accurately describe any subsequent work before submission. No external company data was accessed.

## Test and deploy
`npm test` checks sample relationships, module coverage, editor scope and attention logic. Browser layout and interaction checks should also be performed locally before submission. For Vercel choose Other, no build command, root output; for Netlify publish `.`; GitHub Pages can serve the root of the main branch. The archive includes local incremental commits. No remote repository or live deployment is included.
