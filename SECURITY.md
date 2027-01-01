# Security Policy

## Supported version

The current `main` branch and the latest published GitHub Pages deployment are the supported versions.

## Reporting a vulnerability

Please do not publish exploit details, private data or credentials in a public issue.

Use GitHub's **Report a vulnerability** flow in the repository's Security tab when private vulnerability reporting is enabled. If that option is unavailable, contact the repository maintainer privately through the GitHub profile and include:

- A concise description of the issue and its impact.
- Steps to reproduce the issue in a safe test environment.
- Any relevant browser, device and app-version details.

Please allow the maintainer reasonable time to investigate and prepare a fix before public disclosure.

## Scope notes

The app is a static client-side PWA. It has no application server or user-account database. It does make requests to AlAdhan and AlQuran Cloud; do not send secrets or sensitive personal information to those services.
