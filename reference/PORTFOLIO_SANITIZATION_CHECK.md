# Portfolio Sanitization Check

**Scope:** local `gke-platform-operations-reference` source files; generated Helm render outputs excluded because they only duplicate checked template content.

## Pattern scan results

| Check | Matches |
|---|---:|
| Private key block | 0 |
| AWS access-key format | 0 |
| GitHub token format | 0 |
| Google API-key format | 0 |
| IPv4 address | 0 |
| Email address | 0 |
| Non-placeholder FQDN candidate | 6 (all Kubernetes API/label identifiers; no network endpoint) |

## Manual assertions

- All hostname placeholders use `example.invalid`. The six FQDN-pattern candidates are `app.kubernetes.io` and `monitoring.coreos.com`, which are Kubernetes API/label identifiers rather than network endpoints.
- The repository contains no company name, personal contact detail, production endpoint, credential, real account identifier, or copied internal artifact.
- Files were created locally only; no Git repository or external public repository exists.

## Verification

- Files scanned: 14
- Check timestamp: 2026-08-12 09:59:03 +08:00
- README SHA256: 221D0DF26A739DC23C4C6A1DC313F2CD9670ED60F85595DCE3CBDAC11FCCEBDF

