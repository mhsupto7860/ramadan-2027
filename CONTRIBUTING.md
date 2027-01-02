# Contributing

Thank you for helping improve Ramadan 2027.

## Before opening an issue

- Search existing issues to avoid duplicates.
- Include the browser, device class, and app version when reporting a UI problem.
- For prayer-time discrepancies, include the selected district, date, displayed time, and timetable used for comparison.
- Do not post personal data, credentials, or private notification details.

## Development

The hosted application is a static PWA. The optional local preview server and quality checks use Node.js built-in modules only; no package installation is needed. Use Node.js 20 or later.

1. Fork the repository and create a focused branch.
2. Make the smallest change that addresses the issue.
3. Run `npm run ci`.
4. Run `npm run dev` and test the affected flow in a browser, including a narrow mobile viewport where relevant.
5. Open a pull request against `main` and explain the user-facing change.

## Data and prayer-time corrections

- Keep all 64 districts and their division membership complete.
- Preserve the source and license attribution for geographic data.
- Do not describe coordinate-calculated AlAdhan results as official Islamic Foundation timings.
- Verify spelling and administrative changes against reliable government or recognized reference sources.
- Avoid adding third-party dependencies unless they provide a clear, documented benefit.

## Code conventions

- Keep the application usable without a build system.
- Use semantic HTML, keyboard-accessible controls, and visible focus states.
- Keep user preferences and personal tracker data local unless a separately reviewed privacy design is introduced.
- Add tests for reusable logic and update README / CHANGELOG when behavior or setup changes.
- Use clear commit messages and keep pull requests focused.
