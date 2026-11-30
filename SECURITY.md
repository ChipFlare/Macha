# Security Policy

## Project status — experiment only

**Macha is an experiment. It is not built for installation.** It is not a hardened, production-ready browser; there is no warranty (MIT — see [LICENSE](LICENSE)) and no support. Do not use it for anything sensitive, high-stakes, or production. Treat all web content as untrusted.

## Supported versions

There are no stable releases. Only the latest `main` of `https://github.com/ChipFlare/Macha.git` is considered; there are no backports, and no guarantee any issue will be fixed.

## Reporting a vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.**

- Use GitHub **Private vulnerability reporting / Security Advisories**: https://github.com/ChipFlare/Macha/security/advisories
- If private reporting is unavailable, contact the repository owner privately. (No security contact email is published in this repo; don't assume one.)

This is an unfunded experiment; we can't guarantee a response time or a fix. Include reproduction steps, impact, affected version/commit, and any suggested remediation. We ask that you give reasonable time before public disclosure and don't access or modify others' data while testing. Good-faith research on your own copies is welcome; please don't attack deployed infrastructure (there is none).

## Security model / what to know

- **Electron.** `contextIsolation` is on; renderer sandboxing for page tabs; a strict CSP (`default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: http: data:`); remote pages are untrusted. This is *not* a security boundary guarantee.
- **Not a hardened browser.** Built-in ad/tracker blocking, cookie/HTTPS/referrer options, etc. are conveniences, **not** a security boundary. Permissions are prompted, but the app is not audited.
- **AI assistant.** Optional. Your API keys are stored locally encrypted with Electron `safeStorage`, never in plaintext, never committed, and `cfg-export` strips them. Keys are sent only to the provider you configure. AI/agent actions can read page content and (with confirmation) navigate/click/type; risky actions require approval, but **AI is not a sandbox**. Page content can contain prompt injection — treat it as untrusted.
- **Extensions.** Optional Chrome Web Store extensions are third-party, unaudited; loading one is a trust decision. Electron supports only part of the extension APIs.
- **No secrets in this repo.** API keys/tokens must not be committed. `.gitignore` covers `node_modules/`, `dist/`. If you find a leaked secret, report it privately and rotate it.
- **Data.** Settings/history/session are stored locally in `userData`; no cloud sync.

## Never

Commit secrets; disable `contextIsolation`/sandbox to make something work; add remote code execution; claim hardening that hasn't been audited. When in doubt, keep changes small and say what's unverified. See [AGENTS.md](AGENTS.md), [contributions.md](contributions.md), [NOTICE](NOTICE), [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
